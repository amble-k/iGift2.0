const personalityProfiles = [
  {
    id: 'strategic-leader',
    name: '战略型领导者',
    description: '擅长统筹全局与资源配置，能够在复杂情境下做出明确判断并带领团队前行。',
    developmentAdvice: [
      '持续强化数据敏感度，用事实增强决策说服力。',
      '培养下一层梯队的领导力，打造稳定的战斗单元。',
    ],
    match: ['leadership', 'planning', 'decisiveness'],
  },
  {
    id: 'innovative-thinker',
    name: '创新型思考者',
    description: '思维灵活、洞察敏锐，善于捕捉新趋势并孵化突破式创意。',
    developmentAdvice: [
      '构建验证机制，让创新更快落地并形成闭环。',
      '与执行团队保持紧密沟通，确保资源匹配。',
    ],
    match: ['creativity', 'innovation', 'adaptability'],
  },
  {
    id: 'collaborative-guardian',
    name: '协作型守护者',
    description: '以同理心和协调力著称，关注团队氛围并帮助每个人发挥价值。',
    developmentAdvice: [
      '加强项目管理能力，让温度与效率兼得。',
      '善用工具与数据跟踪进度，提升团队节奏感。',
    ],
    match: ['empathy', 'collaboration', 'reliability'],
  },
  {
    id: 'execution-specialist',
    name: '执行型实践者',
    description: '行动力强、抗压性高，能够把策略拆解为可操作的步骤并快速推进。',
    developmentAdvice: [
      '多参与前期策略讨论，提升影响力与前瞻性。',
      '在关键节点主动复盘，沉淀可复制的最佳实践。',
    ],
    match: ['execution', 'focus', 'persistence'],
  },
];

const defaultPersonality = {
  id: 'balanced-explorer',
  name: '平衡型探索者',
  description: '拥有多元化潜力，在不同场景中都能找到发挥空间。',
  developmentAdvice: [
    '明确下一阶段重点能力，集中投入时间和资源。',
    '结合外界反馈，持续调优个人优势组合。',
  ],
};

module.exports = {
  personalityProfiles,
  defaultPersonality,
};
