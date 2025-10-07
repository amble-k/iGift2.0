const crypto = require('crypto');
const { abilityCatalog } = require('../data/abilityCatalog');
const { questions } = require('../data/questions');
const { questionnaireMeta } = require('../data/meta');
const { personalityProfiles, defaultPersonality } = require('../data/personalityProfiles');

const questionMap = new Map(questions.map((question) => [question.id, question]));
const resultStore = new Map();

const generateResultId = () =>
  typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : crypto.randomBytes(16).toString('hex');

const getQuestionnaire = () => ({
  meta: {
    ...questionnaireMeta,
    total: questions.length,
  },
  data: questions,
});

const getAbilities = () =>
  Object.entries(abilityCatalog).map(([ability, meta]) => ({
    ability,
    ...meta,
  }));

const validateAnswer = (answer) => {
  if (!answer || typeof answer !== 'object') {
    return '回答项必须是对象';
  }
  if (!answer.questionId || typeof answer.questionId !== 'string') {
    return '缺少题目编号';
  }
  if (!answer.optionId || typeof answer.optionId !== 'string') {
    return '缺少选项编号';
  }

  const question = questionMap.get(answer.questionId);
  if (!question) {
    return `题目 ${answer.questionId} 不存在`;
  }

  const option = question.options.find((item) => item.id === answer.optionId);
  if (!option) {
    return `题目 ${answer.questionId} 中不存在选项 ${answer.optionId}`;
  }

  return null;
};

const mergeScores = (baseScores, deltaScores) => {
  Object.entries(deltaScores).forEach(([ability, value]) => {
    const numericValue = Number(value) || 0;
    baseScores[ability] = (baseScores[ability] || 0) + numericValue;
  });
};

const calculateScores = (answers) => {
  const scores = {};
  const errors = [];

  answers.forEach((answer) => {
    const validationError = validateAnswer(answer);
    if (validationError) {
      errors.push(validationError);
      return;
    }

    const question = questionMap.get(answer.questionId);
    const option = question.options.find((item) => item.id === answer.optionId);
    mergeScores(scores, option.scores);
  });

  return { scores, errors };
};

const buildTopAbilities = (scores, limit = 3) =>
  Object.entries(scores)
    .filter(([, value]) => value > 0)
    .sort(([, valueA], [, valueB]) => valueB - valueA)
    .slice(0, limit);

const matchPersonalityProfile = (topAbilities) => {
  const abilitySet = new Set(topAbilities.map(([ability]) => ability));
  const profile =
    personalityProfiles.find(({ match }) => match.every((ability) => abilitySet.has(ability))) ||
    defaultPersonality;

  return {
    id: profile.id,
    name: profile.name,
    description: profile.description,
    developmentAdvice: profile.developmentAdvice,
  };
};

const aggregateCareerSuggestions = (topAbilities) => {
  const allCareers = topAbilities.flatMap(([ability]) => abilityCatalog[ability]?.careers || []);
  return Array.from(new Set(allCareers));
};

const formatMatchResult = ({ scores, topAbilities, personality, recommendedCareers }) => ({
  personality,
  topAbilities: topAbilities.map(([ability, scoreValue]) => ({
    ability,
    label: abilityCatalog[ability]?.label || ability,
    score: scoreValue,
  })),
  recommendedCareers,
  developmentAdvice: personality.developmentAdvice,
  scores,
});

const submitAnswers = (answers) => {
  if (!Array.isArray(answers) || answers.length === 0) {
    const error = new Error('请提供有效的答题数据');
    error.status = 400;
    throw error;
  }

  const { scores, errors } = calculateScores(answers);

  if (errors.length > 0) {
    const error = new Error('答题数据存在问题');
    error.status = 400;
    error.details = errors;
    throw error;
  }

  const topAbilities = buildTopAbilities(scores);
  const personality = matchPersonalityProfile(topAbilities);
  const recommendedCareers = aggregateCareerSuggestions(topAbilities);

  const matchResult = formatMatchResult({ scores, topAbilities, personality, recommendedCareers });
  const resultId = generateResultId();

  resultStore.set(resultId, matchResult);

  return {
    resultId,
    ...matchResult,
  };
};

const getResultById = (resultId) => {
  if (!resultStore.has(resultId)) {
    const error = new Error('未找到对应的测评结果');
    error.status = 404;
    throw error;
  }
  return {
    resultId,
    ...resultStore.get(resultId),
  };
};

const generatePdfPlaceholder = (resultId) => {
  const result = getResultById(resultId);
  return {
    message: 'PDF 生成功能尚未实现，请后续接入 pdfmake 或其他文档服务。',
    resultId,
    personality: result.personality,
  };
};

module.exports = {
  getQuestionnaire,
  getAbilities,
  submitAnswers,
  getResultById,
  generatePdfPlaceholder,
};
