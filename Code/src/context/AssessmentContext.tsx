import { createContext, useContext, useMemo, useState, useCallback, type ReactNode } from 'react';
import type { MatchResult } from '../types/result';

type AssessmentContextValue = {
  result: MatchResult | null;
  resultId: string | null;
  storeResult: (value: MatchResult | null, resultId?: string | null) => void;
  resetResult: () => void;
};

const AssessmentContext = createContext<AssessmentContextValue | undefined>(undefined);

export const AssessmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<{ result: MatchResult | null; resultId: string | null }>({
    result: null,
    resultId: null,
  });

  const storeResult = useCallback((value: MatchResult | null, resultId: string | null = null) => {
    setState({
      result: value,
      resultId,
    });
  }, []);

  const resetResult = useCallback(() => {
    setState({ result: null, resultId: null });
  }, []);

  const value = useMemo<AssessmentContextValue>(
    () => ({
      result: state.result,
      resultId: state.resultId,
      storeResult,
      resetResult,
    }),
    [state.result, state.resultId, storeResult, resetResult],
  );

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
};

export const useAssessment = (): AssessmentContextValue => {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within AssessmentProvider');
  }
  return context;
};
