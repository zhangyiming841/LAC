import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { masteryMeta, palette, urgencyMeta } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';
import { PageHeader, SectionHeading, SurfaceCard } from './ui';

function countByConcept(records: DiagnosisRecord[]) {
  const map = new Map<string, number>();
  records.forEach((record) => {
    const key = record.result.knowledgePoint.concept;
    map.set(key, (map.get(key) ?? 0) + 1);
  });
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
}

export function DashboardScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  onOpenStudent: (studentId: number) => void;
}) {
  const weakConcepts = countByConcept(props.records.filter((record) => record.result.masteryAssessment.level !== 'generative')).slice(0, 4);
  const urgentCount = props.records.filter((record) => record.result.learningStatus.interventionUrgency === 'high').length;
  const watchStudents = props.students
    .map((student) => {
      const latest = props.records.find((record) => record.studentId === student.id);
      return { student, latest };
    })
    .filter((item) => item.latest)
    .sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.latest!.result.learningStatus.interventionUrgency] - order[b.latest!.result.learningStatus.interventionUrgency];
    })
    .slice(0, 4);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <PageHeader
        eyebrow='班级看板'
        title='把班级趋势收成一眼能判断的重点。'
        description='先看高风险学生和反复出现的知识点，再决定今天课堂的优先顺序。'
        meta='班级视角'
      />

      <View style={styles.statsRow}>
        <SurfaceCard style={styles.statCard}>
          <Text style={styles.statValue}>{props.students.length}</Text>
          <Text style={styles.statLabel}>学生总数</Text>
        </SurfaceCard>
        <SurfaceCard variant='soft' style={styles.statCard}>
          <Text style={styles.statValue}>{props.records.length}</Text>
          <Text style={styles.statLabel}>诊断次数</Text>
        </SurfaceCard>
        <SurfaceCard variant='tint' style={styles.statCard}>
          <Text style={[styles.statValue, { color: palette.accent }]}>{urgentCount}</Text>
          <Text style={styles.statLabel}>立即跟进</Text>
        </SurfaceCard>
      </View>

      <SurfaceCard>
        <SectionHeading title='薄弱知识点' meta='按出现频次排序' />
        <View style={styles.conceptList}>
          {weakConcepts.map(([concept, count], index) => (
            <View key={concept} style={styles.conceptCard}>
              <View style={styles.conceptTopRow}>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankBadgeText}>{index + 1}</Text>
                </View>
                <View style={styles.conceptCopy}>
                  <Text style={styles.conceptName}>{concept}</Text>
                  <Text style={styles.conceptMeta}>{count} 次出现在未完全掌握记录里</Text>
                </View>
                <Text style={styles.conceptValue}>{count}</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${Math.min(100, count * 24)}%` }]} />
              </View>
            </View>
          ))}
        </View>
      </SurfaceCard>

      <SurfaceCard variant='dark'>
        <SectionHeading title='重点关注学生' meta={`${watchStudents.length} 人`} />
        <View style={styles.watchList}>
          {watchStudents.map(({ student, latest }) => (
            <Pressable key={student.id} style={styles.watchCard} onPress={() => props.onOpenStudent(student.id)}>
              <View style={styles.watchMain}>
                <View style={styles.watchAvatar}>
                  <Text style={styles.watchAvatarText}>{student.name.slice(0, 1)}</Text>
                </View>
                <View style={styles.watchCopy}>
                  <Text style={styles.watchName}>{student.name}</Text>
                  <Text style={styles.watchMeta}>
                    {student.className} · {masteryMeta[latest!.result.masteryAssessment.level].label}
                  </Text>
                </View>
              </View>
              <Text style={[styles.watchUrgency, { color: urgencyMeta[latest!.result.learningStatus.interventionUrgency].color }]}>
                {urgencyMeta[latest!.result.learningStatus.interventionUrgency].label}
              </Text>
            </Pressable>
          ))}
        </View>
      </SurfaceCard>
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
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'flex-start',
  },
  statValue: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '800',
  },
  statLabel: {
    marginTop: 8,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  conceptList: {
    gap: 12,
    marginTop: 16,
  },
  conceptCard: {
    borderRadius: 20,
    padding: 15,
    backgroundColor: palette.panelSoft,
  },
  conceptTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.backgroundSoft,
  },
  rankBadgeText: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  conceptCopy: {
    flex: 1,
  },
  conceptName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  conceptMeta: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  conceptValue: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '800',
  },
  barTrack: {
    marginTop: 12,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#DEE7F5',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: palette.accent,
  },
  watchList: {
    gap: 12,
    marginTop: 16,
  },
  watchCard: {
    borderRadius: 20,
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.06)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  watchMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  watchAvatar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  watchAvatarText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '800',
  },
  watchCopy: {
    flex: 1,
  },
  watchName: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '700',
  },
  watchMeta: {
    marginTop: 4,
    color: '#C3CEE1',
    fontSize: 12,
  },
  watchUrgency: {
    fontSize: 12,
    fontWeight: '700',
  },
});
