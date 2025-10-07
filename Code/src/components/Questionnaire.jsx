import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchQuestionnaire, submitAnswers } from '../services/api';

const Questionnaire = ({ onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [fetchError, setFetchError] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const loadQuestions = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    setAnswers({});
    setCurrentQuestionIndex(0);

    try {
      const payload = await fetchQuestionnaire();
      setQuestions(payload?.data || []);
    } catch (error) {
      setFetchError(error.message || '无法加载问卷，请稍后重试。');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const currentQuestion = questions[currentQuestionIndex];
  const questionCount = questions.length;

  const hasAnswer = useMemo(() => {
    if (!currentQuestion) return false;
    return answers[currentQuestion.id] !== undefined;
  }, [answers, currentQuestion]);

  const handleAnswerSelect = (optionId) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((index) => index - 1);
    }
  };

  const buildAnswerPayload = () =>
    questions
      .map((question) => ({
        questionId: question.id,
        optionId: answers[question.id],
      }))
      .filter((entry) => entry.optionId);

  const handleSubmit = async () => {
    if (isSubmitting) return;
    const payload = buildAnswerPayload();
    if (payload.length !== questions.length) {
      setSubmitError('请完成所有题目后再提交');
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);
      const result = await submitAnswers(payload);
      onComplete(result);
    } catch (error) {
      setSubmitError(error.message || '提交失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!hasAnswer || isSubmitting) return;

    if (currentQuestionIndex < questionCount - 1) {
      setCurrentQuestionIndex((index) => index + 1);
    } else {
      handleSubmit();
    }
  };

  if (isLoading) {
    return (
      <div className="questionnaire questionnaire--loading">
        <p>正在加载问卷...</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="questionnaire questionnaire--error">
        <p>{fetchError}</p>
        <button className="btn btn-primary" onClick={loadQuestions}>
          重新加载
        </button>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="questionnaire questionnaire--empty">
        <p>暂未配置问卷，请稍后再试。</p>
      </div>
    );
  }

  const isLastQuestion = currentQuestionIndex === questionCount - 1;

  return (
    <div className="questionnaire">
      <div className="progress">
        <h3>问题 {currentQuestionIndex + 1} / {questionCount}</h3>
      </div>

      <div className="question">
        <h3>{currentQuestion.question}</h3>
        <div className="options">
          {currentQuestion.options.map((option) => {
            const isSelected = answers[currentQuestion.id] === option.id;
            return (
              <button
                type="button"
                key={option.id}
                className={`option ${isSelected ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(option.id)}
                disabled={isSubmitting}
              >
                <strong>{option.id}.</strong> {option.text}
              </button>
            );
          })}
        </div>
      </div>

      {submitError && <p className="error-message">{submitError}</p>}

      <div className="navigation">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0 || isSubmitting}
        >
          上一题
        </button>

        <button className="btn btn-primary" onClick={handleNext} disabled={!hasAnswer || isSubmitting}>
          {isSubmitting ? '正在提交...' : isLastQuestion ? '查看结果' : '下一题'}
        </button>
      </div>
    </div>
  );
};

export default Questionnaire;
