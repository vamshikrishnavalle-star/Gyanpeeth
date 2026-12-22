import type { FullSubject } from './upscTypes.js';
import { SYLLABUS_PART_1 } from './upscSyllabusPart1.js';
import { SYLLABUS_PART_2 } from './upscSyllabusPart2.js';
import { SYLLABUS_PART_3 } from './upscSyllabusPart3.js';

export type { FullSubject, FullTopic, TopicDiagram, TopicImage, TopicSubtopic } from './upscTypes.js';
export { slugifySubject } from './upscTypes.js';

export const FULL_UPSC_SYLLABUS: FullSubject[] = [
  ...SYLLABUS_PART_1,
  ...SYLLABUS_PART_2,
  ...SYLLABUS_PART_3,
];
