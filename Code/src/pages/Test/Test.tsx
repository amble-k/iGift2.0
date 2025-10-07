import { useNavigate } from 'react-router-dom';
import Questionnaire from '../../components/Questionnaire/Questionnaire';
import { useAssessment } from '../../context/AssessmentContext';
import type { MatchResultResponse } from '../../types/result';

const TestPage: React.FC = () => {
  const { storeResult } = useAssessment();
  const navigate = useNavigate();

  const handleComplete = (result: MatchResultResponse) => {
    storeResult(result, result.resultId);
    navigate(`/result?rid=${result.resultId}`);
  };

  return <Questionnaire onComplete={handleComplete} />;
};

export default TestPage;
