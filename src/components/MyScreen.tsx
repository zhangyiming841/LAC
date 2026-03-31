import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';
import { PageHeader, SurfaceCard } from './ui';

export function MyScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  onResetDemoData: () => Promise<void>;
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <PageHeader
        eyebrow='我的'
        title='把版本状态、演示数据和后续计划放在一个安静的页面里。'
        description='这里只放真正会被老师或演示人员用到的设置，不再堆满解释性文案。'
        meta='当前版本'
      />

      <SurfaceCard>
        <Text style={styles.sectionTitle}>版本状态</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>应用版本</Text>
          <Text style={styles.infoValue}>教师版 MVP</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>学生数量</Text>
          <Text style={styles.infoValue}>{props.students.length} 名</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>诊断记录</Text>
          <Text style={styles.infoValue}>{props.records.length} 条</Text>
        </View>
      </SurfaceCard>

      <SurfaceCard variant='soft'>
        <Text style={styles.sectionTitle}>后续预留</Text>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <View style={[styles.featureDot, { backgroundColor: palette.accent }]} />
            <Text style={styles.featureText}>接入真实诊断服务</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.featureDot, { backgroundColor: palette.success }]} />
            <Text style={styles.featureText}>支持教师个性化提示</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.featureDot, { backgroundColor: palette.warning }]} />
            <Text style={styles.featureText}>增加导出与清理能力</Text>
          </View>
        </View>
      </SurfaceCard>

      <SurfaceCard variant='dark'>
        <Text style={styles.darkSectionTitle}>演示数据</Text>
        <Text style={styles.darkBody}>如果你想回到默认示例状态，可以一键恢复本地学生和诊断记录。</Text>
        <Pressable
          style={styles.resetButton}
          onPress={() =>
            Alert.alert('重置演示数据', '会恢复默认学生和记录，确定继续吗？', [
              { text: '取消', style: 'cancel' },
              { text: '确定', onPress: () => void props.onResetDemoData() },
            ])
          }
        >
          <Text style={styles.resetText}>重置演示数据</Text>
        </Pressable>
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
  sectionTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderSoft,
  },
  infoLabel: {
    color: palette.textMuted,
    fontSize: 14,
  },
  infoValue: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  featureList: {
    marginTop: 16,
    gap: 14,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  featureText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '600',
  },
  darkSectionTitle: {
    color: palette.white,
    fontSize: 18,
    fontWeight: '700',
  },
  darkBody: {
    marginTop: 10,
    color: '#C8D2E2',
    fontSize: 14,
    lineHeight: 21,
  },
  resetButton: {
    marginTop: 18,
    alignSelf: 'flex-start',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  resetText: {
    color: palette.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
