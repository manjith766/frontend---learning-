import { WEEK_1_DAYS } from './week1Days.js';
import { WEEK_2_DAYS } from './week2Days.js';
import { WEEK_3_DAYS } from './week3Days.js';
import { WEEK_4_DAYS } from './week4Days.js';
import { BONUS_DAYS } from './bonusDays.js';
import { WEEKS_META } from './weeksMeta.js';

export const CURRICULUM_DAYS = [
  ...WEEK_1_DAYS,
  ...WEEK_2_DAYS,
  ...WEEK_3_DAYS,
  ...WEEK_4_DAYS,
  ...BONUS_DAYS,
];

export const ALL_TOPICS = CURRICULUM_DAYS.flatMap((day) =>
  day.topics.map((topic) => ({
    ...topic,
    dayTitle: day.title,
    week: day.week,
  }))
);

export function getDayByNumber(dayNumber) {
  const num = Number(dayNumber);
  return CURRICULUM_DAYS.find((d) => d.dayNumber === num) || CURRICULUM_DAYS[0];
}

export function getTopicById(topicId) {
  return ALL_TOPICS.find((t) => t.id === topicId) || null;
}

export const CURRICULUM_COVERAGE = ALL_TOPICS.map((t) => ({
  dayNumber: t.dayNumber,
  week: t.week,
  dayTitle: t.dayTitle,
  topicId: t.id,
  topicTitle: t.title,
  hasContent: Boolean(
    t.beginnerContent?.definition &&
      t.internalWorking?.summary &&
      t.intermediateContent?.summary &&
      t.advancedContent?.summary &&
      t.examples?.length &&
      t.exercises?.length &&
      t.quiz?.question
  ),
}));

export { WEEKS_META };
