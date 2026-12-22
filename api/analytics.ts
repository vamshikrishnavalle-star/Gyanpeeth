import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from './_lib/db.js';
import { getOrSetCache, invalidateCache } from './_lib/redis.js';
import { verifyFirebaseBearer } from './_lib/auth.js';
import { studySessions, userTopicMastery } from '../src/db/schema.js';

const sessionSchema = z.object({
  subject: z.string().trim().min(1).max(80),
  topic: z.string().trim().min(1).max(160),
  durationMinutes: z.number().int().min(1).max(600).optional().default(15),
  score: z.number().int().min(0).max(100).optional().default(70),
  totalQuestions: z.number().int().min(0).max(500).optional().default(10),
});

export default async function handler(req: any, res: any) {
  const uid = await verifyFirebaseBearer(req.headers?.authorization);
  if (!uid) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const db = getDb();
  if (!db) {
    return res.status(200).json({
      source: 'fallback',
      cacheHit: false,
      trend: [],
      weakAreas: [],
      revisionQueue: [],
      stats: { totalSessions: 0, totalMinutes: 0, averageScore: 0 },
    });
  }

  if (req.method === 'GET') {
    try {
      const cacheKey = `gyanpeeth:analytics:v1:${uid}`;
      const { data, cacheHit } = await getOrSetCache(cacheKey, 60, async () => {
        const sessions = await db
          .select()
          .from(studySessions)
          .where(eq(studySessions.userId, uid))
          .orderBy(desc(studySessions.createdAt))
          .limit(30);

        const masteryRows = await db
          .select()
          .from(userTopicMastery)
          .where(eq(userTopicMastery.userId, uid));

        const weakAreas = masteryRows
          .filter((m) => m.mastery < 60)
          .sort((a, b) => a.mastery - b.mastery)
          .slice(0, 6);

        const now = new Date();
        const revisionQueue = masteryRows
          .sort((a, b) => a.nextReviewAt.getTime() - b.nextReviewAt.getTime())
          .slice(0, 5)
          .map((m) => ({
            id: m.id,
            topic: m.topic,
            subject: m.subject,
            due: m.nextReviewAt <= now ? 'Today' : m.nextReviewAt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
            priority: m.mastery < 45 ? 'High' : m.mastery < 70 ? 'Medium' : 'Low',
            type: 'SM-2 Review',
          }));

        const trend = [...sessions]
          .slice(0, 7)
          .reverse()
          .map((s) => ({
            date: new Date(s.createdAt).toLocaleDateString('en-IN', { weekday: 'short' }),
            score: s.score,
            target: 75,
          }));

        const totalMinutes = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
        const averageScore = sessions.length > 0
          ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length)
          : 0;

        return {
          trend,
          weakAreas,
          revisionQueue,
          stats: {
            totalSessions: sessions.length,
            totalMinutes,
            averageScore,
          },
        };
      });

      return res.status(200).json({ source: 'postgres', cacheHit, ...data });
    } catch (error) {
      console.error('GET /api/analytics error:', error);
      return res.status(500).json({ error: 'Failed to load analytics' });
    }
  }

  if (req.method === 'POST') {
    const parsed = sessionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid input', details: parsed.error.issues });
    }
    const { subject, topic, durationMinutes, score, totalQuestions } = parsed.data;

    try {
      await db.insert(studySessions).values({
        userId: uid,
        subject,
        topic,
        durationMinutes,
        score,
        totalQuestions,
      });

      await invalidateCache(`gyanpeeth:analytics:v1:${uid}`);
      return res.status(201).json({ success: true });
    } catch (error) {
      console.error('POST /api/analytics error:', error);
      return res.status(500).json({ error: 'Failed to log session' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
