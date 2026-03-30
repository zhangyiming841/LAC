import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { emotionMeta, masteryMeta, palette, urgencyMeta } from '../constants/theme';
import type { DiagnosisRecord, DiagnosisResult, Student } from '../types';

function formatDuration(durationMillis: number) {
  const totalSeconds = Math.max(0, Math.round(durationMillis / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function SectionCard(props: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{props.title}</Text>
      {props.subtitle ? <Text style={styles.cardSubtitle}>{props.subtitle}</Text> : null}
      {props.children}
    </View>
  );
}

function StagePill(props: { active: boolean; label: string }) {
  return (
    <View style={[styles.stagePill, props.active && styles.stagePillActive]}>
      <Text style={[styles.stagePillText, props.active && styles.stagePillTextActive]}>{props.label}</Text>
    </View>
  );
}

export function DiagnosisScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  selectedStudent: Student | null;
  activeResult: DiagnosisResult | null;
  analysisSteps: string[];
  isDiagnosing: boolean;
  onDiagnose: (payload: {
    studentId: number | null;
    studentName: string;
    teacherQuestion: string;
    studentDialogue: string;
  }) => Promise<void>;
  onOpenStudent: (studentId: number) => void;
  onOpenRecord: (record: DiagnosisRecord) => void;
}) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(props.selectedStudent?.id ?? null);
  const [studentName, setStudentName] = useState(props.selectedStudent?.name ?? '');
  const [teacherQuestion, setTeacherQuestion] = useState('请解释并联电路中为什么干路电流等于各支路电流之和。');
  const [studentDialogue, setStudentDialogue] = useState(
    '因为电流走到分叉口会分开，最后再汇合，所以主干上的电流应该就是每条路电流加起来。'
  );
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [recordingReady, setRecordingReady] = useState(false);
  const [lastRecordingSummary, setLastRecordingSummary] = useState('');
  const [stage, setStage] = useState<'input' | 'result'>('input');

  useEffect(() => {
    setSelectedStudentId(props.selectedStudent?.id ?? null);
    setStudentName(props.selectedStudent?.name ?? '');
  }, [props.selectedStudent]);

  useEffect(() => {
    if (props.activeResult) {
      setStage('result');
    }
  }, [props.activeResult]);

  const latestRecords = props.records.slice(0, 3);
  const result = props.activeResult;
  const mastery = result ? masteryMeta[result.masteryAssessment.level] : null;
  const urgency = result ? urgencyMeta[result.learningStatus.interventionUrgency] : null;
  const emotion = result ? emotionMeta[result.learningStatus.emotionSignal] : null;

  const handleStartRecording = async () => {
    try {
      setRecordingError(null);
      const permission = await requestRecordingPermissionsAsync();
      if (!permission.granted) {
        setRecordingError('麦克风权限未开启，录音输入暂时不可用。');
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setRecordingReady(true);
    } catch (error) {
      setRecordingError(error instanceof Error ? error.message : '录音启动失败，请稍后再试。');
    }
  };

  const handleStopRecording = async () => {
    try {
      setRecordingError(null);
      await recorder.stop();
      await setAudioModeAsync({
        allowsRecording: false,
      });
      setRecordingReady(false);
      setLastRecordingSummary(
        `已录制 ${formatDuration(recorderState.durationMillis)} 的语音片段。当前版本会先保留录音，诊断仍以下方文本内容为准。`
      );
    } catch (error) {
      setRecordingError(error instanceof Error ? error.message : '停止录音失败，请重试。');
    }
  };

  const handleSubmitDiagnosis = async () => {
    await props.onDiagnose({
      studentId: selectedStudentId,
      studentName,
      teacherQuestion,
      studentDialogue,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Diagnosis Flow</Text>
        <Text style={styles.title}>快速完成一次课堂诊断</Text>
        <Text style={styles.heroText}>先录入学生表达，再查看诊断结果与追问建议。</Text>

        <View style={styles.stageRow}>
          <StagePill active={stage === 'input'} label="01 输入诊断" />
          <StagePill active={stage === 'result'} label="02 查看结果" />
        </View>
      </View>

      {stage === 'input' ? (
        <>
          <View style={styles.workspaceHeader}><Text style={styles.workspaceEyebrow}>Diagnosis Workspace</Text><Text style={styles.workspaceTitle}>准备本次课堂诊断</Text><Text style={styles.workspaceBody}>选择学生、记录提问，再通过文本或录音补充学生表达。</Text></View><SectionCard title="诊断输入" subtitle="这一页只负责录入信息和发起诊断">
            <View style={styles.moduleHeader}><Text style={styles.moduleTitle}>学生对象</Text><Text style={styles.moduleHint}>支持实名或匿名诊断</Text></View><Text style={styles.label}>选择学生</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
              <Pressable
                onPress={() => {
                  setSelectedStudentId(null);
                  setStudentName('');
                }}
                style={[styles.chip, selectedStudentId === null && styles.chipActive]}
              >
                <Text style={styles.chipText}>匿名诊断</Text>
              </Pressable>
              {props.students.map((student) => (
                <Pressable
                  key={student.id}
                  onPress={() => {
                    setSelectedStudentId(student.id);
                    setStudentName(student.name);
                  }}
                  style={[styles.chip, selectedStudentId === student.id && styles.chipActive]}
                >
                  <Text style={styles.chipText}>{student.name}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Text style={styles.label}>学生名称</Text>
            <TextInput
              value={studentName}
              onChangeText={setStudentName}
              placeholder="可留空，默认匿名学生"
              placeholderTextColor={palette.textMuted}
              style={styles.input}
            />

            <View style={styles.moduleHeader}><Text style={styles.moduleTitle}>课堂问题</Text><Text style={styles.moduleHint}>输入老师当下想确认的关键问题</Text></View><Text style={styles.label}>教师提问</Text>
            <TextInput
              value={teacherQuestion}
              onChangeText={setTeacherQuestion}
              placeholder="输入老师在课堂上的提问"
              placeholderTextColor={palette.textMuted}
              style={styles.input}
            />

            <View style={styles.moduleHeader}><Text style={styles.moduleTitle}>语音采集</Text><Text style={styles.moduleHint}>先录下课堂原话，后续可继续扩展转写</Text></View><View style={styles.recorderHeader}>
              <Text style={styles.label}>录音输入</Text>
              <Text style={styles.recorderHint}>
                {recorderState.isRecording
                  ? `录音中 ${formatDuration(recorderState.durationMillis)}`
                  : '当前版本先采集录音，后续再接自动转写'}
              </Text>
            </View>
            <View style={styles.recorderPanel}>
              <Pressable
                onPress={recorderState.isRecording ? handleStopRecording : handleStartRecording}
                style={[
                  styles.recordButton,
                  recorderState.isRecording ? styles.recordButtonActive : styles.recordButtonIdle,
                ]}
              >
                <Text style={styles.recordButtonText}>
                  {recorderState.isRecording ? '停止录音' : '开始录音'}
                </Text>
              </Pressable>
              <Text style={styles.recorderPanelText}>
                {recordingReady || recorderState.isRecording
                  ? '录音中请直接说学生原话或课堂片段。'
                  : lastRecordingSummary || '如果你更习惯先说再整理，可以先录音，再在下方文本框里补充要点。'}
              </Text>
              {recordingError ? <Text style={styles.recordingError}>{recordingError}</Text> : null}
            </View>

            <View style={styles.moduleHeader}><Text style={styles.moduleTitle}>文本记录</Text><Text style={styles.moduleHint}>建议保留学生原句，方便诊断更准确</Text></View><Text style={styles.label}>学生回答 / 对话片段</Text>
            <TextInput
              value={studentDialogue}
              onChangeText={setStudentDialogue}
              multiline
              placeholder="输入或粘贴学生原话；如果刚刚录了音，也可以在这里补充关键内容"
              placeholderTextColor={palette.textMuted}
              style={[styles.input, styles.textarea]}
            />

            <Pressable
              onPress={handleSubmitDiagnosis}
              style={[styles.primaryButton, styles.primaryButtonWide, props.isDiagnosing && styles.buttonDisabled]}
              disabled={props.isDiagnosing}
            >
              <Text style={styles.primaryButtonText}>
                {props.isDiagnosing ? '诊断进行中...' : '提交并查看结果'}
              </Text>
            </Pressable>
          </SectionCard>

          <SectionCard title="最近记录" subtitle="这里保留快速回看入口，不再把结果堆在同一页">
            {latestRecords.map((record) => (
              <Pressable
                key={record.id}
                onPress={() => props.onOpenRecord(record)}
                style={styles.historyItem}
              >
                <View>
                  <Text style={styles.historyName}>{record.studentName}</Text>
                  <Text style={styles.historyMeta}>
                    {record.result.knowledgePoint.concept} · {new Date(record.createdAt).toLocaleDateString('zh-CN')}
                  </Text>
                </View>
                <Text style={styles.historyLevel}>
                  {masteryMeta[record.result.masteryAssessment.level].label}
                </Text>
              </Pressable>
            ))}
          </SectionCard>
        </>
      ) : (
        <>
          {!result ? (
            <SectionCard title="诊断结果" subtitle="还没有结果时，结果页会给出明确返回动作">
              <Text style={styles.placeholder}>还没有诊断结果，先回到输入页提交一条诊断。</Text>
            </SectionCard>
          ) : (
            <>
              <View style={styles.reportHero}>
                <Text style={styles.reportEyebrow}>Diagnosis Report</Text>
                <View style={styles.resultHeader}>
                  <View>
                    <Text style={styles.resultName}>{result.studentName}</Text>
                    <Text style={styles.resultMeta}>
                      {result.knowledgePoint.chapter} · {result.knowledgePoint.concept}
                    </Text>
                  </View>
                  <Text style={styles.confidence}>置信度 {Math.round(result.confidence * 100)}%</Text>
                </View>

                <View style={styles.badgesRow}>
                  <View style={[styles.badge, styles.badgeStrong, { borderColor: mastery?.color ?? palette.border }]}> 
                    <Text style={[styles.badgeText, { color: mastery?.color ?? palette.text }]}>
                      {mastery?.label}
                    </Text>
                  </View>
                  <View style={[styles.badge, styles.badgeStrong, { borderColor: urgency?.color ?? palette.border }]}> 
                    <Text style={[styles.badgeText, { color: urgency?.color ?? palette.text }]}>
                      {urgency?.label}
                    </Text>
                  </View>
                  <View style={[styles.badge, styles.badgeStrong]}>
                    <Text style={styles.badgeText}>{emotion?.label}</Text>
                  </View>
                </View>
              </View>

              <SectionCard title="诊断摘要" subtitle="先给老师一个能快速读完的结论">
                <Text style={styles.resultBlockTitle}>掌握判断</Text>
                <Text style={styles.resultText}>{result.masteryAssessment.description}</Text>
                <Text style={styles.supportText}>{result.masteryAssessment.evidence}</Text>

                <View style={styles.divider} />

                <Text style={styles.resultBlockTitle}>认知卡点</Text>
                <Text style={styles.resultText}>
                  {result.cognitiveBlock.type} · {result.cognitiveBlock.description}
                </Text>
              </SectionCard>

              <SectionCard title="追问建议" subtitle="把下一轮课堂互动直接给到老师">
                {result.guidedQuestions.map((question, index) => (
                  <View key={question} style={styles.questionCard}>
                    <Text style={styles.questionIndex}>{`0${index + 1}`}</Text>
                    <Text style={styles.questionText}>{question}</Text>
                  </View>
                ))}
              </SectionCard>

              <SectionCard title="教学动作" subtitle="把诊断落成下一步可执行建议">
                <Text style={styles.recommendationText}>{result.teacherRecommendation}</Text>

                {props.selectedStudent?.id ? (
                  <Pressable onPress={() => props.onOpenStudent(props.selectedStudent!.id)} style={styles.linkButtonSolid}>
                    <Text style={styles.linkButtonSolidText}>查看该学生画像</Text>
                  </Pressable>
                ) : null}
              </SectionCard>

              <SectionCard title="分析过程" subtitle="需要时再展开看推理过程，不和主结论抢注意力">
                {props.analysisSteps.length === 0 ? (
                  <Text style={styles.placeholder}>如果你是从历史记录进入，这里可能没有实时分析过程。</Text>
                ) : (
                  props.analysisSteps.map((step, index) => (
                    <View key={`${step}-${index}`} style={styles.stepRow}>
                      <View style={styles.stepDot} />
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  ))
                )}
              </SectionCard>
            </>
          )}

          <View style={styles.resultActions}>
            <Pressable style={styles.secondaryWideButton} onPress={() => setStage('input')}>
              <Text style={styles.secondaryWideButtonText}>返回输入页</Text>
            </Pressable>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 14,
  },
  hero: {
    backgroundColor: palette.panelStrong,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: palette.border,
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    color: palette.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  },
  heroText: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
  },
  stageRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  stagePill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  stagePillActive: {
    backgroundColor: 'rgba(139,183,255,0.16)',
    borderColor: palette.accent,
  },
  stagePillText: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  stagePillTextActive: {
    color: palette.accent,
  },
  workspaceHeader: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: '#101A2E',
    borderWidth: 1,
    borderColor: 'rgba(139,183,255,0.14)',
  },
  workspaceEyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  workspaceTitle: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '900',
  },
  workspaceBody: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  moduleHeader: {
    marginTop: 8,
    marginBottom: 2,
  },
  moduleTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
  },
  moduleHint: {
    color: palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },  card: {
    backgroundColor: palette.panel,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
  },
  cardTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 14,
  },
  label: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
    marginBottom: 8,
  },
  chipsRow: {
    marginBottom: 8,
  },
  recorderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  recorderHint: {
    flex: 1,
    textAlign: 'right',
    color: palette.textMuted,
    fontSize: 12,
    lineHeight: 17,
  },
  recorderPanel: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#0B1628',
    padding: 14,
    marginBottom: 2,
  },
  recordButton: {
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
  },
  recordButtonIdle: {
    backgroundColor: palette.accentWarm,
  },
  recordButtonActive: {
    backgroundColor: palette.danger,
  },
  recordButtonText: {
    color: '#08111F',
    fontSize: 14,
    fontWeight: '800',
  },
  recorderPanelText: {
    color: palette.text,
    fontSize: 13,
    lineHeight: 19,
  },
  recordingError: {
    color: palette.danger,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: palette.panelSoft,
    borderWidth: 1,
    borderColor: palette.border,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: 'rgba(139,183,255,0.16)',
    borderColor: palette.accent,
  },
  chipText: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#0B1628',
    color: palette.text,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  textarea: {
    minHeight: 128,
    textAlignVertical: 'top',
  },
  primaryButton: {
    marginTop: 16,
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  primaryButtonWide: {
    shadowColor: '#000000',
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: '#041321',
    fontSize: 15,
    fontWeight: '800',
  },
  placeholder: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  stepDot: {
    width: 9,
    height: 9,
    borderRadius: 99,
    backgroundColor: palette.accentWarm,
  },
  stepText: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    lineHeight: 20,
  },
  reportHero: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: '#111E37',
    borderWidth: 1,
    borderColor: 'rgba(139,183,255,0.18)',
  },
  reportEyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 10,
  },  resultWrap: {
    gap: 10,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  resultName: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '800',
  },
  resultMeta: {
    color: palette.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  confidence: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  badge: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeStrong: {
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  badgeText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  resultBlockTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 6,
  },
  resultText: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginVertical: 6,
  },
  supportText: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  questionCard: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  questionIndex: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
    width: 24,
    marginTop: 2,
  },
  questionText: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  questionItem: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  recommendationText: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 22,
  },
  linkButtonSolid: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: palette.accent,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  linkButtonSolidText: {
    color: '#081221',
    fontSize: 13,
    fontWeight: '900',
  },
  linkButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  linkButtonText: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(147, 169, 198, 0.12)',
  },
  historyName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  historyMeta: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  historyLevel: {
    color: palette.accentWarm,
    fontSize: 12,
    fontWeight: '700',
  },
  resultActions: {
    marginTop: -2,
    marginBottom: 8,
  },
  secondaryWideButton: {
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  secondaryWideButtonText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '800',
  },
});








