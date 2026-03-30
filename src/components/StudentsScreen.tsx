import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { masteryMeta, palette } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';

function studentRecords(records: DiagnosisRecord[], studentId: number) {
  return records.filter((record) => record.studentId === studentId);
}

export function StudentsScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  selectedStudentId: number | null;
  onSelectStudent: (studentId: number | null) => void;
  onOpenRecord: (record: DiagnosisRecord) => void;
}) {
  const [search, setSearch] = useState('');
  const selectedStudent = props.students.find((student) => student.id === props.selectedStudentId) ?? null;

  const filteredStudents = useMemo(() => {
    const keyword = search.trim();
    if (!keyword) {
      return props.students;
    }

    return props.students.filter(
      (student) => student.name.includes(keyword) || student.className.includes(keyword)
    );
  }, [props.students, search]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>学生画像</Text>
      <Text style={styles.subtitle}>先看列表，再进入个人画像。这里默认承接诊断页跳转的学生。</Text>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="搜索学生或班级"
        placeholderTextColor={palette.textMuted}
        style={styles.search}
      />

      {!selectedStudent ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>学生列表</Text>
          {filteredStudents.map((student) => {
            const latest = studentRecords(props.records, student.id)[0];
            return (
              <Pressable
                key={student.id}
                onPress={() => props.onSelectStudent(student.id)}
                style={styles.studentRow}
              >
                <View>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.meta}>{student.className}</Text>
                </View>
                <Text style={styles.levelText}>
                  {latest ? masteryMeta[latest.result.masteryAssessment.level].label : '暂无诊断'}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <View style={styles.card}>
          <Pressable onPress={() => props.onSelectStudent(null)} style={styles.backButton}>
            <Text style={styles.backText}>返回列表</Text>
          </Pressable>
          <Text style={styles.cardTitle}>{selectedStudent.name}</Text>
          <Text style={styles.meta}>{selectedStudent.className}</Text>
          <Text style={styles.note}>{selectedStudent.note}</Text>

          <Text style={styles.sectionLabel}>最近诊断</Text>
          {studentRecords(props.records, selectedStudent.id).slice(0, 4).map((record) => (
            <Pressable key={record.id} onPress={() => props.onOpenRecord(record)} style={styles.recordCard}>
              <Text style={styles.recordTitle}>{record.result.knowledgePoint.concept}</Text>
              <Text style={styles.meta}>
                {masteryMeta[record.result.masteryAssessment.level].label} ·{' '}
                {new Date(record.createdAt).toLocaleDateString('zh-CN')}
              </Text>
              <Text style={styles.recordBody}>{record.result.teacherRecommendation}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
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
  search: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.panel,
    color: palette.text,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  card: {
    backgroundColor: palette.panel,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
  },
  cardTitle: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '800',
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(147, 169, 198, 0.12)',
  },
  studentName: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    color: palette.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  levelText: {
    color: palette.accentWarm,
    fontSize: 12,
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  backText: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  note: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  sectionLabel: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 8,
  },
  recordCard: {
    backgroundColor: '#0B1628',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: 10,
  },
  recordTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  recordBody: {
    color: palette.text,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
});
