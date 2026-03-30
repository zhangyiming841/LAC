export type AppTab = 'home' | 'diagnosis' | 'students' | 'dashboard' | 'my';

export type MasteryLevel =
  | 'no_response'
  | 'misconception'
  | 'surface'
  | 'functional'
  | 'generative';

export type UrgencyLevel = 'high' | 'medium' | 'low';
export type EmotionSignal = 'confident' | 'confused' | 'anxious' | 'frustrated' | 'neutral';

export interface Student {
  id: number;
  name: string;
  className: string;
  note: string;
}

export interface DiagnosisResult {
  studentName: string;
  knowledgePoint: {
    chapter: string;
    concept: string;
  };
  masteryAssessment: {
    level: MasteryLevel;
    description: string;
    evidence: string;
  };
  cognitiveBlock: {
    type: string;
    description: string;
  };
  learningStatus: {
    engagementLevel: 'active' | 'passive' | 'resistant';
    emotionSignal: EmotionSignal;
    interventionUrgency: UrgencyLevel;
  };
  guidedQuestions: string[];
  teacherRecommendation: string;
  confidence: number;
}

export interface DiagnosisRecord {
  id: string;
  studentId: number | null;
  studentName: string;
  createdAt: string;
  result: DiagnosisResult;
}

export interface AppData {
  students: Student[];
  records: DiagnosisRecord[];
}
