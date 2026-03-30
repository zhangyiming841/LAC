import type { DiagnosisRecord, DiagnosisResult, MasteryLevel } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type DiagnosePayload = {
  studentId: number | null;
  studentName: string;
  teacherQuestion: string;
  studentDialogue: string;
};

type Profile = {
  chapter: string;
  concept: string;
  level: MasteryLevel;
  evidence: string;
  blockType: string;
  blockDescription: string;
  emotion: DiagnosisResult['learningStatus']['emotionSignal'];
  urgency: DiagnosisResult['learningStatus']['interventionUrgency'];
  engagement: DiagnosisResult['learningStatus']['engagementLevel'];
  recommendation: string;
  questions: string[];
};

function profileFromText(text: string): Profile {
  const normalized = text.toLowerCase();

  if (normalized.includes('电') || normalized.includes('串联') || normalized.includes('并联')) {
    return {
      chapter: '电学',
      concept: '串并联电路中的电流与路径关系',
      level: normalized.includes('因为') ? 'functional' : 'surface',
      evidence: '学生能识别基础规则，但在电流路径和支路变化的解释上还不够完整。',
      blockType: '图示迁移',
      blockDescription: '语言判断初步建立，但切换到电路图时容易失去稳定性。',
      emotion: 'confused',
      urgency: 'medium',
      engagement: 'active',
      recommendation: '先让学生画最小电路图，再逐步追问电流在主干和支路中的变化。',
      questions: [
        '如果支路增加一个小灯泡，主干电流为什么会变化？',
        '请你边画图边说出电流从哪里流到哪里。',
        '你能用“汇流”和“分流”重新解释一次吗？',
      ],
    };
  }

  if (normalized.includes('受力') || normalized.includes('平衡') || normalized.includes('静止')) {
    return {
      chapter: '力学',
      concept: '受力分析和平衡条件',
      level: 'surface',
      evidence: '学生能复述平衡条件，但对支持力、摩擦力等隐含受力提取不稳定。',
      blockType: '隐含信息提取',
      blockDescription: '遇到情境题时容易只抓显性力，漏掉接触产生的力。',
      emotion: 'anxious',
      urgency: 'high',
      engagement: 'passive',
      recommendation: '采用固定的“重力-接触力-方向”检查模板，让学生先口头扫描再作答。',
      questions: [
        '木块和桌面接触时，桌面对木块施加了什么力？',
        '如果只保留重力，物体还能静止吗？',
        '请你按施力物体的顺序，把每个力再说一遍。',
      ],
    };
  }

  if (normalized.includes('热') || normalized.includes('比热') || normalized.includes('温度')) {
    return {
      chapter: '热学',
      concept: '比热容与吸热升温关系',
      level: 'generative',
      evidence: '学生能把公式和生活现象联系起来，说明理解已经具备迁移能力。',
      blockType: '暂无明显阻塞',
      blockDescription: '更适合通过开放题继续拉高表达质量和跨情境迁移。',
      emotion: 'confident',
      urgency: 'low',
      engagement: 'active',
      recommendation: '增加跨场景追问，让学生从公式、图像和生活现象三种表征来回切换。',
      questions: [
        '如果质量不同，你会怎么修正你的判断？',
        '能不能把这个结论换成图像语言来解释？',
        '你还能联想到哪个真实场景也符合这个规律？',
      ],
    };
  }

  return {
    chapter: '综合诊断',
    concept: '课堂表达中的概念澄清',
    level: normalized.length > 80 ? 'functional' : 'misconception',
    evidence: '学生表达中有部分有效线索，但逻辑链条还不够完整，需要通过追问进一步确认。',
    blockType: '表达组织',
    blockDescription: '知道部分结论，却没有形成可复述、可迁移的解释结构。',
    emotion: normalized.includes('不会') ? 'frustrated' : 'neutral',
    urgency: normalized.includes('不会') ? 'high' : 'medium',
    engagement: normalized.length > 40 ? 'active' : 'passive',
    recommendation: '先用一句话追问核心因果，再让学生补充证据，逐步把零散答案整理成完整解释。',
    questions: [
      '你现在最确定的那一步结论是什么？',
      '这个结论背后的依据能不能再说具体一点？',
      '如果换一道相似题，你会先从哪里开始判断？',
    ],
  };
}

function levelDescription(level: MasteryLevel) {
  switch (level) {
    case 'no_response':
      return '尚未形成有效表达，需要先帮助学生开口和聚焦。';
    case 'misconception':
      return '存在明显错误概念，建议先矫正核心判断再推进。';
    case 'surface':
      return '能够复述结论，但解释和迁移还不稳定。';
    case 'functional':
      return '能在典型任务中正确运用，但变式下仍需支持。';
    case 'generative':
      return '能迁移、能解释、能举例，已经具备较强的生成式理解。';
  }
}

export async function runMockDiagnosis(
  payload: DiagnosePayload,
  onStep: (step: string) => void
): Promise<DiagnosisResult> {
  const studentName = payload.studentName || '匿名学生';
  const text = `${payload.teacherQuestion}\n${payload.studentDialogue}`;
  const profile = profileFromText(text);

  const steps = [
    `正在读取 ${studentName} 的课堂表达线索`,
    '正在识别相关知识章节和关键概念',
    '正在判断掌握层级与认知卡点',
    '正在生成追问建议和教学动作',
  ];

  for (const step of steps) {
    onStep(step);
    await wait(520);
  }

  return {
    studentName,
    knowledgePoint: {
      chapter: profile.chapter,
      concept: profile.concept,
    },
    masteryAssessment: {
      level: profile.level,
      description: levelDescription(profile.level),
      evidence: profile.evidence,
    },
    cognitiveBlock: {
      type: profile.blockType,
      description: profile.blockDescription,
    },
    learningStatus: {
      engagementLevel: profile.engagement,
      emotionSignal: profile.emotion,
      interventionUrgency: profile.urgency,
    },
    guidedQuestions: profile.questions,
    teacherRecommendation: profile.recommendation,
    confidence: profile.level === 'generative' ? 0.93 : profile.level === 'functional' ? 0.84 : 0.76,
  };
}

export function createDiagnosisRecord(input: {
  result: DiagnosisResult;
  studentId: number | null;
  studentName: string;
}): DiagnosisRecord {
  return {
    id: `record-${Date.now()}`,
    studentId: input.studentId,
    studentName: input.studentName,
    createdAt: new Date().toISOString(),
    result: input.result,
  };
}
