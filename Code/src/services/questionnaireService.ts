import apiClient from './apiClient';
import type {
  AbilityDetail,
  AnswerPayload,
  QuestionnaireResponse,
} from '../types/questionnaire';
import type { MatchResultResponse, PdfPreview } from '../types/result';

export const fetchQuestionnaire = async (): Promise<QuestionnaireResponse> => {
  const { data } = await apiClient.get<QuestionnaireResponse>('/questions');
  return data;
};

export const fetchAbilities = async (): Promise<AbilityDetail[]> => {
  const { data } = await apiClient.get<AbilityDetail[]>('/abilities');
  return data;
};

export const submitAnswers = async (answers: AnswerPayload[]): Promise<MatchResultResponse> => {
  const { data } = await apiClient.post<MatchResultResponse>('/submit', { answers });
  return data;
};

export const fetchResultById = async (resultId: string): Promise<MatchResultResponse> => {
  const { data } = await apiClient.get<MatchResultResponse>(`/result/${resultId}`);
  return data;
};

export const fetchResultPdf = async (resultId: string): Promise<PdfPreview> => {
  const { data } = await apiClient.get<PdfPreview>(`/pdf/${resultId}`);
  return data;
};
