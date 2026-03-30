import type { AppData } from '../types';

export const demoData: AppData = {
  students: [
    { id: 1, name: '林沐阳', className: '九年级(1)班', note: '表达积极，遇到抽象概念时容易跳步。' },
    { id: 2, name: '周可欣', className: '九年级(1)班', note: '计算稳定，但语言解释偏保守。' },
    { id: 3, name: '陈宇航', className: '九年级(2)班', note: '对实验现象敏感，概念迁移稍弱。' },
    { id: 4, name: '许知夏', className: '九年级(2)班', note: '会背结论，遇到变式题容易犹豫。' },
  ],
  records: [
    {
      id: 'seed-1',
      studentId: 1,
      studentName: '林沐阳',
      createdAt: '2026-03-29T10:20:00.000Z',
      result: {
        studentName: '林沐阳',
        knowledgePoint: { chapter: '电学', concept: '串并联电路中的电流判断' },
        masteryAssessment: {
          level: 'functional',
          description: '能说出规则，但遇到变式图时还需要图像支撑。',
          evidence: '学生能判断串联电流相等，但对并联分支汇流描述不够稳定。',
        },
        cognitiveBlock: {
          type: '表征切换',
          description: '从语言描述切换到电路图表示时出现犹豫。',
        },
        learningStatus: {
          engagementLevel: 'active',
          emotionSignal: 'confused',
          interventionUrgency: 'medium',
        },
        guidedQuestions: [
          '如果把电流表放到支路入口，你预计读数会怎么变化？',
          '你能画一个最简单的并联图来解释“总电流等于支路电流之和”吗？',
          '如果拿掉一个支路，主干电流会发生什么变化？',
        ],
        teacherRecommendation: '先让学生用图示复述，再做一题支路变化的口头追问，帮助他把语言判断和图形判断对齐。',
        confidence: 0.86,
      },
    },
    {
      id: 'seed-2',
      studentId: 2,
      studentName: '周可欣',
      createdAt: '2026-03-28T14:10:00.000Z',
      result: {
        studentName: '周可欣',
        knowledgePoint: { chapter: '力学', concept: '受力分析中的平衡条件' },
        masteryAssessment: {
          level: 'surface',
          description: '知道“平衡力大小相等方向相反”，但不会结合情境完整说明。',
          evidence: '学生能背出定义，但在“静止木块受几个力”问题上遗漏支持力。',
        },
        cognitiveBlock: {
          type: '概念遗漏',
          description: '对隐含受力的提取不稳定，尤其容易漏掉接触力。',
        },
        learningStatus: {
          engagementLevel: 'passive',
          emotionSignal: 'anxious',
          interventionUrgency: 'high',
        },
        guidedQuestions: [
          '木块和桌面接触时，桌面对木块有没有作用？',
          '如果只保留重力，木块还能静止吗？',
          '你能按“先找施力物体，再找受力物体”的顺序重说一遍吗？',
        ],
        teacherRecommendation: '先引导学生按“接触-弹力-方向”的固定顺序做受力检查，再安排一题口头复盘。',
        confidence: 0.79,
      },
    },
    {
      id: 'seed-3',
      studentId: 3,
      studentName: '陈宇航',
      createdAt: '2026-03-27T09:05:00.000Z',
      result: {
        studentName: '陈宇航',
        knowledgePoint: { chapter: '热学', concept: '比热容与吸热关系' },
        masteryAssessment: {
          level: 'generative',
          description: '不仅能解释公式，还能举生活例子进行迁移。',
          evidence: '学生主动联系海陆温差，能解释比热容大的物质升温慢。',
        },
        cognitiveBlock: {
          type: '暂无明显阻塞',
          description: '当前更适合给开放型变式题，继续拉高上限。',
        },
        learningStatus: {
          engagementLevel: 'active',
          emotionSignal: 'confident',
          interventionUrgency: 'low',
        },
        guidedQuestions: [
          '如果质量不同，你会怎么修正这个判断？',
          '把“吸热多但升温慢”换成图像语言，你会怎么说？',
          '能不能再举一个生活里“储热能力强”的例子？',
        ],
        teacherRecommendation: '给一题跨章节迁移题，鼓励他把公式解释成现实现象，继续培养生成式表达。',
        confidence: 0.92,
      },
    },
  ],
};
