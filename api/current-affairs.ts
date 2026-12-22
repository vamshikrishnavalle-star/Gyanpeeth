import { desc, eq } from 'drizzle-orm';
import { getDb } from './_lib/db.js';
import { getOrSetCache } from './_lib/redis.js';
import { currentAffairs, syncLogs } from '../src/db/schema.js';

const FALLBACK_BRIEFS = [
  {
    publishedDate: new Date().toISOString().slice(0, 10),
    category: 'Economy',
    title: 'RBI Monetary Policy Committee retains repo rate to balance growth and inflation',
    summary: 'The Monetary Policy Committee (MPC) kept the policy repo rate unchanged while continuing its focus on anchoring CPI inflation toward the 4% target without stifling domestic growth.',
    upscRelevance: 'GS Paper III: Indian Economy, Monetary Policy & Inflation Targeting.',
    source: 'The Hindu',
    sourceUrl: 'https://www.thehindu.com/business/Economy/',
    keyEntities: ['RBI', 'MPC', 'CPI Inflation'],
    syllabusLink: 'Monetary Policy & Banking System',
    englishVocab: [
      { word: 'Accommodative', meaning: 'Willing to expand money supply to boost economic growth.', usage: 'The central bank shifted from an accommodative stance to neutral.' },
      { word: 'Anchor', meaning: 'To keep expectations steady and firmly fixed.', usage: 'Consistent policy communication helps anchor inflation expectations.' },
    ],
    precisNote: 'Core takeaway: Central bank balances price stability (CPI 4% ± 2%) with macroeconomic growth.',
  },
  {
    publishedDate: new Date().toISOString().slice(0, 10),
    category: 'Environment',
    title: 'India expands Ramsar Wetland Network for biodiversity and climate resilience',
    summary: 'New wetlands designated under the Ramsar Convention strengthen India’s conservation of coastal and inland ecosystems, supporting migratory birds and local livelihoods.',
    upscRelevance: 'GS Paper III: Conservation, Biodiversity & Ramsar Wetlands.',
    source: 'PIB',
    sourceUrl: 'https://pib.gov.in/',
    keyEntities: ['Ramsar Convention', 'MoEFCC', 'Wetlands'],
    syllabusLink: 'Biodiversity, Ramsar Sites & Protected Areas',
    englishVocab: [
      { word: 'Resilience', meaning: 'Capacity to recover quickly from environmental or systemic shocks.', usage: 'Mangroves build coastal resilience against storm surges.' },
    ],
    precisNote: 'Core takeaway: Wetland conservation links international Ramsar commitments with local ecological security.',
  },
];

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ALLOWED_SOURCES = ['The Hindu', 'Times of India', 'PIB', 'PRS India'];
  const rawSource = typeof req.query?.source === 'string' ? req.query.source.trim() : 'all';
  const sourceFilter = ALLOWED_SOURCES.includes(rawSource) ? rawSource : 'all';
  const db = getDb();

  if (!db) {
    return res.status(200).json({
      source: 'fallback',
      cacheHit: false,
      lastSyncedAt: null,
      articles: FALLBACK_BRIEFS,
    });
  }

  try {
    const cacheKey = `gyanpeeth:ca:v1:${sourceFilter.toLowerCase()}`;
    const { data, cacheHit } = await getOrSetCache(cacheKey, 60 * 60 * 6, async () => {
      const articles = sourceFilter === 'all'
        ? await db.select().from(currentAffairs).orderBy(desc(currentAffairs.id)).limit(30)
        : await db
            .select()
            .from(currentAffairs)
            .where(eq(currentAffairs.source, sourceFilter))
            .orderBy(desc(currentAffairs.id))
            .limit(30);

      const latestSync = await db.select().from(syncLogs).orderBy(desc(syncLogs.id)).limit(1);

      return {
        articles: articles.length > 0 ? articles : FALLBACK_BRIEFS,
        lastSyncedAt: latestSync[0]?.createdAt ?? null,
      };
    });

    return res.status(200).json({
      source: 'postgres',
      cacheHit,
      lastSyncedAt: data.lastSyncedAt,
      articles: data.articles,
    });
  } catch (error) {
    console.error('GET /api/current-affairs error:', error);
    return res.status(500).json({ error: 'Failed to load current affairs' });
  }
}
