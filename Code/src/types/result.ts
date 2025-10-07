export interface AbilityScore {
  ability: string;
  label: string;
  score: number;
}

export interface PersonalityProfile {
  id: string;
  name: string;
  description: string;
  developmentAdvice: string | string[];
}

export type RawScoreMap = Record<string, number>;

export interface MatchResult {
  personality: PersonalityProfile;
  topAbilities: AbilityScore[];
  recommendedCareers: string[];
  developmentAdvice: string | string[];
  scores: RawScoreMap;
}

export interface MatchResultResponse extends MatchResult {
  resultId: string;
}

export interface PdfPreview {
  message: string;
  resultId: string;
  personality: PersonalityProfile;
}
