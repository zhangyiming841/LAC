import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { masteryMeta, palette, urgencyMeta } from '../constants/theme';
import type { AppTab, DiagnosisRecord, Student } from '../types';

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
  const recentStudents = props.students.slice(0, 3);
  const stableCount = props.records.filter((record) => ['functional', 'generative'].includes(record.result.masteryAssessment.level)).length;
  const stableRatio = props.records.length ? Math.round((stableCount / props.records.length) * 100) : 0;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.heroOrb} />
        <View style={styles.heroTopRow}>
          <Pressable style={styles.heroBadge} onPress={props.onOpenIntro} hitSlop={12}>
            <Text style={styles.heroBadgeText}>教师工作台</Text>
            <Text style={styles.heroBadgeHint}>返回欢迎页</Text>
          </Pressable>
          <Text style={styles.heroTiny}>今日概览</Text>
        </View>
        <Text style={styles.heroEyebrow}>首页总览</Text>
        <Text style={styles.heroTitle}>先看到课堂重点，再进入具体诊断。</Text>
        <Text style={styles.heroBody}>把诊断入口、最近结果和班级趋势集中在首页，打开应用后就能快速判断今天先处理什么。</Text>
        <View style={styles.heroActions}>
          <Pressable style={styles.primaryAction} onPress={() => props.onChangeTab('diagnosis')}>
            <Text style={styles.primaryActionText}>开始诊断</Text>
          </Pressable>
          <Pressable style={styles.secondaryAction} onPress={() => props.onChangeTab('dashboard')}>
            <Text style={styles.secondaryActionText}>查看看板</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.metricRow}>
        <View style={styles.metricFeature}>
          <Text style={styles.metricLabel}>诊断总量</Text>
          <Text style={styles.metricValue}>{props.records.length}</Text>
          <Text style={styles.metricHint}>截至目前累计记录</Text>
        </View>
        <View style={styles.metricColumn}>
          <View style={styles.metricSmallCard}>
            <Text style={styles.metricMiniValue}>{props.students.length}</Text>
            <Text style={styles.metricMiniLabel}>学生人数</Text>
          </View>
          <View style={styles.metricTintCard}>
            <Text style={styles.metricMiniValue}>{stableRatio}%</Text>
            <Text style={styles.metricMiniLabel}>稳定掌握</Text>
          </View>
        </View>
      </View>

      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>功能入口</Text>
          <Text style={styles.panelMeta}>3 个模块</Text>
        </View>
        <Text style={styles.panelHint}>按使用顺序把主要动作放在一起，方便老师快速进入对应页面。</Text>
        <View style={styles.quickGrid}>
          <Pressable style={styles.quickCardSoft} onPress={() => props.onChangeTab('diagnosis')}>
            <Text style={styles.quickKicker}>诊断台</Text>
            <Text style={styles.quickTitle}>课堂诊断</Text>
            <Text style={styles.quickBody}>录入学生原话，得到掌握判断、追问建议和教学动作。</Text>
          </Pressable>
          <Pressable style={styles.quickCardSoft} onPress={() => props.onChangeTab('students')}>
            <Text style={styles.quickKicker}>学生画像</Text>
            <Text style={styles.quickTitle}>查看个人记录</Text>
            <Text style={styles.quickBody}>按学生回看历史记录，追踪谁在反复卡在同类问题上。</Text>
          </Pressable>
          <Pressable style={styles.quickCardDark} onPress={() => props.onChangeTab('dashboard')}>
            <Text style={[styles.quickKicker, styles.quickKickerDark]}>班级看板</Text>
            <Text style={styles.quickTitleDark}>趋势、薄弱点与重点学生</Text>
            <Text style={styles.quickBodyDark}>把整班风险收拢到一屏里，适合上课前快速判断今天先处理什么。</Text>
          </Pressable>
        </View>
      </View>

      {latestRecord ? (
        <View style={styles.panel}>
          <View style={styles.panelHeader}>
            <Text style={styles.panelTitle}>最近一次诊断</Text>
            <Text style={styles.panelMeta}>{formatDateLabel(latestRecord.createdAt)}</Text>
          </View>
          <Text style={styles.panelHint}>这里展示最近一条最值得回看的结果，方便老师快速接着上一次判断继续推进。</Text>
          <View style={styles.latestCard}>
            <View style={styles.latestHeader}>
              <View style={styles.latestCopy}>
                <Text style={styles.latestName}>{latestRecord.studentName}</Text>
                <Text style={styles.latestMeta}>{latestRecord.result.knowledgePoint.chapter} · {latestRecord.result.knowledgePoint.concept}</Text>
              </View>
              <View style={styles.latestScoreCard}>
                <Text style={styles.latestScore}>{Math.round(latestRecord.result.confidence * 100)}%</Text>
                <Text style={styles.latestScoreLabel}>置信度</Text>
              </View>
            </View>
            <View style={styles.badgesRow}>
              <View style={styles.statusPill}><Text style={[styles.statusPillText, { color: masteryMeta[latestRecord.result.masteryAssessment.level].color }]}>{masteryMeta[latestRecord.result.masteryAssessment.level].label}</Text></View>
              <View style={styles.statusPill}><Text style={[styles.statusPillText, { color: urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].color }]}>{urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].label}</Text></View>
            </View>
            <Text style={styles.latestBody}>{latestRecord.result.teacherRecommendation}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.splitSection}>
        <View style={[styles.panel, styles.panelTight]}>
          <View style={styles.panelHeader}>
            <Text style={styles.panelTitle}>重点学生</Text>
            <Text style={styles.panelMeta}>{urgentCount} 人需关注</Text>
          </View>
          {recentStudents.map((student) => (
            <Pressable key={student.id} style={styles.studentCard} onPress={() => props.onOpenStudent(student.id)}>
              <View style={styles.studentThumb}><Text style={styles.studentThumbText}>{student.name.slice(0, 1)}</Text></View>
              <View style={styles.studentCopyBlock}>
                <Text style={styles.studentName}>{student.name}</Text>
                <Text style={styles.studentMeta}>{student.className}</Text>
              </View>
              <Text style={styles.studentAction}>查看</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteEyebrow}>本周提醒</Text>
          <Text style={styles.noteTitle}>先处理高风险学生，再看整班的共性卡点。</Text>
          <Text style={styles.noteBody}>如果时间有限，优先查看高风险学生的最近诊断，再回班级看板确认本周反复出现的知识点。</Text>
        </View>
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
  heroCard: {
    borderRadius: 34,
    padding: 22,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    shadowColor: palette.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
    overflow: 'hidden',
  },
  heroOrb: {
    position: 'absolute',
    top: 16,
    right: 24,
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: palette.accent,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroBadge: {
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: palette.border,
    minWidth: 108,
  },
  heroBadgeText: {
    color: palette.text,
    fontSize: 11,
    fontWeight: '800',
  },
  heroBadgeHint: {
    color: palette.accent,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },
  heroTiny: {
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  heroEyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.7,
    marginBottom: 10,
  },
  heroTitle: {
    color: palette.text,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '900',
    maxWidth: '82%',
  },
  heroBody: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    maxWidth: '90%',
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  primaryAction: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  secondaryAction: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: palette.panel,
    borderWidth: 1,
    borderColor: palette.border,
  },
  secondaryActionText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '800',
  },
  metricRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricFeature: {
    flex: 1.2,
    borderRadius: 28,
    padding: 18,
    backgroundColor: palette.panelStrong,
    borderWidth: 1,
    borderColor: palette.border,
  },
  metricColumn: {
    flex: 0.8,
    gap: 12,
  },
  metricSmallCard: {
    flex: 1,
    borderRadius: 24,
    padding: 16,
    backgroundColor: palette.panel,
    borderWidth: 1,
    borderColor: palette.border,
  },
  metricTintCard: {
    flex: 1,
    borderRadius: 24,
    padding: 16,
    backgroundColor: palette.accentSoft,
    borderWidth: 1,
    borderColor: '#F0C7AB',
  },
  metricLabel: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  metricValue: {
    color: palette.text,
    fontSize: 40,
    fontWeight: '900',
    marginTop: 10,
  },
  metricHint: {
    color: palette.textMuted,
    fontSize: 13,
    marginTop: 6,
  },
  metricMiniValue: {
    color: palette.text,
    fontSize: 24,
    fontWeight: '900',
  },
  metricMiniLabel: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 8,
  },
  panel: {
    borderRadius: 30,
    padding: 18,
    backgroundColor: palette.panel,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  panelTight: {
    paddingBottom: 8,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  panelTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '800',
  },
  panelMeta: {
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  panelHint: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 14,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickCardSoft: {
    width: '48%',
    borderRadius: 24,
    padding: 16,
    backgroundColor: '#FFF6ED',
    borderWidth: 1,
    borderColor: '#E8D8C3',
  },
  quickCardDark: {
    width: '100%',
    borderRadius: 24,
    padding: 16,
    backgroundColor: palette.panelDark,
    borderWidth: 1,
    borderColor: '#2E2C3A',
  },
  quickKicker: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 8,
  },
  quickKickerDark: {
    color: '#B9B4C5',
  },
  quickTitle: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '800',
  },
  quickTitleDark: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  quickBody: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  quickBodyDark: {
    color: '#CBC7D5',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  latestCard: {
    borderRadius: 24,
    padding: 16,
    backgroundColor: palette.panelSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  latestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'flex-start',
  },
  latestCopy: {
    flex: 1,
  },
  latestName: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '800',
  },
  latestMeta: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 5,
  },
  latestScoreCard: {
    alignItems: 'flex-end',
  },
  latestScore: {
    color: palette.accent,
    fontSize: 22,
    fontWeight: '900',
  },
  latestScoreLabel: {
    color: palette.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
    flexWrap: 'wrap',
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
    fontSize: 12,
    fontWeight: '800',
  },
  latestBody: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  splitSection: {
    gap: 18,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderSoft,
  },
  studentThumb: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studentThumbText: {
    color: palette.accent,
    fontSize: 16,
    fontWeight: '900',
  },
  studentCopyBlock: {
    flex: 1,
  },
  studentName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  studentMeta: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  studentAction: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  noteCard: {
    borderRadius: 30,
    padding: 18,
    backgroundColor: palette.panelDark,
    borderWidth: 1,
    borderColor: '#2E2C3A',
  },
  noteEyebrow: {
    color: '#BBB6C5',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 12,
  },
  noteTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '900',
  },
  noteBody: {
    color: '#CCC7D5',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
  },
});
