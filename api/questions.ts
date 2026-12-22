import { and, desc, eq, sql } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from './_lib/db.js';
import { getOrSetCache, invalidateCache } from './_lib/redis.js';
import { verifyFirebaseBearer } from './_lib/auth.js';
import { questions, studySessions, userTopicMastery } from '../src/db/schema.js';
import { UPSC_SEED_PYQS } from './_lib/seedData.js';

const attemptSchema = z.object({
  subject: z.string().trim().min(1).max(80),
  topic: z.string().trim().min(1).max(160),
  isCorrect: z.boolean(),
  durationMinutes: z.number().int().min(1).max(180).optional().default(5),
});

export default async function handler(req: any, res: any) {
  const db = getDb();

  if (req.method === 'GET') {
    const rawSubject = typeof req.query?.subject === 'string' ? req.query.subject.trim() : 'all';
    const subject = /^[A-Za-z0-9 &-]{1,64}$/.test(rawSubject) ? rawSubject : 'all';
    const pyqOnly = req.query?.pyqOnly === 'true';

    if (!db) {
      const filtered = subject === 'all'
        ? UPSC_SEED_PYQS
        : UPSC_SEED_PYQS.filter((q) => q.subject.toLowerCase() === subject.toLowerCase());
      return res.status(200).json({ source: 'seed-fallback', cacheHit: false, questions: filtered });
    }

    try {
      const cacheKey = `gyanpeeth:questions:v1:${subject.toLowerCase()}:${pyqOnly}`;
      const { data, cacheHit } = await getOrSetCache(cacheKey, 60 * 60 * 12, async () => {
        const conditions = [];
        if (subject !== 'all') {
          conditions.push(eq(questions.subject, subject));
        }
        if (pyqOnly) {
          conditions.push(eq(questions.isPyq, true));
        }

        const rows = conditions.length > 0
          ? await db.select().from(questions).where(and(...conditions)).orderBy(desc(questions.examYear)).limit(50)
          : await db.select().from(questions).orderBy(desc(questions.examYear)).limit(50);

        if (rows.length === 0) {
          return subject === 'all'
            ? UPSC_SEED_PYQS
            : UPSC_SEED_PYQS.filter((q) => q.subject.toLowerCase() === subject.toLowerCase());
        }
        return rows;
      });

      return res.status(200).json({ source: 'postgres', cacheHit, questions: data });
    } catch (error) {
      console.error('GET /api/questions error:', error);
      return res.status(500).json({ error: 'Failed to load questions' });
    }
  }

  if (req.method === 'POST') {
    const uid = await verifyFirebaseBearer(req.headers?.authorization);
    if (!uid) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    if (!db) {
      return res.status(503).json({ error: 'Database not configured' });
    }

    const parsed = attemptSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid input', details: parsed.error.issues });
    }
    const { subject, topic, isCorrect, durationMinutes } = parsed.data;

    try {
      const score = isCorrect ? 100 : 0;
      await db.insert(studySessions).values({
        userId: uid,
        subject,
        topic,
        durationMinutes,
        score,
        totalQuestions: 1,
      });

      const delta = isCorrect ? 12 : -8;
      const nextReviewDays = isCorrect ? 3 : 1;
      const nextReviewAt = new Date(Date.now() + nextReviewDays * 24 * 60 * 60 * 1000);

      await db
        .insert(userTopicMastery)
        .values({
          userId: uid,
          subject,
          topic,
          mastery: isCorrect ? 65 : 35,
          attemptsCount: 1,
          lastReviewedAt: new Date(),
          nextReviewAt,
        })
        .onConflictDoUpdate({
          target: [userTopicMastery.userId, userTopicMastery.subject, userTopicMastery.topic],
          set: {
            mastery: sql`LEAST(100, GREATEST(0, ${userTopicMastery.mastery} + ${delta}))`,
            attemptsCount: sql`${userTopicMastery.attemptsCount} + 1`,
            lastReviewedAt: new Date(),
            nextReviewAt,
          },
        });

      await invalidateCache(`gyanpeeth:analytics:v1:${uid}`);
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('POST /api/questions error:', error);
      return res.status(500).json({ error: 'Failed to record attempt' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
