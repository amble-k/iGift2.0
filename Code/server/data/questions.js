const questions = [
  {
    id: 'team-role',
    question: '在团队项目中，你更倾向于：',
    options: [
      {
        id: 'A',
        text: '担任领导角色，统筹资源并明确分工',
        scores: { leadership: 3, planning: 2 },
      },
      {
        id: 'B',
        text: '充当创意引擎，点燃讨论并活跃气氛',
        scores: { creativity: 3, communication: 2 },
      },
      {
        id: 'C',
        text: '踏实执行既定任务，保障交付质量',
        scores: { execution: 3, reliability: 2 },
      },
    ],
  },
  {
    id: 'deadline-response',
    question: '面对紧迫的截止日期，你通常会：',
    options: [
      {
        id: 'A',
        text: '迅速评估关键路径并重新分配资源',
        scores: { organization: 3, decisiveness: 2 },
      },
      {
        id: 'B',
        text: '沉着执行优先事项，避免出错',
        scores: { focus: 3, stability: 2 },
      },
      {
        id: 'C',
        text: '寻找替代方案或创新提效手段',
        scores: { innovation: 3, problem_solving: 2 },
      },
    ],
  },
  {
    id: 'conflict-handling',
    question: '在处理团队内部冲突时，你更可能：',
    options: [
      {
        id: 'A',
        text: '搭建沟通桥梁，让各方表达关切并达成共识',
        scores: { empathy: 2, collaboration: 3 },
      },
      {
        id: 'B',
        text: '回归目标与数据，澄清事实后推动决策',
        scores: { analytical: 3, decisiveness: 2 },
      },
      {
        id: 'C',
        text: '主动承担额外任务，减轻冲突双方压力',
        scores: { reliability: 3, persistence: 2 },
      },
    ],
  },
  {
    id: 'learning-approach',
    question: '面对全新知识领域，你会如何着手？',
    options: [
      {
        id: 'A',
        text: '制定学习计划并拆解阶段目标',
        scores: { planning: 3, learning: 2 },
      },
      {
        id: 'B',
        text: '先寻找实践场景，通过做中学',
        scores: { execution: 2, adaptability: 3 },
      },
      {
        id: 'C',
        text: '和专家交流，总结提炼关键思路',
        scores: { communication: 3, analytical: 2 },
      },
    ],
  },
  {
    id: 'innovation-scenario',
    question: '需要推出一项突破性的解决方案时，你会：',
    options: [
      {
        id: 'A',
        text: '组织头脑风暴，集合多方灵感再筛选',
        scores: { creativity: 3, collaboration: 2 },
      },
      {
        id: 'B',
        text: '调研用户需求与市场信息，确保可行性',
        scores: { analytical: 3, learning: 2 },
      },
      {
        id: 'C',
        text: '先构建原型快速试错并迭代',
        scores: { innovation: 3, execution: 2 },
      },
    ],
  },
  {
    id: 'pressure-response',
    question: '当项目遇到重大风险或突发状况时，你通常会：',
    options: [
      {
        id: 'A',
        text: '主动站出来协调各方，建立应急机制',
        scores: { leadership: 3, collaboration: 2 },
      },
      {
        id: 'B',
        text: '快速分析影响范围，制定可执行的补救计划',
        scores: { problem_solving: 3, planning: 2 },
      },
      {
        id: 'C',
        text: '稳住军心，安抚团队情绪并持续跟进进展',
        scores: { empathy: 3, persistence: 2 },
      },
    ],
  },
  {
    id: 'detail-attitude',
    question: '对于细节与规范，你的态度更接近哪一种？',
    options: [
      {
        id: 'A',
        text: '严格遵循流程，保证每一步都有据可查',
        scores: { reliability: 3, stability: 2 },
      },
      {
        id: 'B',
        text: '关注关键节点，允许必要的灵活调整',
        scores: { adaptability: 3, planning: 2 },
      },
      {
        id: 'C',
        text: '更看重创新带来的突破，即使需要打破部分规则',
        scores: { innovation: 3, creativity: 2 },
      },
    ],
  },
  {
    id: 'motivation-driver',
    question: '促使你保持高绩效的关键驱动力是：',
    options: [
      {
        id: 'A',
        text: '带领团队达成挑战目标的成就感',
        scores: { leadership: 3, execution: 2 },
      },
      {
        id: 'B',
        text: '解决复杂问题后获得的成长体验',
        scores: { problem_solving: 3, learning: 2 },
      },
      {
        id: 'C',
        text: '帮助他人或客户成功的满足感',
        scores: { empathy: 3, communication: 2 },
      },
    ],
  },
  {
    id: 'information-processing',
    question: '当需要处理大量信息时，你通常：',
    options: [
      {
        id: 'A',
        text: '迅速归纳要点，建立结构化笔记或图表',
        scores: { analytical: 3, organization: 2 },
      },
      {
        id: 'B',
        text: '优先找出对结果影响最大的部分，先行突破',
        scores: { decisiveness: 3, focus: 2 },
      },
      {
        id: 'C',
        text: '邀请伙伴讨论，从不同视角补充信息',
        scores: { collaboration: 3, communication: 2 },
      },
    ],
  },
  {
    id: 'habit-formation',
    question: '在培养新习惯或流程时，你会：',
    options: [
      {
        id: 'A',
        text: '拆解任务与里程碑，按计划逐步推进',
        scores: { planning: 3, persistence: 2 },
      },
      {
        id: 'B',
        text: '绑定日常任务并持续复盘优化',
        scores: { execution: 3, reliability: 2 },
      },
      {
        id: 'C',
        text: '和伙伴结伴互相提醒，共同打造氛围',
        scores: { collaboration: 2, empathy: 3 },
      },
    ],
  },
  {
    id: 'career-vision',
    question: '你对理想职业路径的期待更偏向：',
    options: [
      {
        id: 'A',
        text: '成为能够掌控全局的战略型管理者',
        scores: { leadership: 3, decisiveness: 2 },
      },
      {
        id: 'B',
        text: '在专业领域持续深耕并成为业内标杆',
        scores: { learning: 3, focus: 2 },
      },
      {
        id: 'C',
        text: '不断探索新赛道，保持多元成长',
        scores: { adaptability: 3, innovation: 2 },
      },
    ],
  },
  {
    id: 'feedback-style',
    question: '当你给予反馈或建议时，更常见的方式是：',
    options: [
      {
        id: 'A',
        text: '以数据和事实为依据，指出具体差距与改进点',
        scores: { analytical: 3, communication: 2 },
      },
      {
        id: 'B',
        text: '先肯定成果，再与对方共创下一步方案',
        scores: { empathy: 3, collaboration: 2 },
      },
      {
        id: 'C',
        text: '分享行业前沿洞察，激发新的思考角度',
        scores: { creativity: 3, learning: 2 },
      },
    ],
  },
];

module.exports = {
  questions,
};
