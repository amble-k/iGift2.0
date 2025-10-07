import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Alert, Card, Skeleton, Space, Typography } from 'antd';
import ResultSummary from '../../components/ResultDisplay/ResultSummary';
import { useAssessment } from '../../context/AssessmentContext';
import { fetchAbilities, fetchResultById } from '../../services/questionnaireService';
import type { AbilityDetail } from '../../types/questionnaire';

const { Title, Text } = Typography;

const ResultPage: React.FC = () => {
  const { result, resultId, storeResult, resetResult } = useAssessment();
  const [abilities, setAbilities] = useState<AbilityDetail[]>([]);
  const [isAbilityLoading, setIsAbilityLoading] = useState(false);
  const [abilityError, setAbilityError] = useState<string | null>(null);
  const [isResultLoading, setIsResultLoading] = useState(false);
  const [resultError, setResultError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    let isMounted = true;
    const rid = searchParams.get('rid');

    const loadResult = async () => {
      if (!rid || result) return;
      setIsResultLoading(true);
      setResultError(null);
      try {
        const payload = await fetchResultById(rid);
        if (isMounted) {
          storeResult(payload, payload.resultId);
        }
      } catch (err) {
        if (isMounted) {
          const fallbackMessage = '结果信息加载失败, 请重新测评';
          setResultError(err instanceof Error ? err.message : fallbackMessage);
        }
      } finally {
        if (isMounted) {
          setIsResultLoading(false);
        }
      }
    };

    void loadResult();
    return () => {
      isMounted = false;
    };
  }, [result, searchParams, storeResult]);

  useEffect(() => {
    let isMounted = true;
    const loadAbilities = async () => {
      if (!result) return;
      setIsAbilityLoading(true);
      setAbilityError(null);
      try {
        const payload = await fetchAbilities();
        if (isMounted) {
          setAbilities(payload);
        }
      } catch (err) {
        if (isMounted) {
          const fallbackMessage = '能力标签获取失败, 将仅展示基础结果';
          setAbilityError(err instanceof Error ? err.message : fallbackMessage);
        }
      } finally {
        if (isMounted) {
          setIsAbilityLoading(false);
        }
      }
    };

    void loadAbilities();
    return () => {
      isMounted = false;
    };
  }, [result]);

  const handleRestart = () => {
    resetResult();
    navigate('/test');
  };

  if (!result && !isResultLoading) {
    return <Navigate to="/test" replace />;
  }

  return (
    <Space direction="vertical" size="large" className="result-page">
      <Card>
        <Space direction="vertical" size="small">
          <Title level={2}>测评结果</Title>
          {resultId ? <Text type="secondary">结果编号：{resultId}</Text> : null}
        </Space>
        {resultError ? (
          <Alert type="error" message={resultError} showIcon style={{ marginTop: 16 }} />
        ) : null}
        {abilityError ? (
          <Alert type="warning" message={abilityError} showIcon style={{ marginTop: 16 }} />
        ) : null}
      </Card>

      {isResultLoading || isAbilityLoading ? (
        <Card>
          <Skeleton active paragraph={{ rows: 6 }} />
        </Card>
      ) : null}

      {result ? (
        <ResultSummary result={result} abilities={abilities} onRestart={handleRestart} />
      ) : null}
    </Space>
  );
};

export default ResultPage;
