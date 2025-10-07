import type { AnswerPayload, QuestionnaireQuestion } from '../types/questionnaire';

export const buildAnswerPayload = (
  questions: QuestionnaireQuestion[],
  answers: Record<string, string>,
): AnswerPayload[] =>
  questions
    .map((question) => ({
      questionId: question.id,
      optionId: answers[question.id],
    }))
    .filter((entry): entry is AnswerPayload => Boolean(entry.optionId));

export const calculateProgress = (answeredCount: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((answeredCount / total) * 100);
};
