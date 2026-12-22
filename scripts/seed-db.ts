import dotenv from 'dotenv';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';
import * as schema from '../src/db/schema.js';
import { FULL_UPSC_SYLLABUS } from '../src/data/upscFullSyllabus.js';
import { UPSC_SEED_PYQS } from '../api/_lib/seedData.js';

dotenv.config();

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set in .env');
  }

  const client = neon(url);
  const db = drizzle(client, { schema });

  console.log('Seeding full UPSC syllabus into PostgreSQL...');

  let subjectCount = 0;
  let topicCount = 0;

  for (const sub of FULL_UPSC_SYLLABUS) {
    await db
      .insert(schema.syllabusSubjects)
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
        target: schema.syllabusSubjects.slug,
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
    subjectCount++;

    for (const topic of sub.topics) {
      await db
        .insert(schema.syllabusTopics)
        .values({
          subjectSlug: sub.slug,
          title: topic.title,
          overview: topic.overview,
          detailedNotes: topic.detailedNotes,
          mastery: topic.mastery,
          upscRelevance: topic.upscRelevance,
          upscTrend: topic.upscTrend,
          subtopics: topic.subtopics,
          keyFacts: topic.keyFacts,
          resources: topic.resources,
          visuals: topic.visuals,
          images: topic.images,
          diagrams: topic.diagrams,
          pyqFocus: topic.pyqFocus,
          sourceUrl: topic.sourceUrl,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: [schema.syllabusTopics.subjectSlug, schema.syllabusTopics.title],
          set: {
            overview: topic.overview,
            detailedNotes: topic.detailedNotes,
            mastery: topic.mastery,
            upscRelevance: topic.upscRelevance,
            upscTrend: topic.upscTrend,
            subtopics: topic.subtopics,
            keyFacts: topic.keyFacts,
            resources: topic.resources,
            visuals: topic.visuals,
            images: topic.images,
            diagrams: topic.diagrams,
            pyqFocus: topic.pyqFocus,
            sourceUrl: topic.sourceUrl,
            updatedAt: new Date(),
          },
        });
      topicCount++;
    }
  }

  let pyqCount = 0;
  for (const q of UPSC_SEED_PYQS) {
    await db
      .insert(schema.questions)
      .values(q)
      .onConflictDoNothing({ target: schema.questions.questionText });
    pyqCount++;
  }

  await db.insert(schema.syncLogs).values({
    triggerType: 'manual',
    status: 'success',
    newsCount: 0,
    syllabusCount: topicCount,
    pyqCount,
    details: `Seeded ${subjectCount} subjects, ${topicCount} full topics (with notes, images & diagrams), and ${pyqCount} PYQs.`,
  });

  // Remove any legacy stub rows with empty detailed_notes or obsolete 'science' slug
  await db.execute(sql`DELETE FROM syllabus_topics WHERE detailed_notes = '' OR subject_slug = 'science'`);
  await db.execute(sql`DELETE FROM syllabus_subjects WHERE slug = 'science'`);

  // Verify exact counts & per-subject breakdown from PostgreSQL
  const breakdown = await db.execute(sql`
    SELECT s.slug, s.name, s.paper,
           COUNT(t.id)::int AS topics,
           COALESCE(SUM(jsonb_array_length(t.diagrams)), 0)::int AS diagrams,
           COALESCE(SUM(jsonb_array_length(t.images)), 0)::int AS images
    FROM syllabus_subjects s
    LEFT JOIN syllabus_topics t ON t.subject_slug = s.slug
    GROUP BY s.slug, s.name, s.paper
    ORDER BY s.paper, s.name
  `);
  const [subRows] = await db.select({ count: sql<number>`count(*)::int` }).from(schema.syllabusSubjects);
  const [topRows] = await db.select({ count: sql<number>`count(*)::int` }).from(schema.syllabusTopics);
  const [qRows] = await db.select({ count: sql<number>`count(*)::int` }).from(schema.questions);

  console.table(breakdown.rows);
  console.log(`SUCCESS -> PostgreSQL counts: subjects=${subRows.count}, topics=${topRows.count}, questions=${qRows.count}`);
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
