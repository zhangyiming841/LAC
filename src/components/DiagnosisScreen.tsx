import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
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

function SectionCard(props: { title: string; subtitle?: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <View style={[styles.card, props.dark && styles.cardDark]}>
      <Text style={[styles.cardTitle, props.dark && styles.cardTitleDark]}>{props.title}</Text>
      {props.subtitle ? <Text style={[styles.cardSubtitle, props.dark && styles.cardSubtitleDark]}>{props.subtitle}</Text> : null}
      {props.children}
    </View>
  );
}

function StagePill(props: { active: boolean; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={props.onPress} style={[styles.stagePill, props.active && styles.stagePillActive]}>
      <Text style={[styles.stagePillText, props.active && styles.stagePillTextActive]}>{props.label}</Text>
    </Pressable>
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
  const [studentDialogue, setStudentDialogue] = useState('因为电流走到分叉口会分开，最后再汇合，所以主干上的电流应该就是每条路电流加起来。');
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
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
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
      await setAudioModeAsync({ allowsRecording: false });
      setRecordingReady(false);
      setLastRecordingSummary(`已录制 ${formatDuration(recorderState.durationMillis)} 的语音片段。当前版本会先保留录音，诊断仍以下方文本内容为准。`);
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
        <View style={styles.heroOrb} />
        <Text style={styles.eyebrow}>诊断台</Text>
        <Text style={styles.title}>把一次课堂诊断拆成清楚的两步。</Text>
        <Text style={styles.heroText}>先录入学生表达，再查看诊断结果和追问建议，避免输入与结果混在一起造成干扰。</Text>
        <View style={styles.stageRow}>
          <StagePill active={stage === 'input'} label='01 输入诊断' onPress={() => setStage('input')} />
          <StagePill active={stage === 'result'} label='02 查看结果' onPress={() => setStage('result')} />
        </View>
      </View>

      {stage === 'input' ? (
        <>
          <SectionCard title='准备本次诊断' subtitle='先选学生、记录问题，再补充学生原话。'>
            <Text style={styles.label}>选择学生</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
              <Pressable onPress={() => { setSelectedStudentId(null); setStudentName(''); }} style={[styles.chip, selectedStudentId === null && styles.chipActive]}>
                <Text style={[styles.chipText, selectedStudentId === null && styles.chipTextActive]}>匿名诊断</Text>
              </Pressable>
              {props.students.map((student) => (
                <Pressable key={student.id} onPress={() => { setSelectedStudentId(student.id); setStudentName(student.name); }} style={[styles.chip, selectedStudentId === student.id && styles.chipActive]}>
                  <Text style={[styles.chipText, selectedStudentId === student.id && styles.chipTextActive]}>{student.name}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Text style={styles.label}>学生名称</Text>
            <TextInput value={studentName} onChangeText={setStudentName} placeholder='可留空，默认匿名学生' placeholderTextColor={palette.textMuted} style={styles.input} />

            <Text style={styles.label}>教师提问</Text>
            <TextInput value={teacherQuestion} onChangeText={setTeacherQuestion} placeholder='输入老师在课堂上的提问' placeholderTextColor={palette.textMuted} style={styles.input} />
          </SectionCard>

          <SectionCard title='表达采集' subtitle='支持先录音，再用文本补充关键内容。'>
            <View style={styles.recorderHeader}>
              <Text style={styles.label}>录音输入</Text>
              <Text style={styles.recorderHint}>{recorderState.isRecording ? `录音中 ${formatDuration(recorderState.durationMillis)}` : '录音采集将在后续接入自动转写'}</Text>
            </View>
            <View style={styles.recorderPanel}>
              <Pressable onPress={recorderState.isRecording ? handleStopRecording : handleStartRecording} style={[styles.recordButton, recorderState.isRecording ? styles.recordButtonActive : styles.recordButtonIdle]}>
                <Text style={styles.recordButtonText}>{recorderState.isRecording ? '停止录音' : '开始录音'}</Text>
              </Pressable>
              <Text style={styles.recorderPanelText}>{recordingReady || recorderState.isRecording ? '录音中请直接说学生原话或课堂片段。' : lastRecordingSummary || '如果你更习惯先说再整理，可以先录音，再在下方文本框里补充要点。'}</Text>
              {recordingError ? <Text style={styles.recordingError}>{recordingError}</Text> : null}
            </View>

            <Text style={styles.label}>学生回答 / 对话片段</Text>
            <TextInput value={studentDialogue} onChangeText={setStudentDialogue} multiline placeholder='输入或粘贴学生原话；如果刚刚录了音，也可以在这里补充关键内容' placeholderTextColor={palette.textMuted} style={[styles.input, styles.textarea]} />

            <Pressable onPress={handleSubmitDiagnosis} style={[styles.primaryButton, props.isDiagnosing && styles.buttonDisabled]} disabled={props.isDiagnosing}>
              <Text style={styles.primaryButtonText}>{props.isDiagnosing ? '诊断进行中...' : '提交并查看结果'}</Text>
            </Pressable>
          </SectionCard>

          <SectionCard title='最近记录' subtitle='保留轻列表，方便快速回看最近处理过什么。'>
            {latestRecords.map((record) => (
              <Pressable key={record.id} onPress={() => props.onOpenRecord(record)} style={styles.historyItem}>
                <View style={styles.historyCopy}>
                  <Text style={styles.historyName}>{record.studentName}</Text>
                  <Text style={styles.historyMeta}>{record.result.knowledgePoint.concept} · {new Date(record.createdAt).toLocaleDateString('zh-CN')}</Text>
                </View>
                <Text style={styles.historyLevel}>{masteryMeta[record.result.masteryAssessment.level].label}</Text>
              </Pressable>
            ))}
          </SectionCard>
        </>
      ) : !result ? (
        <SectionCard title='诊断结果' subtitle='还没有结果时，保持轻提示即可。'>
          <Text style={styles.placeholder}>还没有诊断结果，先回到输入阶段提交一条诊断。</Text>
        </SectionCard>
      ) : (
        <>
          <View style={styles.reportHero}>
            <Text style={styles.reportEyebrow}>诊断结果</Text>
            <Text style={styles.reportTitle}>{result.studentName}</Text>
            <Text style={styles.reportMeta}>{result.knowledgePoint.chapter} · {result.knowledgePoint.concept}</Text>
            <View style={styles.badgesRow}>
              <View style={styles.statusPill}><Text style={[styles.statusPillText, { color: mastery?.color ?? palette.text }]}>{mastery?.label}</Text></View>
              <View style={styles.statusPill}><Text style={[styles.statusPillText, { color: urgency?.color ?? palette.text }]}>{urgency?.label}</Text></View>
              <View style={styles.statusPill}><Text style={styles.statusPillText}>{emotion?.label}</Text></View>
            </View>
            <Text style={styles.confidence}>置信度 {Math.round(result.confidence * 100)}%</Text>
          </View>

          <SectionCard title='诊断摘要' subtitle='先给老师一句话结论，再补证据和卡点。'>
            <Text style={styles.resultBlockTitle}>掌握判断</Text>
            <Text style={styles.resultText}>{result.masteryAssessment.description}</Text>
            <Text style={styles.supportText}>{result.masteryAssessment.evidence}</Text>
            <View style={styles.divider} />
            <Text style={styles.resultBlockTitle}>认知卡点</Text>
            <Text style={styles.resultText}>{result.cognitiveBlock.type} · {result.cognitiveBlock.description}</Text>
          </SectionCard>

          <SectionCard title='追问建议' subtitle='逐条展开，方便老师直接拿去追问。'>
            {result.guidedQuestions.map((question, index) => (
              <View key={question} style={styles.questionCard}>
                <Text style={styles.questionIndex}>{`0${index + 1}`}</Text>
                <Text style={styles.questionText}>{question}</Text>
              </View>
            ))}
          </SectionCard>

          <SectionCard title='教学动作' subtitle='这一块专门承接最值得立刻执行的建议。' dark>
            <Text style={styles.recommendationText}>{result.teacherRecommendation}</Text>
            {props.selectedStudent?.id ? (
              <Pressable onPress={() => props.onOpenStudent(props.selectedStudent!.id)} style={styles.inlineAction}>
                <Text style={styles.inlineActionText}>查看该学生画像</Text>
              </Pressable>
            ) : null}
          </SectionCard>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 18,
    backgroundColor: palette.background,
  },
  hero: {
    borderRadius: 34,
    padding: 22,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    overflow: 'hidden',
  },
  heroOrb: {
    position: 'absolute',
    top: 18,
    right: 22,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: palette.accent,
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginBottom: 10,
  },
  title: {
    color: palette.text,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '900',
    maxWidth: '82%',
  },
  heroText: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    maxWidth: '90%',
  },
  stageRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
    flexWrap: 'wrap',
  },
  stagePill: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: palette.border,
  },
  stagePillActive: {
    backgroundColor: palette.accentSoft,
    borderColor: '#F1C5A5',
  },
  stagePillText: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '800',
  },
  stagePillTextActive: {
    color: palette.accent,
  },
  card: {
    backgroundColor: palette.panel,
    borderRadius: 30,
    padding: 18,
    borderWidth: 1,
    borderColor: palette.border,
  },
  cardDark: {
    backgroundColor: palette.panelDark,
    borderColor: '#2E2C3A',
  },
  cardTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '800',
  },
  cardTitleDark: {
    color: '#FFFFFF',
  },
  cardSubtitle: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 14,
  },
  cardSubtitleDark: {
    color: '#CBC7D5',
  },
  label: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 8,
  },
  chipsRow: {
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: palette.border,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: palette.accentSoft,
    borderColor: '#F1C5A5',
  },
  chipText: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  chipTextActive: {
    color: palette.accent,
  },
  input: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.backgroundSoft,
    color: palette.text,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  textarea: {
    minHeight: 128,
    textAlignVertical: 'top',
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
    borderRadius: 22,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    backgroundColor: palette.panelSoft,
    padding: 14,
    marginBottom: 2,
  },
  recordButton: {
    borderRadius: 18,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
  },
  recordButtonIdle: {
    backgroundColor: palette.accent,
  },
  recordButtonActive: {
    backgroundColor: palette.danger,
  },
  recordButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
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
  primaryButton: {
    marginTop: 16,
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderSoft,
  },
  historyCopy: {
    flex: 1,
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
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  reportHero: {
    borderRadius: 30,
    padding: 20,
    backgroundColor: palette.panelSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  reportEyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  reportTitle: {
    color: palette.text,
    fontSize: 27,
    fontWeight: '900',
  },
  reportMeta: {
    color: palette.textMuted,
    fontSize: 13,
    marginTop: 6,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 14,
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: palette.border,
  },
  statusPillText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  confidence: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 12,
  },
  resultBlockTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 6,
  },
  resultText: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 22,
  },
  supportText: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: palette.borderSoft,
    marginVertical: 10,
  },
  questionCard: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderSoft,
  },
  questionIndex: {
    width: 24,
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  questionText: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  recommendationText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 22,
  },
  inlineAction: {
    alignSelf: 'flex-start',
    marginTop: 14,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: palette.accent,
  },
  inlineActionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  placeholder: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
});
