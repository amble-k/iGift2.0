export interface QuestionOption {
  id: string;
  text: string;
  scores: Record<string, number>;
}

export interface QuestionnaireQuestion {
  id: string;
  question: string;
  options: QuestionOption[];
}

export interface QuestionnaireMeta {
  version: string;
  updatedAt: string;
  total: number;
}

export interface QuestionnaireResponse {
  meta: QuestionnaireMeta;
  data: QuestionnaireQuestion[];
}

export interface AnswerPayload {
  questionId: string;
  optionId: string;
}

export interface AbilityDetail {
  ability: string;
  label: string;
  description: string;
  careers: string[];
}
