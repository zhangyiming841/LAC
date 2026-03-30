import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { masteryMeta, palette, urgencyMeta } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';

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
  const weakConcepts = countByConcept(
    props.records.filter((record) => record.result.masteryAssessment.level !== 'generative')
  ).slice(0, 4);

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
    .slice(0, 3);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>班级看板</Text>
      <Text style={styles.subtitle}>先把老师最关心的三个数字和两块重点信息放在第一屏。</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{props.students.length}</Text>
          <Text style={styles.statLabel}>学生总数</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{props.records.length}</Text>
          <Text style={styles.statLabel}>诊断次数</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {
              props.records.filter(
                (record) => record.result.learningStatus.interventionUrgency === 'high'
              ).length
            }
          </Text>
          <Text style={styles.statLabel}>重点关注</Text>
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>薄弱知识点</Text>
        {weakConcepts.map(([concept, count]) => (
          <View key={concept} style={styles.barRow}>
            <View style={styles.barLabelWrap}>
              <Text style={styles.barLabel}>{concept}</Text>
              <Text style={styles.barCount}>{count} 次</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${Math.min(100, count * 24)}%` }]} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>重点关注学生</Text>
        {watchStudents.map(({ student, latest }) => (
          <Pressable key={student.id} style={styles.watchCard} onPress={() => props.onOpenStudent(student.id)}>
            <View>
              <Text style={styles.watchName}>{student.name}</Text>
              <Text style={styles.watchMeta}>
                {student.className} · {masteryMeta[latest!.result.masteryAssessment.level].label}
              </Text>
            </View>
            <Text
              style={[
                styles.watchUrgency,
                { color: urgencyMeta[latest!.result.learningStatus.interventionUrgency].color },
              ]}
            >
              {urgencyMeta[latest!.result.learningStatus.interventionUrgency].label}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 14,
  },
  title: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: palette.panelStrong,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
  },
  statValue: {
    color: palette.text,
    fontSize: 26,
    fontWeight: '800',
  },
  statLabel: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 8,
  },
  panel: {
    backgroundColor: palette.panel,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
  },
  panelTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  barRow: {
    marginBottom: 12,
  },
  barLabelWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    gap: 12,
  },
  barLabel: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    fontWeight: '600',
  },
  barCount: {
    color: palette.textMuted,
    fontSize: 12,
  },
  barTrack: {
    height: 10,
    backgroundColor: '#0A1424',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: palette.accentWarm,
  },
  watchCard: {
    backgroundColor: '#0B1628',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  watchName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  watchMeta: {
    color: palette.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  watchUrgency: {
    fontSize: 12,
    fontWeight: '800',
  },
});
