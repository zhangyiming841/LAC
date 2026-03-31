import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { masteryMeta, palette, urgencyMeta } from '../constants/theme';
import type { AppTab, DiagnosisRecord, Student } from '../types';
import { PageHeader, SectionHeading, SurfaceCard } from './ui';

function formatDateLabel(dateString: string) {
  return new Date(dateString).toLocaleDateString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
  });
}

export function HomeScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  onChangeTab: (tab: AppTab) => void;
  onOpenStudent: (studentId: number) => void;
  onOpenIntro: () => void;
}) {
  const latestRecord = props.records[0] ?? null;
  const urgentCount = props.records.filter((record) => record.result.learningStatus.interventionUrgency === 'high').length;
  const stableCount = props.records.filter((record) => ['functional', 'generative'].includes(record.result.masteryAssessment.level)).length;
  const stableRatio = props.records.length ? Math.round((stableCount / props.records.length) * 100) : 0;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <PageHeader
        eyebrow='首页总览'
        title='先看到今天要处理什么，再点进具体页面。'
        description='把诊断入口、重点学生和最近一次结果放在同一屏里，打开应用就能判断先做什么。'
        meta='教师工作台'
      >
        <View style={styles.headerActions}>
          <Pressable style={styles.primaryAction} onPress={() => props.onChangeTab('diagnosis')}>
            <Text style={styles.primaryActionText}>开始诊断</Text>
          </Pressable>
          <Pressable style={styles.secondaryAction} onPress={() => props.onOpenIntro()}>
            <Text style={styles.secondaryActionText}>返回欢迎页</Text>
          </Pressable>
        </View>
      </PageHeader>

      <View style={styles.metricRow}>
        <SurfaceCard style={styles.metricCard}>
          <Text style={styles.metricValue}>{props.records.length}</Text>
          <Text style={styles.metricLabel}>累计诊断</Text>
          <Text style={styles.metricHint}>当前演示数据总量</Text>
        </SurfaceCard>
        <SurfaceCard variant='soft' style={styles.metricCardSmall}>
          <Text style={styles.metricMiniValue}>{props.students.length}</Text>
          <Text style={styles.metricMiniLabel}>学生人数</Text>
        </SurfaceCard>
        <SurfaceCard variant='tint' style={styles.metricCardSmall}>
          <Text style={styles.metricMiniValue}>{stableRatio}%</Text>
          <Text style={styles.metricMiniLabel}>稳定掌握</Text>
        </SurfaceCard>
      </View>

      <SurfaceCard>
        <SectionHeading title='主要入口' meta='3 个模块' />
        <View style={styles.quickList}>
          <Pressable style={styles.quickCard} onPress={() => props.onChangeTab('diagnosis')}>
            <View style={[styles.quickAccent, styles.quickAccentBlue]} />
            <View style={styles.quickCopy}>
              <Text style={styles.quickTitle}>课堂诊断</Text>
              <Text style={styles.quickBody}>录入学生表达，立刻得到掌握判断和追问建议。</Text>
            </View>
            <Text style={styles.quickAction}>进入</Text>
          </Pressable>
          <Pressable style={styles.quickCard} onPress={() => props.onChangeTab('students')}>
            <View style={[styles.quickAccent, styles.quickAccentGreen]} />
            <View style={styles.quickCopy}>
              <Text style={styles.quickTitle}>学生画像</Text>
              <Text style={styles.quickBody}>按学生回看历史记录，持续跟踪个人卡点。</Text>
            </View>
            <Text style={styles.quickAction}>查看</Text>
          </Pressable>
          <Pressable style={styles.quickCard} onPress={() => props.onChangeTab('dashboard')}>
            <View style={[styles.quickAccent, styles.quickAccentOrange]} />
            <View style={styles.quickCopy}>
              <Text style={styles.quickTitle}>班级看板</Text>
              <Text style={styles.quickBody}>把重点学生、风险分布和薄弱点收在一起。</Text>
            </View>
            <Text style={styles.quickAction}>打开</Text>
          </Pressable>
        </View>
      </SurfaceCard>

      {latestRecord ? (
        <SurfaceCard variant='soft'>
          <SectionHeading title='最近一次诊断' meta={formatDateLabel(latestRecord.createdAt)} />
          <View style={styles.latestTopRow}>
            <View style={styles.latestCopy}>
              <Text style={styles.latestName}>{latestRecord.studentName}</Text>
              <Text style={styles.latestMeta}>
                {latestRecord.result.knowledgePoint.chapter} · {latestRecord.result.knowledgePoint.concept}
              </Text>
            </View>
            <View style={styles.scoreCard}>
              <Text style={styles.scoreValue}>{Math.round(latestRecord.result.confidence * 100)}%</Text>
              <Text style={styles.scoreLabel}>置信度</Text>
            </View>
          </View>
          <View style={styles.badgesRow}>
            <View style={styles.badge}>
              <Text style={[styles.badgeText, { color: masteryMeta[latestRecord.result.masteryAssessment.level].color }]}>
                {masteryMeta[latestRecord.result.masteryAssessment.level].label}
              </Text>
            </View>
            <View style={styles.badge}>
              <Text style={[styles.badgeText, { color: urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].color }]}>
                {urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].label}
              </Text>
            </View>
          </View>
          <Text style={styles.latestBody}>{latestRecord.result.teacherRecommendation}</Text>
        </SurfaceCard>
      ) : null}

      <View style={styles.bottomRow}>
        <SurfaceCard style={styles.bottomCard}>
          <SectionHeading title='重点学生' meta={`${urgentCount} 人需关注`} />
          <View style={styles.studentList}>
            {props.students.slice(0, 3).map((student) => (
              <Pressable key={student.id} style={styles.studentCard} onPress={() => props.onOpenStudent(student.id)}>
                <View style={styles.studentAvatar}>
                  <Text style={styles.studentAvatarText}>{student.name.slice(0, 1)}</Text>
                </View>
                <View style={styles.studentCopy}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentMeta}>{student.className}</Text>
                </View>
                <Text style={styles.studentAction}>查看</Text>
              </Pressable>
            ))}
          </View>
        </SurfaceCard>

        <SurfaceCard variant='dark' style={styles.bottomCard}>
          <Text style={styles.noteEyebrow}>本周提醒</Text>
          <Text style={styles.noteTitle}>先处理高风险学生，再看整班共性问题。</Text>
          <Text style={styles.noteBody}>
            如果时间有限，优先进入最近诊断和重点学生页面，再到看板确认哪类知识点反复出现。
          </Text>
          <Pressable style={styles.noteButton} onPress={() => props.onChangeTab('dashboard')}>
            <Text style={styles.noteButtonText}>去看班级趋势</Text>
          </Pressable>
        </SurfaceCard>
      </View>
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
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryAction: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  primaryActionText: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryAction: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.border,
  },
  secondaryActionText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  metricRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    flex: 1.15,
    justifyContent: 'center',
  },
  metricCardSmall: {
    flex: 0.85,
    justifyContent: 'center',
  },
  metricValue: {
    color: palette.text,
    fontSize: 38,
    fontWeight: '800',
  },
  metricLabel: {
    marginTop: 6,
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  metricHint: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 13,
  },
  metricMiniValue: {
    color: palette.text,
    fontSize: 26,
    fontWeight: '800',
  },
  metricMiniLabel: {
    marginTop: 8,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  quickList: {
    gap: 12,
    marginTop: 16,
  },
  quickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 20,
    padding: 16,
    backgroundColor: palette.panelSoft,
  },
  quickAccent: {
    width: 12,
    height: 44,
    borderRadius: 999,
  },
  quickAccentBlue: {
    backgroundColor: palette.accent,
  },
  quickAccentGreen: {
    backgroundColor: palette.success,
  },
  quickAccentOrange: {
    backgroundColor: palette.warning,
  },
  quickCopy: {
    flex: 1,
  },
  quickTitle: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
  quickBody: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  quickAction: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  latestTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    marginTop: 16,
  },
  latestCopy: {
    flex: 1,
  },
  latestName: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '800',
  },
  latestMeta: {
    marginTop: 6,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  scoreCard: {
    minWidth: 88,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: palette.backgroundSoft,
    alignItems: 'center',
  },
  scoreValue: {
    color: palette.text,
    fontSize: 24,
    fontWeight: '800',
  },
  scoreLabel: {
    marginTop: 2,
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 14,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    backgroundColor: palette.backgroundSoft,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  latestBody: {
    marginTop: 14,
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  bottomRow: {
    gap: 18,
  },
  bottomCard: {
    gap: 16,
  },
  studentList: {
    gap: 10,
    marginTop: 2,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    padding: 14,
    backgroundColor: palette.panelSoft,
  },
  studentAvatar: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.accentSoft,
  },
  studentAvatarText: {
    color: palette.accent,
    fontSize: 17,
    fontWeight: '800',
  },
  studentCopy: {
    flex: 1,
  },
  studentName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  studentMeta: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
  },
  studentAction: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  noteEyebrow: {
    color: '#BFD0FF',
    fontSize: 12,
    fontWeight: '700',
  },
  noteTitle: {
    marginTop: 8,
    color: palette.white,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '800',
  },
  noteBody: {
    marginTop: 10,
    color: '#C7D2E3',
    fontSize: 14,
    lineHeight: 21,
  },
  noteButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  noteButtonText: {
    color: palette.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
