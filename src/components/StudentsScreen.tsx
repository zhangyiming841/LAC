import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { masteryMeta, palette } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';
import { PageHeader, SectionHeading, SurfaceCard } from './ui';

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

    return props.students.filter((student) => student.name.includes(keyword) || student.className.includes(keyword));
  }, [props.students, search]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <PageHeader
        eyebrow='学生画像'
        title='按学生回看记录，更容易盯住反复出现的问题。'
        description='从课堂诊断跳过来后，可以继续看个人历史、老师备注和最近的跟进建议。'
        meta={`${props.students.length} 名学生`}
      />

      <SurfaceCard variant='soft' style={styles.searchCard}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder='搜索学生或班级'
          placeholderTextColor={palette.textSubtle}
          style={styles.search}
        />
      </SurfaceCard>

      {!selectedStudent ? (
        <SurfaceCard>
          <SectionHeading title='学生列表' meta={`${filteredStudents.length} 人`} />
          <View style={styles.list}>
            {filteredStudents.map((student) => {
              const latest = studentRecords(props.records, student.id)[0];
              return (
                <Pressable key={student.id} onPress={() => props.onSelectStudent(student.id)} style={styles.studentRow}>
                  <View style={styles.studentLead}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{student.name.slice(0, 1)}</Text>
                    </View>
                    <View style={styles.studentInfo}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      <Text style={styles.meta}>{student.className}</Text>
                    </View>
                  </View>
                  <View style={styles.levelWrap}>
                    <Text style={[styles.levelText, latest ? { color: masteryMeta[latest.result.masteryAssessment.level].color } : null]}>
                      {latest ? masteryMeta[latest.result.masteryAssessment.level].label : '暂无诊断'}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </SurfaceCard>
      ) : (
        <SurfaceCard>
          <Pressable onPress={() => props.onSelectStudent(null)} style={styles.backButton}>
            <Text style={styles.backText}>返回列表</Text>
          </Pressable>

          <View style={styles.profileHeader}>
            <View style={styles.profileBadge}>
              <Text style={styles.profileBadgeText}>{selectedStudent.name.slice(0, 1)}</Text>
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileTitle}>{selectedStudent.name}</Text>
              <Text style={styles.meta}>{selectedStudent.className}</Text>
            </View>
          </View>

          <SurfaceCard variant='soft' style={styles.noteCard}>
            <Text style={styles.noteLabel}>教师备注</Text>
            <Text style={styles.noteBody}>{selectedStudent.note}</Text>
          </SurfaceCard>

          <SectionHeading title='最近诊断' meta={`${studentRecords(props.records, selectedStudent.id).length} 条`} />
          <View style={styles.recordList}>
            {studentRecords(props.records, selectedStudent.id).slice(0, 4).map((record) => (
              <Pressable key={record.id} onPress={() => props.onOpenRecord(record)} style={styles.recordCard}>
                <View style={styles.recordTop}>
                  <Text style={styles.recordTitle}>{record.result.knowledgePoint.concept}</Text>
                  <Text style={[styles.recordLevel, { color: masteryMeta[record.result.masteryAssessment.level].color }]}>
                    {masteryMeta[record.result.masteryAssessment.level].label}
                  </Text>
                </View>
                <Text style={styles.meta}>{new Date(record.createdAt).toLocaleDateString('zh-CN')}</Text>
                <Text style={styles.recordBody}>{record.result.teacherRecommendation}</Text>
              </Pressable>
            ))}
          </View>
        </SurfaceCard>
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
  searchCard: {
    padding: 12,
  },
  search: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.backgroundSoft,
    color: palette.text,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
  },
  list: {
    gap: 10,
    marginTop: 16,
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderRadius: 20,
    padding: 15,
    backgroundColor: palette.panelSoft,
  },
  studentLead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.accentSoft,
  },
  avatarText: {
    color: palette.accent,
    fontSize: 17,
    fontWeight: '800',
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  meta: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
  },
  levelWrap: {
    alignItems: 'flex-end',
  },
  levelText: {
    fontSize: 12,
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
    backgroundColor: palette.accentSoft,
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
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.accent,
  },
  profileBadgeText: {
    color: palette.white,
    fontSize: 22,
    fontWeight: '800',
  },
  profileText: {
    flex: 1,
  },
  profileTitle: {
    color: palette.text,
    fontSize: 23,
    fontWeight: '800',
  },
  noteCard: {
    marginTop: 18,
    marginBottom: 18,
  },
  noteLabel: {
    color: palette.textSubtle,
    fontSize: 12,
    fontWeight: '700',
  },
  noteBody: {
    marginTop: 8,
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
  },
  recordList: {
    gap: 12,
    marginTop: 16,
  },
  recordCard: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: palette.panelSoft,
  },
  recordTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'flex-start',
  },
  recordTitle: {
    flex: 1,
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  recordLevel: {
    fontSize: 12,
    fontWeight: '700',
  },
  recordBody: {
    marginTop: 10,
    color: palette.text,
    fontSize: 13,
    lineHeight: 20,
  },
});
