import React, { useMemo } from 'react';

const Result = ({ result, onRestart }) => {
  const hasResult = Boolean(result);

  const abilityLabelMap = useMemo(() => {
    if (!hasResult) {
      return new Map();
    }
    return new Map(result.topAbilities?.map((item) => [item.ability, item.label || item.ability]) || []);
  }, [hasResult, result]);

  const sortedScores = useMemo(() => {
    if (!hasResult || !result.scores) {
      return [];
    }
    return Object.entries(result.scores)
      .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
      .slice(0, 10);
  }, [hasResult, result]);

  if (!hasResult) {
    return <div className="result">正在加载结果...</div>;
  }

  const { personality, topAbilities = [], recommendedCareers = [], developmentAdvice } = result;

  return (
    <div className="result">
      <h2>测试结果分析</h2>

      <div className="result-content">
        <section className="result-item">
          <h4>主要性格类型</h4>
          <p className="result-title">{personality?.name || '平衡型人才'}</p>
          {personality?.description && <p className="result-description">{personality.description}</p>}
        </section>

        <section className="result-item">
          <h4>核心能力优势</h4>
          <div>
            {topAbilities.length === 0 && <p>暂无识别的优势，请重试。</p>}
            {topAbilities.map((ability, index) => (
              <p key={ability.ability}>
                {index + 1}. {ability.label || ability.ability}（得分：{ability.score}）
              </p>
            ))}
          </div>
        </section>

        <section className="result-item">
          <h4>职业发展建议</h4>
          <div>
            {recommendedCareers.length === 0 && <p>暂无推荐职业方向。</p>}
            {recommendedCareers.map((career, index) => (
              <p key={career}>
                {index + 1}. {career}
              </p>
            ))}
          </div>
        </section>

        <section className="result-item">
          <h4>发展建议</h4>
          <p>{developmentAdvice || personality?.developmentAdvice || '保持学习与探索，持续拓展个人潜力。'}</p>
        </section>

        {sortedScores.length > 0 && (
          <section className="result-item">
            <h4>能力分数概览</h4>
            <ul className="score-list">
              {sortedScores.map(([ability, score]) => {
                const label = abilityLabelMap.get(ability) || ability;
                return (
                  <li key={ability}>
                    <span>{label}</span>
                    <span>{score}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>

      <button className="btn btn-primary" onClick={onRestart}>
        重新测试
      </button>
    </div>
  );
};

export default Result;
