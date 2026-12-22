import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export interface TopicImage {
  url: string;
  caption: string;
  credit?: string;
}

export interface TopicDiagram {
  title: string;
  type: 'bar' | 'pie' | 'timeline' | 'hierarchy' | 'flow';
  description: string;
  unit?: string;
  data: Array<Record<string, string | number>>;
}

export interface TopicSubtopic {
  name: string;
  articles?: string;
  description: string;
  keyPoints?: string[];
}

export const syllabusSubjects = pgTable('syllabus_subjects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  paper: text('paper').notNull(),
  examStage: text('exam_stage').notNull().default('Prelims & Mains'),
  totalMarks: text('total_marks').notNull().default('250 Marks'),
  description: text('description').notNull(),
  weightage: text('weightage').notNull().default('Core'),
  color: text('color').notNull().default('#C45D30'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const syllabusTopics = pgTable(
  'syllabus_topics',
  {
    id: serial('id').primaryKey(),
    subjectSlug: text('subject_slug').notNull(),
    title: text('title').notNull(),
    overview: text('overview').notNull(),
    detailedNotes: text('detailed_notes').notNull().default(''),
    mastery: integer('mastery').notNull().default(50),
    upscRelevance: text('upsc_relevance').notNull().default('High'),
    upscTrend: text('upsc_trend').notNull().default(''),
    subtopics: jsonb('subtopics').$type<TopicSubtopic[]>().default([]).notNull(),
    keyFacts: jsonb('key_facts').$type<string[]>().default([]).notNull(),
    resources: jsonb('resources').$type<string[]>().default([]).notNull(),
    visuals: text('visuals'),
    images: jsonb('images').$type<TopicImage[]>().default([]).notNull(),
    diagrams: jsonb('diagrams').$type<TopicDiagram[]>().default([]).notNull(),
    pyqFocus: jsonb('pyq_focus').$type<string[]>().default([]).notNull(),
    sourceUrl: text('source_url'),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('syllabus_subject_title_idx').on(table.subjectSlug, table.title)]
);

export const questions = pgTable(
  'questions',
  {
    id: serial('id').primaryKey(),
    subject: text('subject').notNull(),
    topic: text('topic').notNull(),
    paper: text('paper').notNull().default('GS-I'),
    examYear: integer('exam_year'),
    isPyq: boolean('is_pyq').default(true).notNull(),
    questionText: text('question_text').notNull(),
    options: jsonb('options').$type<string[]>().notNull(),
    correctIndex: integer('correct_index').notNull(),
    explanation: text('explanation').notNull(),
    difficulty: text('difficulty').notNull().default('Medium'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('question_text_idx').on(table.questionText)]
);

export interface VocabItem {
  word: string;
  meaning: string;
  usage: string;
}

export const currentAffairs = pgTable(
  'current_affairs',
  {
    id: serial('id').primaryKey(),
    publishedDate: text('published_date').notNull(),
    category: text('category').notNull(),
    title: text('title').notNull(),
    summary: text('summary').notNull(),
    upscRelevance: text('upsc_relevance').notNull(),
    source: text('source').notNull(),
    sourceUrl: text('source_url').notNull(),
    keyEntities: jsonb('key_entities').$type<string[]>().default([]).notNull(),
    syllabusLink: text('syllabus_link').notNull().default('General Studies'),
    englishVocab: jsonb('english_vocab').$type<VocabItem[]>().default([]).notNull(),
    precisNote: text('precis_note').notNull().default(''),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('ca_source_url_idx').on(table.sourceUrl)]
);

export const studySessions = pgTable('study_sessions', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(),
  subject: text('subject').notNull(),
  topic: text('topic').notNull(),
  durationMinutes: integer('duration_minutes').notNull().default(15),
  score: integer('score').notNull().default(0),
  totalQuestions: integer('total_questions').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const userTopicMastery = pgTable(
  'user_topic_mastery',
  {
    id: serial('id').primaryKey(),
    userId: text('user_id').notNull(),
    subject: text('subject').notNull(),
    topic: text('topic').notNull(),
    mastery: integer('mastery').notNull().default(50),
    attemptsCount: integer('attempts_count').notNull().default(1),
    lastReviewedAt: timestamp('last_reviewed_at').defaultNow().notNull(),
    nextReviewAt: timestamp('next_review_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('user_subject_topic_idx').on(table.userId, table.subject, table.topic)]
);

export const syncLogs = pgTable('sync_logs', {
  id: serial('id').primaryKey(),
  triggerType: text('trigger_type').notNull(), // 'cron' | 'manual' | 'cicd'
  status: text('status').notNull(), // 'success' | 'partial' | 'failed'
  newsCount: integer('news_count').notNull().default(0),
  syllabusCount: integer('syllabus_count').notNull().default(0),
  pyqCount: integer('pyq_count').notNull().default(0),
  details: text('details'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
