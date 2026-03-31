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
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>学生画像</Text>
        <Text style={styles.title}>按学生回看历史记录和当前状态。</Text>
        <Text style={styles.subtitle}>这里承接诊断页的跳转，方便从个人维度持续跟踪学习卡点。</Text>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder='搜索学生或班级'
        placeholderTextColor={palette.textMuted}
        style={styles.search}
      />

      {!selectedStudent ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>学生列表</Text>
          {filteredStudents.map((student) => {
            const latest = studentRecords(props.records, student.id)[0];
            return (
              <Pressable key={student.id} onPress={() => props.onSelectStudent(student.id)} style={styles.studentRow}>
                <View style={styles.studentLead}>
                  <View style={styles.avatar}><Text style={styles.avatarText}>{student.name.slice(0, 1)}</Text></View>
                  <View style={styles.studentInfo}>
                    <Text style={styles.studentName}>{student.name}</Text>
                    <Text style={styles.meta}>{student.className}</Text>
                  </View>
                </View>
                <Text style={styles.levelText}>{latest ? masteryMeta[latest.result.masteryAssessment.level].label : '暂无诊断'}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <View style={styles.card}>
          <Pressable onPress={() => props.onSelectStudent(null)} style={styles.backButton}>
            <Text style={styles.backText}>返回列表</Text>
          </Pressable>
          <View style={styles.profileHeader}>
            <View style={styles.profileBadge}><Text style={styles.profileBadgeText}>{selectedStudent.name.slice(0, 1)}</Text></View>
            <View style={styles.profileText}>
              <Text style={styles.cardTitle}>{selectedStudent.name}</Text>
              <Text style={styles.meta}>{selectedStudent.className}</Text>
            </View>
          </View>
          <Text style={styles.note}>{selectedStudent.note}</Text>

          <Text style={styles.sectionLabel}>最近诊断</Text>
          {studentRecords(props.records, selectedStudent.id).slice(0, 4).map((record) => (
            <Pressable key={record.id} onPress={() => props.onOpenRecord(record)} style={styles.recordCard}>
              <Text style={styles.recordTitle}>{record.result.knowledgePoint.concept}</Text>
              <Text style={styles.meta}>{masteryMeta[record.result.masteryAssessment.level].label} · {new Date(record.createdAt).toLocaleDateString('zh-CN')}</Text>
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
    padding: 18,
    gap: 16,
    backgroundColor: palette.background,
  },
  hero: {
    borderRadius: 30,
    padding: 20,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  title: {
    color: palette.text,
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '900',
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  search: {
    borderRadius: 20,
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
    borderRadius: 28,
    padding: 18,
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
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderSoft,
  },
  studentLead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: palette.accent,
    fontSize: 16,
    fontWeight: '900',
  },
  studentInfo: {
    flex: 1,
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
    marginBottom: 12,
    backgroundColor: palette.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  backText: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  profileBadge: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileBadgeText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  profileText: {
    flex: 1,
  },
  note: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
  },
  sectionLabel: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 8,
  },
  recordCard: {
    backgroundColor: palette.panelSoft,
    borderRadius: 20,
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
