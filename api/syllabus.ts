import { eq } from 'drizzle-orm';
import { getDb } from './_lib/db.js';
import { getOrSetCache } from './_lib/redis.js';
import { syllabusSubjects, syllabusTopics } from '../src/db/schema.js';
import { UPSC_SEED_SUBJECTS } from './_lib/seedData.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawSlug = typeof req.query?.subject === 'string' ? req.query.subject.toLowerCase().trim() : 'all';
  const subjectSlug = /^[a-z0-9-]{1,64}$/.test(rawSlug) ? rawSlug : 'all';
  const db = getDb();

  if (!db) {
    const filtered = subjectSlug === 'all'
      ? UPSC_SEED_SUBJECTS
      : UPSC_SEED_SUBJECTS.filter((s) => s.slug === subjectSlug);
    return res.status(200).json({ source: 'seed-fallback', cacheHit: false, subjects: filtered });
  }

  try {
    const cacheKey = `gyanpeeth:syllabus:v1:${subjectSlug}`;
    const { data, cacheHit } = await getOrSetCache(cacheKey, 60 * 60 * 24, async () => {
      const subjects = subjectSlug === 'all'
        ? await db.select().from(syllabusSubjects)
        : await db.select().from(syllabusSubjects).where(eq(syllabusSubjects.slug, subjectSlug));

      const topics = subjectSlug === 'all'
        ? await db.select().from(syllabusTopics)
        : await db.select().from(syllabusTopics).where(eq(syllabusTopics.subjectSlug, subjectSlug));

      if (subjects.length === 0) {
        return subjectSlug === 'all'
          ? UPSC_SEED_SUBJECTS
          : UPSC_SEED_SUBJECTS.filter((s) => s.slug === subjectSlug);
      }

      return subjects.map((sub) => ({
        ...sub,
        topics: topics.filter((t) => t.subjectSlug === sub.slug),
      }));
    });

    return res.status(200).json({ source: 'postgres', cacheHit, subjects: data });
  } catch (error) {
    console.error('GET /api/syllabus error:', error);
    return res.status(500).json({ error: 'Failed to load syllabus' });
  }
}
