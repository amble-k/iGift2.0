const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const questionnaireMeta = {
  version: '1.1.0',
  updatedAt: new Date().toISOString(),
};

const abilityCatalog = {
  leadership: {
    label: '领导力',
    description: '擅长统筹团队资源，推动项目前进并制定战略方向。',
    careers: ['项目经理', '团队负责人', '管理顾问'],
  },
  organization: {
    label: '组织力',
    description: '善于规划流程、分配资源，保持团队运作高效有序。',
    careers: ['运营主管', '策划经理', '产品经理'],
  },
  creativity: {
    label: '创造力',
    description: '能够发散思维，提出新颖观点并驱动创新落地。',
    careers: ['产品设计师', '品牌策划', '创新顾问'],
  },
  communication: {
    label: '沟通力',
    description: '善于分享观点、协调需求，能够建立良好的人际合作。',
    careers: ['客户经理', '培训讲师', '公关专员'],
  },
  focus: {
    label: '专注力',
    description: '能长时间保持注意力并稳步推进任务完成。',
    careers: ['质量工程师', '软件开发工程师', '执行专员'],
  },
  reliability: {
    label: '可靠度',
    description: '做事踏实细致，能够稳定产出并值得信赖。',
    careers: ['运营专员', '项目协调员', '行政主管'],
  },
  empathy: {
    label: '同理心',
    description: '能够站在他人角度思考，关注团队成员和客户的真实需求。',
    careers: ['人力资源顾问', '心理咨询师', '客户成功经理'],
  },
  collaboration: {
    label: '协作力',
    description: '擅长推动跨团队合作，善于整合资源达成共识。',
    careers: ['Scrum Master', '跨部门协调员', '社区运营'],
  },
  analytical: {
    label: '分析力',
    description: '善于解析信息、梳理逻辑，并提出可行的解决方案。',
    careers: ['数据分析师', '商业分析师', '策略顾问'],
  },
  problem_solving: {
    label: '问题解决力',
    description: '能够在复杂情境下快速定位问题并制定应对方案。',
    careers: ['技术支持工程师', '产品经理', '项目顾问'],
  },
  adaptability: {
    label: '适应力',
    description: '面对变化能够迅速调整策略，保持灵活和敏捷。',
    careers: ['创业者', '增长经理', '创新项目负责人'],
  },
  persistence: {
    label: '韧性',
    description: '遇到阻力时仍能保持动力，坚持不懈地推进目标。',
    careers: ['销售主管', '业务拓展经理', '项目执行负责人'],
  },
  stability: {
    label: '稳定性',
    description: '喜欢有节奏的工作环境，擅长在规则内持续稳定输出。',
    careers: ['风险控制专员', '财务分析师', '行政主管'],
  },
  innovation: {
    label: '创新驱动',
    description: '拥抱新事物，乐于尝试不同方法探索最佳解。',
    careers: ['产品创新经理', 'UX 设计师', '创业伙伴'],
  },
  learning: {
    label: '学习力',
    description: '对知识充满好奇，能够快速吸收信息并转化为成果。',
    careers: ['培训讲师', '学习体验设计师', '咨询顾问'],
  },
  decisiveness: {
    label: '决断力',
    description: '能够快速权衡利弊，作出清晰且方向明确的选择。',
    careers: ['业务经理', '运营负责人', '产品负责人'],
  },
  planning: {
    label: '规划力',
    description: '擅长制定计划、拆解目标并跟踪执行进度。',
    careers: ['项目经理', '战略规划师', 'PMO'],
  },
  execution: {
    label: '执行力',
    description: '行动速度快，能够把想法迅速转化为实质成果。',
    careers: ['运营经理', '市场推广负责人', '业务拓展主管'],
  },
};

const questions = [
  {
    id: 'team-role',
    question: '在团队项目中，你更倾向于：',
    options: [
      {
        id: 'A',
        text: '担任领导角色，组织资源并分配任务',
        scores: { leadership: 3, organization: 2 },
      },
      {
        id: 'B',
        text: '积极参与讨论，提出创意并鼓励团队沟通',
        scores: { creativity: 3, communication: 2 },
      },
      {
        id: 'C',
        text: '专注完成被分配的具体任务，确保质量稳定',
        scores: { focus: 3, reliability: 2 },
      },
      {
        id: 'D',
        text: '协调成员关系，帮助化解冲突并维持合作氛围',
        scores: { empathy: 3, collaboration: 2 },
      },
    ],
  },
  {
    id: 'challenge-response',
    question: '面对新的挑战时，你的第一反应是：',
    options: [
      {
        id: 'A',
        text: '拆解问题并分析成因，找出最关键的突破口',
        scores: { analytical: 3, problem_solving: 2 },
      },
      {
        id: 'B',
        text: '与伙伴交流，主动寻求反馈和协同解决思路',
        scores: { empathy: 2, collaboration: 3 },
      },
      {
        id: 'C',
        text: '先收集信息，整理计划后再稳步推进',
        scores: { focus: 2, planning: 3 },
      },
      {
        id: 'D',
        text: '快速尝试不同方法，持续迭代直到见效',
        scores: { adaptability: 3, persistence: 2 },
      },
    ],
  },
  {
    id: 'work-environment',
    question: '你更喜欢的工作节奏是：',
    options: [
      {
        id: 'A',
        text: '快速推进、充满挑战与变化的环境',
        scores: { adaptability: 2, decisiveness: 3 },
      },
      {
        id: 'B',
        text: '稳定、有明确流程且可预期的节奏',
        scores: { stability: 3, reliability: 2 },
      },
      {
        id: 'C',
        text: '自由灵活，可以自主管理时间与节奏',
        scores: { innovation: 2, adaptability: 3 },
      },
      {
        id: 'D',
        text: '有清晰结构和规则，执行步骤井然有序',
        scores: { organization: 2, planning: 3 },
      },
    ],
  },
  {
    id: 'learning-style',
    question: '学习新技能时，你倾向于：',
    options: [
      {
        id: 'A',
        text: '亲自上手实践，通过做中学掌握要点',
        scores: { learning: 2, execution: 3 },
      },
      {
        id: 'B',
        text: '先阅读理论资料，理解原理后再应用',
        scores: { learning: 3, analytical: 2 },
      },
      {
        id: 'C',
        text: '借助线上课程或体系化培训循序渐进',
        scores: { learning: 2, planning: 3 },
      },
      {
        id: 'D',
        text: '与他人讨论交流，通过分享碰撞新想法',
        scores: { communication: 3, collaboration: 2 },
      },
    ],
  },
  {
    id: 'decision-style',
    question: '你的决策风格更接近：',
    options: [
      {
        id: 'A',
        text: '依靠数据与事实，制定周密可执行的方案',
        scores: { analytical: 2, planning: 3 },
      },
      {
        id: 'B',
        text: '综合团队意见，尽量兼顾每个人的感受',
        scores: { empathy: 3, collaboration: 2 },
      },
      {
        id: 'C',
        text: '快速拍板并立即行动，通过执行检验方向',
        scores: { decisiveness: 2, execution: 3 },
      },
      {
        id: 'D',
        text: '深思熟虑，小心求证后再作出最终选择',
        scores: { planning: 3, reliability: 2 },
      },
    ],
  },
];

const questionMap = new Map(questions.map((question) => [question.id, question]));

const personalityProfiles = [
  {
    id: 'strategic-leader',
    name: '战略型领导者',
    description: '擅长搭建整体框架并带领团队前进，适合承担复杂项目和管理岗位。',
    developmentAdvice: '持续打磨跨部门协调能力，结合数据分析优化决策质量。',
    match: ['leadership', 'organization', 'planning'],
  },
  {
    id: 'innovative-thinker',
    name: '创新型思考者',
    description: '思维灵活、点子丰富，能够在不确定情境下找到突破口。',
    developmentAdvice: '加强商业可行性分析，与执行团队紧密合作提升落地效率。',
    match: ['creativity', 'innovation', 'adaptability'],
  },
  {
    id: 'collaborative-supporter',
    name: '支持型协作者',
    description: '关注团队氛围与成员成长，善于搭建互信关系并推动协作。',
    developmentAdvice: '补充项目规划和数据分析能力，让建议更具可操作性。',
    match: ['empathy', 'collaboration'],
  },
  {
    id: 'execution-specialist',
    name: '执行型实践者',
    description: '行动力强、执行到位，能够把计划拆解成可落地的具体步骤。',
    developmentAdvice: '多参与策略讨论与跨团队协作，扩大影响范围与领导潜力。',
    match: ['focus', 'reliability', 'execution'],
  },
];

const defaultPersonality = {
  id: 'balanced-creator',
  name: '平衡型成长者',
  description: '拥有多元能力与潜力，适合在多场景中探索最适合自己的职业路径。',
  developmentAdvice: '继续积累跨领域经验，建立个人优势组合并主动争取关键项目。',
};

const buildTopAbilities = (scores, limit = 3) =>
  Object.entries(scores)
    .filter(([, value]) => value > 0)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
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
    developmentAdvice: profile.developmentAdvice || defaultPersonality.developmentAdvice,
  };
};

const aggregateCareerSuggestions = (topAbilities) => {
  const allCareers = topAbilities.flatMap(([ability]) => abilityCatalog[ability]?.careers || []);
  return Array.from(new Set(allCareers));
};

const bumpQuestionnaireVersion = () => {
  questionnaireMeta.updatedAt = new Date().toISOString();
};

const normalizeQuestionPayload = (payload) => {
  const { id, question, options } = payload || {};
  if (!question || typeof question !== 'string') {
    throw new Error('问题内容不能为空');
  }
  if (!Array.isArray(options) || options.length < 2) {
    throw new Error('选项数量至少需要两个');
  }

  const normalizedOptions = options.map((option, index) => {
    const optionId = option.id || String.fromCharCode(65 + index);
    if (!option.text || typeof option.text !== 'string') {
      throw new Error('选项内容不能为空');
    }
    if (!option.scores || typeof option.scores !== 'object') {
      throw new Error('选项评分配置缺失');
    }

    const sanitizedScores = Object.entries(option.scores).reduce(
      (accumulator, [ability, scoreValue]) => {
        if (typeof scoreValue !== 'number' || Number.isNaN(scoreValue)) {
          throw new Error(`能力「${ability}」的分值无效`);
        }
        accumulator[ability] = scoreValue;
        return accumulator;
      },
      {},
    );

    return {
      id: optionId,
      text: option.text,
      scores: sanitizedScores,
    };
  });

  return {
    id: id || `custom-${Date.now()}`,
    question,
    options: normalizedOptions,
  };
};

const calculateScores = (answers) => {
  const errors = [];
  const scores = {};

  Object.keys(abilityCatalog).forEach((ability) => {
    scores[ability] = 0;
  });

  answers.forEach(({ questionId, optionId }, index) => {
    const question = questionMap.get(questionId);
    if (!question) {
      errors.push(`第 ${index + 1} 个回答引用了不存在的问题：${questionId}`);
      return;
    }

    const option = question.options.find((item) => item.id === optionId);
    if (!option) {
      errors.push(`第 ${index + 1} 个回答引用了不存在的选项：${optionId}`);
      return;
    }

    Object.entries(option.scores).forEach(([ability, scoreValue]) => {
      if (typeof scores[ability] !== 'number') {
        scores[ability] = 0;
      }
      scores[ability] += scoreValue;
    });
  });

  return { scores, errors };
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/questions', (req, res) => {
  res.json({
    meta: { ...questionnaireMeta, total: questions.length },
    data: questions,
  });
});

app.get('/api/questions/:id', (req, res) => {
  const question = questionMap.get(req.params.id);
  if (!question) {
    res.status(404).json({ message: '未找到对应的问题' });
    return;
  }
  res.json(question);
});

app.post('/api/questions', (req, res) => {
  try {
    const newQuestion = normalizeQuestionPayload(req.body);
    if (questionMap.has(newQuestion.id)) {
      res.status(409).json({ message: '题目 ID 已存在，请使用新的 ID' });
      return;
    }
    questions.push(newQuestion);
    questionMap.set(newQuestion.id, newQuestion);
    bumpQuestionnaireVersion();
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put('/api/questions/:id', (req, res) => {
  const targetId = req.params.id;
  if (!questionMap.has(targetId)) {
    res.status(404).json({ message: '待更新的题目不存在' });
    return;
  }

  try {
    const updatedQuestion = normalizeQuestionPayload({ ...req.body, id: targetId });
    const index = questions.findIndex((item) => item.id === targetId);
    questions.splice(index, 1, updatedQuestion);
    questionMap.set(targetId, updatedQuestion);
    bumpQuestionnaireVersion();
    res.json(updatedQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete('/api/questions/:id', (req, res) => {
  const targetId = req.params.id;
  if (!questionMap.has(targetId)) {
    res.status(404).json({ message: '待删除的题目不存在' });
    return;
  }

  const index = questions.findIndex((item) => item.id === targetId);
  questions.splice(index, 1);
  questionMap.delete(targetId);
  bumpQuestionnaireVersion();
  res.status(204).end();
});

app.get('/api/abilities', (req, res) => {
  res.json(
    Object.entries(abilityCatalog).map(([ability, meta]) => ({
      ability,
      ...meta,
    })),
  );
});

app.post('/api/match', (req, res) => {
  const { answers } = req.body || {};
  if (!Array.isArray(answers) || answers.length === 0) {
    res.status(400).json({ message: '请提供有效的答题数据' });
    return;
  }

  const { scores, errors } = calculateScores(answers);
  if (errors.length > 0) {
    res.status(400).json({ message: '答题数据存在问题', details: errors });
    return;
  }

  const topAbilities = buildTopAbilities(scores);
  const personality = matchPersonalityProfile(topAbilities);
  const recommendedCareers = aggregateCareerSuggestions(topAbilities);

  res.json({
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
});

app.use((req, res) => {
  res.status(404).json({ message: '未找到请求的资源' });
});

app.use((error, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error('Unexpected error:', error);
  res.status(500).json({ message: '服务器内部错误' });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`MyGift API server is running at http://localhost:${port}`);
});
