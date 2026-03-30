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
}) {
  const latestRecord = props.records[0] ?? null;
  const urgentCount = props.records.filter(
    (record) => record.result.learningStatus.interventionUrgency === 'high'
  ).length;
  const recentStudents = props.students.slice(0, 3);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Physics LAC</Text>
        <Text style={styles.heroTitle}>物理课堂 AI 学情诊断平台</Text>
        <Text style={styles.heroBody}>
          记录课堂表达，快速生成诊断结论、追问建议与教学线索。
        </Text>

        <View style={styles.heroActions}>
          <Pressable style={styles.primaryAction} onPress={() => props.onChangeTab('diagnosis')}>
            <Text style={styles.primaryActionText}>开始诊断</Text>
          </Pressable>
          <Pressable style={styles.secondaryAction} onPress={() => props.onChangeTab('dashboard')}>
            <Text style={styles.secondaryActionText}>查看看板</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCardLarge}>
          <Text style={styles.statLabel}>今日工作概览</Text>
          <Text style={styles.statValue}>{props.records.length}</Text>
          <Text style={styles.statMeta}>累计诊断记录</Text>
        </View>
        <View style={styles.statStack}>
          <View style={styles.statCardSmall}>
            <Text style={styles.statMiniValue}>{props.students.length}</Text>
            <Text style={styles.statMiniLabel}>学生人数</Text>
          </View>
          <View style={styles.statCardSmallAlert}>
            <Text style={styles.statMiniValue}>{urgentCount}</Text>
            <Text style={styles.statMiniLabel}>重点关注</Text>
          </View>
        </View>
      </View>

      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>产品入口</Text>
          <Text style={styles.panelHint}>像正式 App 的首页，不再直接把你扔进某一个功能页</Text>
        </View>
        <View style={styles.quickGrid}>
          <Pressable style={styles.quickCard} onPress={() => props.onChangeTab('diagnosis')}>
            <Text style={styles.quickTitle}>诊断台</Text>
            <Text style={styles.quickBody}>文本 + 录音双输入，适合课堂即时判断。</Text>
          </Pressable>
          <Pressable style={styles.quickCard} onPress={() => props.onChangeTab('students')}>
            <Text style={styles.quickTitle}>学生画像</Text>
            <Text style={styles.quickBody}>按学生回看历史记录，定位持续问题。</Text>
          </Pressable>
          <Pressable style={styles.quickCardWide} onPress={() => props.onChangeTab('dashboard')}>
            <Text style={styles.quickTitle}>班级看板</Text>
            <Text style={styles.quickBody}>把薄弱知识点、重点关注学生和趋势信息放到同一屏。</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>最近一次诊断</Text>
          <Text style={styles.panelHint}>首页直接给你一个品牌感更强的工作预览</Text>
        </View>
        {latestRecord ? (
          <View style={styles.latestCard}>
            <View style={styles.latestHeader}>
              <View>
                <Text style={styles.latestName}>{latestRecord.studentName}</Text>
                <Text style={styles.latestMeta}>
                  {latestRecord.result.knowledgePoint.chapter} · {latestRecord.result.knowledgePoint.concept}
                </Text>
              </View>
              <View style={styles.latestBadge}>
                <Text style={styles.latestBadgeText}>{formatDateLabel(latestRecord.createdAt)}</Text>
              </View>
            </View>

            <View style={styles.badgesRow}>
              <View style={styles.statusPill}>
                <Text style={[styles.statusPillText, { color: masteryMeta[latestRecord.result.masteryAssessment.level].color }]}>
                  {masteryMeta[latestRecord.result.masteryAssessment.level].label}
                </Text>
              </View>
              <View style={styles.statusPill}>
                <Text style={[styles.statusPillText, { color: urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].color }]}>
                  {urgencyMeta[latestRecord.result.learningStatus.interventionUrgency].label}
                </Text>
              </View>
            </View>

            <Text style={styles.latestBody}>{latestRecord.result.teacherRecommendation}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>重点学生</Text>
          <Text style={styles.panelHint}>首页也保留工作入口，不只是展示</Text>
        </View>
        {recentStudents.map((student) => (
          <Pressable key={student.id} style={styles.studentItem} onPress={() => props.onOpenStudent(student.id)}>
            <View>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentMeta}>{student.className}</Text>
            </View>
            <Text style={styles.studentArrow}>查看</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 16,
  },
  heroCard: {
    borderRadius: 30,
    padding: 22,
    backgroundColor: '#0E1930',
    borderWidth: 1,
    borderColor: 'rgba(125, 163, 255, 0.24)',
    shadowColor: '#000000',
    shadowOpacity: 0.24,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  heroEyebrow: {
    color: '#8BB7FF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  heroTitle: {
    color: palette.text,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  heroBody: {
    color: '#AAB8D2',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  primaryAction: {
    flex: 1,
    backgroundColor: '#8BB7FF',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryActionText: {
    color: '#081221',
    fontSize: 14,
    fontWeight: '900',
  },
  secondaryAction: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  secondaryActionText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCardLarge: {
    flex: 1.2,
    borderRadius: 24,
    padding: 18,
    backgroundColor: '#121E36',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  statStack: {
    flex: 0.8,
    gap: 12,
  },
  statCardSmall: {
    flex: 1,
    borderRadius: 22,
    padding: 16,
    backgroundColor: '#101A2E',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statCardSmallAlert: {
    flex: 1,
    borderRadius: 22,
    padding: 16,
    backgroundColor: '#231825',
    borderWidth: 1,
    borderColor: 'rgba(255,125,125,0.14)',
  },
  statLabel: {
    color: '#9CB0D0',
    fontSize: 12,
    fontWeight: '700',
  },
  statValue: {
    color: palette.text,
    fontSize: 40,
    fontWeight: '900',
    marginTop: 14,
  },
  statMeta: {
    color: '#8598B8',
    fontSize: 13,
    marginTop: 8,
  },
  statMiniValue: {
    color: palette.text,
    fontSize: 24,
    fontWeight: '900',
  },
  statMiniLabel: {
    color: '#9CB0D0',
    fontSize: 12,
    marginTop: 8,
  },
  panel: {
    borderRadius: 28,
    padding: 18,
    backgroundColor: '#0F182B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  panelHeader: {
    marginBottom: 14,
  },
  panelTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '800',
  },
  panelHint: {
    color: '#8FA1BF',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickCard: {
    width: '48%',
    borderRadius: 22,
    padding: 16,
    backgroundColor: '#131F37',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  quickCardWide: {
    width: '100%',
    borderRadius: 22,
    padding: 16,
    backgroundColor: '#151A31',
    borderWidth: 1,
    borderColor: 'rgba(139,183,255,0.16)',
  },
  quickTitle: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '800',
  },
  quickBody: {
    color: '#94A5C2',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  latestCard: {
    borderRadius: 24,
    padding: 16,
    backgroundColor: '#121F38',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  latestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  latestName: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '800',
  },
  latestMeta: {
    color: '#8EA1C3',
    fontSize: 12,
    marginTop: 5,
  },
  latestBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  latestBadgeText: {
    color: palette.text,
    fontSize: 11,
    fontWeight: '700',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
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
  studentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  studentName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  studentMeta: {
    color: '#8EA1C3',
    fontSize: 12,
    marginTop: 4,
  },
  studentArrow: {
    color: '#8BB7FF',
    fontSize: 12,
    fontWeight: '800',
  },
});


