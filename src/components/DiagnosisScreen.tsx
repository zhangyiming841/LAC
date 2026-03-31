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
import { PageHeader, SectionHeading, SurfaceCard } from './ui';

function formatDuration(durationMillis: number) {
  const totalSeconds = Math.max(0, Math.round(durationMillis / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function SegmentButton(props: { active: boolean; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={props.onPress} style={[styles.segmentButton, props.active && styles.segmentButtonActive]}>
      <Text style={[styles.segmentButtonText, props.active && styles.segmentButtonTextActive]}>{props.label}</Text>
    </Pressable>
  );
}

function FieldLabel(props: { children: string }) {
  return <Text style={styles.fieldLabel}>{props.children}</Text>;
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
      setLastRecordingSummary(`已录制 ${formatDuration(recorderState.durationMillis)} 的语音片段。当前版本仍以下方文本内容为准。`);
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
      <PageHeader
        eyebrow='课堂诊断'
        title='把一次诊断拆成输入和结果两步，读起来更轻。'
        description='先录入学生表达，再看系统给出的判断、追问建议和教学动作，避免信息都挤在一页。'
        meta='两段式流程'
      >
        <View style={styles.segmentRow}>
          <SegmentButton active={stage === 'input'} label='01 输入诊断' onPress={() => setStage('input')} />
          <SegmentButton active={stage === 'result'} label='02 查看结果' onPress={() => setStage('result')} />
        </View>
      </PageHeader>

      {stage === 'input' ? (
        <>
          <SurfaceCard>
            <SectionHeading title='准备本次诊断' meta='先选学生，再补问题' />
            <FieldLabel>选择学生</FieldLabel>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
              <Pressable
                onPress={() => {
                  setSelectedStudentId(null);
                  setStudentName('');
                }}
                style={[styles.chip, selectedStudentId === null && styles.chipActive]}
              >
                <Text style={[styles.chipText, selectedStudentId === null && styles.chipTextActive]}>匿名诊断</Text>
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
                  <Text style={[styles.chipText, selectedStudentId === student.id && styles.chipTextActive]}>{student.name}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <FieldLabel>学生名称</FieldLabel>
            <TextInput
              value={studentName}
              onChangeText={setStudentName}
              placeholder='可留空，默认匿名学生'
              placeholderTextColor={palette.textSubtle}
              style={styles.input}
            />

            <FieldLabel>教师提问</FieldLabel>
            <TextInput
              value={teacherQuestion}
              onChangeText={setTeacherQuestion}
              placeholder='输入老师在课堂上的提问'
              placeholderTextColor={palette.textSubtle}
              style={styles.input}
            />
          </SurfaceCard>

          <SurfaceCard variant='soft'>
            <SectionHeading title='表达采集' meta={recorderState.isRecording ? `录音中 ${formatDuration(recorderState.durationMillis)}` : '支持先说再补'} />
            <View style={styles.recorderPanel}>
              <Pressable
                onPress={recorderState.isRecording ? handleStopRecording : handleStartRecording}
                style={[styles.recordButton, recorderState.isRecording ? styles.recordButtonActive : styles.recordButtonIdle]}
              >
                <Text style={styles.recordButtonText}>{recorderState.isRecording ? '停止录音' : '开始录音'}</Text>
              </Pressable>
              <Text style={styles.recorderBody}>
                {recordingReady || recorderState.isRecording
                  ? '录音中可以直接说学生原话或课堂片段。'
                  : lastRecordingSummary || '如果你习惯先口述，再在下方整理文字，这里可以先保留语音片段。'}
              </Text>
              {recordingError ? <Text style={styles.errorText}>{recordingError}</Text> : null}
            </View>

            <FieldLabel>学生回答 / 对话片段</FieldLabel>
            <TextInput
              value={studentDialogue}
              onChangeText={setStudentDialogue}
              multiline
              placeholder='输入或粘贴学生原话；如果刚录了音，也可以在这里整理重点'
              placeholderTextColor={palette.textSubtle}
              style={[styles.input, styles.textarea]}
            />

            <Pressable onPress={handleSubmitDiagnosis} style={[styles.submitButton, props.isDiagnosing && styles.submitButtonDisabled]} disabled={props.isDiagnosing}>
              <Text style={styles.submitButtonText}>{props.isDiagnosing ? '诊断进行中...' : '提交并查看结果'}</Text>
            </Pressable>
          </SurfaceCard>

          {props.isDiagnosing || props.analysisSteps.length ? (
            <SurfaceCard variant='tint'>
              <SectionHeading title='诊断进度' meta={props.isDiagnosing ? '处理中' : '已完成'} />
              <View style={styles.progressList}>
                {props.analysisSteps.map((step, index) => (
                  <View key={`${step}-${index}`} style={styles.progressItem}>
                    <View style={styles.progressDot} />
                    <Text style={styles.progressText}>{step}</Text>
                  </View>
                ))}
              </View>
            </SurfaceCard>
          ) : null}

          <SurfaceCard>
            <SectionHeading title='最近记录' meta='最近 3 条' />
            <View style={styles.historyList}>
              {latestRecords.map((record) => (
                <Pressable key={record.id} onPress={() => props.onOpenRecord(record)} style={styles.historyItem}>
                  <View style={styles.historyCopy}>
                    <Text style={styles.historyName}>{record.studentName}</Text>
                    <Text style={styles.historyMeta}>
                      {record.result.knowledgePoint.concept} · {new Date(record.createdAt).toLocaleDateString('zh-CN')}
                    </Text>
                  </View>
                  <Text style={[styles.historyLevel, { color: masteryMeta[record.result.masteryAssessment.level].color }]}>
                    {masteryMeta[record.result.masteryAssessment.level].label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </SurfaceCard>
        </>
      ) : !result ? (
        <SurfaceCard>
          <SectionHeading title='诊断结果' meta='暂无结果' />
          <Text style={styles.placeholder}>还没有诊断结果，先回到输入阶段提交一条课堂表达。</Text>
        </SurfaceCard>
      ) : (
        <>
          <SurfaceCard variant='tint'>
            <Text style={styles.resultEyebrow}>诊断结果</Text>
            <Text style={styles.resultTitle}>{result.studentName}</Text>
            <Text style={styles.resultMeta}>
              {result.knowledgePoint.chapter} · {result.knowledgePoint.concept}
            </Text>
            <View style={styles.badgesRow}>
              <View style={styles.badge}>
                <Text style={[styles.badgeText, { color: mastery?.color ?? palette.text }]}>{mastery?.label}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={[styles.badgeText, { color: urgency?.color ?? palette.text }]}>{urgency?.label}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{emotion?.label}</Text>
              </View>
            </View>
            <Text style={styles.confidence}>置信度 {Math.round(result.confidence * 100)}%</Text>
          </SurfaceCard>

          <SurfaceCard>
            <SectionHeading title='诊断摘要' meta='一句话结论 + 证据' />
            <Text style={styles.blockLabel}>掌握判断</Text>
            <Text style={styles.blockBody}>{result.masteryAssessment.description}</Text>
            <Text style={styles.supportText}>{result.masteryAssessment.evidence}</Text>
            <View style={styles.divider} />
            <Text style={styles.blockLabel}>认知卡点</Text>
            <Text style={styles.blockBody}>
              {result.cognitiveBlock.type} · {result.cognitiveBlock.description}
            </Text>
          </SurfaceCard>

          <SurfaceCard variant='soft'>
            <SectionHeading title='追问建议' meta={`${result.guidedQuestions.length} 条`} />
            <View style={styles.questionList}>
              {result.guidedQuestions.map((question, index) => (
                <View key={question} style={styles.questionCard}>
                  <View style={styles.questionIndexWrap}>
                    <Text style={styles.questionIndex}>{index + 1}</Text>
                  </View>
                  <Text style={styles.questionText}>{question}</Text>
                </View>
              ))}
            </View>
          </SurfaceCard>

          <SurfaceCard variant='dark'>
            <SectionHeading title='教学动作' meta='立即可执行' />
            <Text style={styles.recommendationText}>{result.teacherRecommendation}</Text>
            {props.selectedStudent?.id ? (
              <Pressable onPress={() => props.onOpenStudent(props.selectedStudent!.id)} style={styles.inlineAction}>
                <Text style={styles.inlineActionText}>查看该学生画像</Text>
              </Pressable>
            ) : null}
          </SurfaceCard>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 30,
    gap: 18,
    backgroundColor: palette.background,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 10,
  },
  segmentButton: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.border,
  },
  segmentButtonActive: {
    backgroundColor: palette.accent,
    borderColor: palette.accent,
  },
  segmentButtonText: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  segmentButtonTextActive: {
    color: palette.white,
  },
  fieldLabel: {
    marginTop: 16,
    marginBottom: 8,
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
  },
  chipsRow: {
    gap: 8,
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.border,
  },
  chipActive: {
    backgroundColor: palette.accentSoft,
    borderColor: '#D4DEFF',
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
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
  },
  textarea: {
    minHeight: 132,
    textAlignVertical: 'top',
  },
  recorderPanel: {
    marginTop: 16,
    borderRadius: 20,
    padding: 16,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  recordButton: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  recordButtonIdle: {
    backgroundColor: palette.accent,
  },
  recordButtonActive: {
    backgroundColor: palette.danger,
  },
  recordButtonText: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
  recorderBody: {
    marginTop: 12,
    color: palette.text,
    fontSize: 13,
    lineHeight: 20,
  },
  errorText: {
    marginTop: 8,
    color: palette.danger,
    fontSize: 12,
    lineHeight: 18,
  },
  submitButton: {
    marginTop: 18,
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  submitButtonDisabled: {
    opacity: 0.65,
  },
  submitButtonText: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
  progressList: {
    gap: 12,
    marginTop: 16,
  },
  progressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: palette.accent,
  },
  progressText: {
    flex: 1,
    color: palette.text,
    fontSize: 13,
    lineHeight: 19,
  },
  historyList: {
    gap: 10,
    marginTop: 16,
  },
  historyItem: {
    borderRadius: 18,
    padding: 15,
    backgroundColor: palette.panelSoft,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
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
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  historyLevel: {
    fontSize: 12,
    fontWeight: '700',
  },
  placeholder: {
    marginTop: 16,
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  resultEyebrow: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  resultTitle: {
    marginTop: 8,
    color: palette.text,
    fontSize: 26,
    fontWeight: '800',
  },
  resultMeta: {
    marginTop: 6,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    backgroundColor: palette.backgroundSoft,
  },
  badgeText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  confidence: {
    marginTop: 12,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  blockLabel: {
    marginTop: 16,
    color: palette.textSubtle,
    fontSize: 12,
    fontWeight: '700',
  },
  blockBody: {
    marginTop: 6,
    color: palette.text,
    fontSize: 15,
    lineHeight: 22,
  },
  supportText: {
    marginTop: 8,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
  },
  divider: {
    marginTop: 16,
    height: 1,
    backgroundColor: palette.borderSoft,
  },
  questionList: {
    gap: 12,
    marginTop: 16,
  },
  questionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 18,
    padding: 15,
    backgroundColor: palette.backgroundSoft,
  },
  questionIndexWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.accentSoft,
  },
  questionIndex: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  questionText: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  recommendationText: {
    marginTop: 16,
    color: '#D0DAEA',
    fontSize: 14,
    lineHeight: 22,
  },
  inlineAction: {
    alignSelf: 'flex-start',
    marginTop: 18,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  inlineActionText: {
    color: palette.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
