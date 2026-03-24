import express from 'express';
import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import path from 'path';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  let driver: any = null;
  if (process.env.NEO4J_URI) {
    driver = neo4j.driver(
      process.env.NEO4J_URI,
      neo4j.auth.basic(process.env.NEO4J_USER || 'neo4j', process.env.NEO4J_PASSWORD || 'password')
    );
  } else {
    console.warn('NEO4J_URI not set, knowledge graph sync will be disabled.');
  }

  app.post('/api/knowledge-graph/sync', async (req, res) => {
    if (!driver) {
      return res.status(503).json({ error: 'Knowledge graph service not configured' });
    }
    const { weakAreas } = req.body;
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

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
