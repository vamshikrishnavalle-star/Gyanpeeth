import os from 'os';
import express from 'express';
import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import syllabusHandler from './api/syllabus.js';
import questionsHandler from './api/questions.js';
import currentAffairsHandler from './api/current-affairs.js';
import analyticsHandler from './api/analytics.js';
import dailySyncHandler from './api/cron/daily-sync.js';

dotenv.config();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

const syncSchema = z.object({
  weakAreas: z
    .array(
      z.object({
        topic: z.string().min(1).max(100),
        subject: z.string().min(1).max(100),
        mastery: z.number().min(0).max(100),
      })
    )
    .min(1)
    .max(50),
});

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json());
  app.use('/api/', limiter);

  // Readiness / Liveness probe for Docker & Kubernetes
  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      pod: os.hostname(),
      uptimeSeconds: Math.round(process.uptime()),
      postgresConfigured: Boolean(process.env.DATABASE_URL),
      redisConfigured: Boolean(
        (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) ||
          process.env.REDIS_URL
      ),
      neo4jConfigured: Boolean(process.env.NEO4J_URI),
      timestamp: new Date().toISOString(),
    });
  });

  // Mount Vercel-compatible API routes inside Express for Docker / Kubernetes
  app.all('/api/syllabus', (req, res) => syllabusHandler(req, res));
  app.all('/api/questions', (req, res) => questionsHandler(req, res));
  app.all('/api/current-affairs', (req, res) => currentAffairsHandler(req, res));
  app.all('/api/analytics', (req, res) => analyticsHandler(req, res));
  app.all('/api/cron/daily-sync', (req, res) => dailySyncHandler(req, res));

  // Optional Neo4j Knowledge Graph driver
  let driver: any = null;
  if (process.env.NEO4J_URI) {
    console.log('Initializing Neo4j driver with URI:', process.env.NEO4J_URI);
    try {
      driver = neo4j.driver(
        process.env.NEO4J_URI,
        neo4j.auth.basic(process.env.NEO4J_USER || 'neo4j', process.env.NEO4J_PASSWORD || 'password')
      );
      await driver.verifyConnectivity();
      console.log('Neo4j driver initialized and verified successfully.');
    } catch (error) {
      console.error('Failed to initialize or verify Neo4j driver:', error);
    }
  } else {
    console.warn('NEO4J_URI not set, knowledge graph sync will be disabled.');
  }

  app.post('/api/knowledge-graph/sync', async (req, res) => {
    if (!driver) {
      return res.status(503).json({ error: 'Knowledge graph service not configured' });
    }

    const validation = syncSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ error: 'Invalid input', details: validation.error.issues });
    }

    const { weakAreas } = validation.data;
    const session = driver.session();

    try {
      for (const area of weakAreas) {
        await session.run(
          `
          MERGE (s:Student {id: $studentId})
          MERGE (t:Topic {name: $topic, subject: $subject})
          MERGE (s)-[r:has_weakness]->(t)
          SET r.mastery = $mastery
          `,
          { studentId: 'current_student', topic: area.topic, subject: area.subject, mastery: area.mastery }
        );
      }
      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to sync to Neo4j' });
    } finally {
      await session.close();
    }
  });

  // Vite middleware for development; static dist/ + SPA fallback in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gyanpeeth server [${os.hostname()}] running on http://localhost:${PORT}`);
  });
}

startServer();
