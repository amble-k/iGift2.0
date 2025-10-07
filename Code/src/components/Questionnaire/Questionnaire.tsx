import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  App as AntdApp,
  Button,
  Card,
  Divider,
  Empty,
  Progress,
  Radio,
  Space,
  Tag,
  Typography,
} from 'antd';
import { ArrowLeftOutlined, CheckOutlined } from '@ant-design/icons';
import LoadingState from '../Common/LoadingState';
import ErrorState from '../Common/ErrorState';
import { fetchQuestionnaire, submitAnswers } from '../../services/questionnaireService';
import type { QuestionnaireMeta, QuestionnaireQuestion } from '../../types/questionnaire';
import type { MatchResultResponse } from '../../types/result';
import { buildAnswerPayload, calculateProgress } from '../../utils/questionnaire';

type QuestionnaireProps = {
  onComplete: (result: MatchResultResponse) => void;
};

const { Title, Paragraph, Text } = Typography;

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete }) => {
  const { message } = AntdApp.useApp();
  const [meta, setMeta] = useState<QuestionnaireMeta | null>(null);
  const [questions, setQuestions] = useState<QuestionnaireQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const loadQuestions = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    setCurrentQuestionIndex(0);
    setAnswers({});

    try {
      const payload = await fetchQuestionnaire();
      setQuestions(payload.data);
      setMeta(payload.meta);
    } catch (error) {
      const fallbackMessage = '无法加载问卷，请稍后重试';
      setFetchError(error instanceof Error ? error.message || fallbackMessage : fallbackMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const answeredCount = useMemo(
    () => Object.values(answers).filter(Boolean).length,
    [answers],
  );

  const progressPercent = useMemo(
    () => calculateProgress(answeredCount, totalQuestions),
    [answeredCount, totalQuestions],
  );

  const handleAnswerSelect = (value: string) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex((index) => Math.max(index - 1, 0));
  };

  const handleNext = () => {
    if (!currentQuestion) {
      message.warning('暂无需要回答的问题');
      return;
    }

    if (!answers[currentQuestion.id]) {
      message.warning('请选择一个选项后继续');
      return;
    }

    if (currentQuestionIndex === totalQuestions - 1) {
      void handleSubmit();
      return;
    }

    setCurrentQuestionIndex((index) => Math.min(index + 1, totalQuestions - 1));
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    const payload = buildAnswerPayload(questions, answers);
    if (payload.length !== totalQuestions) {
      message.error('请完成所有题目后再提交');
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await submitAnswers(payload);
      onComplete(result);
    } catch (error) {
      const fallbackMessage = '提交失败，请稍后重试';
      message.error(error instanceof Error ? error.message || fallbackMessage : fallbackMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingState />;
  }

  if (fetchError) {
    return <ErrorState message={fetchError} onRetry={loadQuestions} />;
  }

  if (!currentQuestion) {
    return (
      <Card>
        <Empty
          description={
            <Space direction="vertical" size="small">
              <Title level={4}>问卷暂未配置</Title>
              <Text type="secondary">请联系管理员或稍后再试。</Text>
            </Space>
          }
        />
      </Card>
    );
  }

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <Space direction="vertical" size="large" className="questionnaire-container">
      <Card>
        <Space direction="vertical" size="small">
          <Text strong>问卷进度</Text>
          <Progress percent={progressPercent} showInfo />
          <Space size="small" wrap>
            <Tag color="purple">版本 {meta?.version}</Tag>
            <Tag color="geekblue">最后更新 {meta?.updatedAt}</Tag>
            <Tag color="cyan">共 {totalQuestions} 题</Tag>
          </Space>
        </Space>
      </Card>

      <Card>
        <Space direction="vertical" size="large" className="question-card">
          <div className="question-card__header">
            <Title level={4}>
              第 {currentQuestionIndex + 1} 题：{currentQuestion.question}
            </Title>
            <Paragraph type="secondary">
              请选择最符合你日常行为或偏好的选项，帮助我们更准确地匹配能力画像。
            </Paragraph>
          </div>

          <Radio.Group
            value={answers[currentQuestion.id]}
            onChange={(event) => handleAnswerSelect(event.target.value)}
            className="question-card__options"
          >
            <Space direction="vertical" size="middle" className="question-card__options-list">
              {currentQuestion.options.map((option) => (
                <Card
                  key={option.id}
                  className={`question-card__option${
                    answers[currentQuestion.id] === option.id ? ' question-card__option--selected' : ''
                  }`}
                  role="button"
                  onClick={() => handleAnswerSelect(option.id)}
                >
                  <Radio value={option.id}>
                    <Space direction="vertical" size={4}>
                      <Text strong>
                        {option.id}. {option.text}
                      </Text>
                    </Space>
                  </Radio>
                </Card>
              ))}
            </Space>
          </Radio.Group>

          <Divider />

          <Space className="question-card__actions">
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={handlePrevious}
              disabled={isFirstQuestion || isSubmitting}
            >
              上一题
            </Button>

            <Button
              type="primary"
              icon={isLastQuestion ? <CheckOutlined /> : undefined}
              loading={isSubmitting}
              onClick={handleNext}
            >
              {isLastQuestion ? '提交并查看结果' : '下一题'}
            </Button>
          </Space>
        </Space>
      </Card>
    </Space>
  );
};

export default Questionnaire;
