import { XMLParser } from 'fast-xml-parser';
import { GoogleGenAI } from '@google/genai';
import { getDb } from '../_lib/db.js';
import { invalidateCache } from '../_lib/redis.js';
import { verifyCronSecret, verifyFirebaseBearer } from '../_lib/auth.js';
import { UPSC_SEED_PYQS, UPSC_SEED_SUBJECTS } from '../_lib/seedData.js';
import { currentAffairs, questions, syllabusSubjects, syllabusTopics, syncLogs, VocabItem } from '../../src/db/schema.js';

interface RssFeedSource {
  name: string;
  url: string;
}

const RSS_SOURCES: RssFeedSource[] = [
  { name: 'The Hindu', url: 'https://www.thehindu.com/news/national/feeder/default.rss' },
  { name: 'Times of India', url: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms' },
  { name: 'PIB', url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3' },
  { name: 'PRS India', url: 'https://prsindia.org/rss.xml' },
];

interface RawNewsItem {
  source: string;
  title: string;
  link: string;
  description: string;
  pubDate: string;
}

async function fetchRssFeeds(): Promise<RawNewsItem[]> {
  const parser = new XMLParser({ ignoreAttributes: false });
  const collected: RawNewsItem[] = [];

  await Promise.all(
    RSS_SOURCES.map(async (feed) => {
      try {
        const res = await fetch(feed.url, {
          signal: AbortSignal.timeout(5000),
          headers: { 'User-Agent': 'GyanpeethUPSC/1.0 (+https://gyanpeeth-two.vercel.app)' },
        });
        if (!res.ok) return;
        const xml = await res.text();
        const parsed = parser.parse(xml);
        const items = parsed?.rss?.channel?.item || parsed?.feed?.entry || [];
        const list = Array.isArray(items) ? items : [items];

        for (const item of list.slice(0, 4)) {
          const title = String(item?.title || '').trim();
          const link = String(item?.link?.['@_href'] || item?.link || '').trim();
          const rawDesc = String(item?.description || item?.summary || '').replace(/<[^>]*>/g, '').trim();
          const pubDate = String(item?.pubDate || item?.updated || new Date().toISOString());
          if (title && link) {
            collected.push({
              source: feed.name,
              title,
              link,
              description: rawDesc.slice(0, 400),
              pubDate,
            });
          }
        }
      } catch (err) {
        console.warn(`RSS fetch failed for ${feed.name}:`, err);
      }
    })
  );

  return collected;
}

async function enrichNewsWithGemini(items: RawNewsItem[]): Promise<
  Array<{
    category: string;
    summary: string;
    upscRelevance: string;
    keyEntities: string[];
    syllabusLink: string;
    englishVocab: VocabItem[];
    precisNote: string;
  }>
> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || items.length === 0) {
    return items.map((item) => ({
      category: 'National',
      summary: item.description || item.title,
      upscRelevance: 'GS Paper II / III: Governance & Current Affairs',
      keyEntities: [item.source],
      syllabusLink: 'Current Affairs',
      englishVocab: [],
      precisNote: item.title,
    }));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a UPSC Civil Services & English Proficiency editor.
For each news headline below, return a JSON array of the exact same length with:
- category: one of "Polity", "Economy", "Environment", "IR", "Science", "National"
- summary: concise 50-word UPSC-oriented summary
- upscRelevance: GS Paper & syllabus topic
- keyEntities: up to 3 short entity strings
- syllabusLink: matching subject/topic name
- englishVocab: 2 advanced editorial English vocabulary words relevant to the topic, each with { "word", "meaning", "usage" }
- precisNote: 1-sentence editorial précis takeaway for English comprehension

News items:
${JSON.stringify(items.map((i) => ({ source: i.source, title: i.title, snippet: i.description })))}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    const parsed = JSON.parse(response.text || '[]');
    if (Array.isArray(parsed) && parsed.length === items.length) {
      return parsed;
    }
  } catch (err) {
    console.warn('Gemini enrichment fallback triggered:', err);
  }

  return items.map((item) => ({
    category: 'National',
    summary: item.description || item.title,
    upscRelevance: 'GS Paper II / III: Governance & Current Affairs',
    keyEntities: [item.source],
    syllabusLink: 'Current Affairs',
    englishVocab: [],
    precisNote: item.title,
  }));
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const isCron = verifyCronSecret(req.headers?.authorization);
  const uid = await verifyFirebaseBearer(req.headers?.authorization);

  if (!isCron && !uid) {
    return res.status(401).json({ error: 'Unauthorized: provide Authorization Bearer CRON_SECRET or Firebase token' });
  }

  const db = getDb();
  if (!db) {
    return res.status(503).json({ error: 'DATABASE_URL not configured' });
  }

  const triggerType = isCron ? (req.headers?.['x-sync-source'] === 'github-actions' ? 'cicd' : 'cron') : 'manual';

  try {
    // 1. Upsert Syllabus Subjects & Topics (Full UPSC dataset incl. notes, images & diagrams)
    let syllabusCount = 0;
    for (const sub of UPSC_SEED_SUBJECTS) {
      await db
        .insert(syllabusSubjects)
        .values({
          slug: sub.slug,
          name: sub.name,
          paper: sub.paper,
          examStage: sub.examStage,
          totalMarks: sub.totalMarks,
          description: sub.description,
          weightage: sub.weightage,
          color: sub.color,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: syllabusSubjects.slug,
          set: {
            name: sub.name,
            paper: sub.paper,
            examStage: sub.examStage,
            totalMarks: sub.totalMarks,
            description: sub.description,
            weightage: sub.weightage,
            color: sub.color,
            updatedAt: new Date(),
          },
        });

      for (const topic of sub.topics) {
        await db
          .insert(syllabusTopics)
          .values({
            subjectSlug: sub.slug,
            title: topic.title,
            overview: topic.overview,
            detailedNotes: topic.detailedNotes,
            mastery: topic.mastery ?? 50,
            upscRelevance: topic.upscRelevance,
            upscTrend: topic.upscTrend ?? '',
            subtopics: topic.subtopics,
            keyFacts: topic.keyFacts,
            resources: topic.resources ?? [],
            visuals: topic.visuals ?? null,
            images: topic.images ?? [],
            diagrams: topic.diagrams ?? [],
            pyqFocus: topic.pyqFocus ?? [],
            sourceUrl: topic.sourceUrl ?? null,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: [syllabusTopics.subjectSlug, syllabusTopics.title],
            set: {
              overview: topic.overview,
              detailedNotes: topic.detailedNotes,
              mastery: topic.mastery ?? 50,
              upscRelevance: topic.upscRelevance,
              upscTrend: topic.upscTrend ?? '',
              subtopics: topic.subtopics,
              keyFacts: topic.keyFacts,
              resources: topic.resources ?? [],
              visuals: topic.visuals ?? null,
              images: topic.images ?? [],
              diagrams: topic.diagrams ?? [],
              pyqFocus: topic.pyqFocus ?? [],
              sourceUrl: topic.sourceUrl ?? null,
              updatedAt: new Date(),
            },
          });
        syllabusCount++;
      }
    }

    // 2. Upsert PYQs
    let pyqCount = 0;
    for (const q of UPSC_SEED_PYQS) {
      await db
        .insert(questions)
        .values(q)
        .onConflictDoNothing({ target: questions.questionText });
      pyqCount++;
    }

    // 3. Fetch & Enrich Live Newspaper RSS Feeds
    const rawNews = await fetchRssFeeds();
    const enriched = await enrichNewsWithGemini(rawNews);
    const today = new Date().toISOString().slice(0, 10);

    let newsCount = 0;
    for (let i = 0; i < rawNews.length; i++) {
      const raw = rawNews[i];
      const meta = enriched[i];
      await db
        .insert(currentAffairs)
        .values({
          publishedDate: today,
          category: meta.category || 'National',
          title: raw.title,
          summary: meta.summary || raw.description || raw.title,
          upscRelevance: meta.upscRelevance || 'UPSC General Studies',
          source: raw.source,
          sourceUrl: raw.link,
          keyEntities: Array.isArray(meta.keyEntities) ? meta.keyEntities : [],
          syllabusLink: meta.syllabusLink || 'General Studies',
          englishVocab: Array.isArray(meta.englishVocab) ? meta.englishVocab : [],
          precisNote: meta.precisNote || '',
        })
        .onConflictDoUpdate({
          target: currentAffairs.sourceUrl,
          set: {
            summary: meta.summary || raw.description || raw.title,
            upscRelevance: meta.upscRelevance || 'UPSC General Studies',
            englishVocab: Array.isArray(meta.englishVocab) ? meta.englishVocab : [],
            precisNote: meta.precisNote || '',
          },
        });
      newsCount++;
    }

    // 4. Log sync & invalidate Redis caches
    await db.insert(syncLogs).values({
      triggerType,
      status: 'success',
      newsCount,
      syllabusCount,
      pyqCount,
      details: `Synced ${newsCount} RSS items, ${syllabusCount} syllabus topics, ${pyqCount} PYQs`,
    });

    await invalidateCache(
      'gyanpeeth:syllabus:v1:all',
      ...UPSC_SEED_SUBJECTS.map((s) => `gyanpeeth:syllabus:v1:${s.slug}`),
      'gyanpeeth:ca:v1:all',
      'gyanpeeth:ca:v1:the hindu',
      'gyanpeeth:ca:v1:times of india',
      'gyanpeeth:ca:v1:pib',
      'gyanpeeth:ca:v1:prs india',
      'gyanpeeth:questions:v1:all:true',
      'gyanpeeth:questions:v1:all:false'
    );

    return res.status(200).json({
      success: true,
      triggerType,
      newsCount,
      syllabusCount,
      pyqCount,
      syncedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Sync failed:', error);
    return res.status(500).json({ error: 'Sync pipeline failed' });
  }
}
