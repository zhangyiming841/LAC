import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';
import type { DiagnosisRecord, Student } from '../types';

export function MyScreen(props: {
  students: Student[];
  records: DiagnosisRecord[];
  onResetDemoData: () => Promise<void>;
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>我的</Text>
      <Text style={styles.subtitle}>这里先放第一版最实际的内容：状态说明、演示数据和后续扩展入口。</Text>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>当前版本</Text>
        <Text style={styles.body}>教师版 MVP · Expo React Native · 本地 mock 诊断流程</Text>
        <Text style={styles.body}>学生数 {props.students.length} · 诊断记录 {props.records.length}</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>后续预留</Text>
        <Text style={styles.body}>真实 AI 接口配置</Text>
        <Text style={styles.body}>教师个性化提示词</Text>
        <Text style={styles.body}>缓存清理与导出记录</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>演示数据</Text>
        <Text style={styles.body}>如果你想回到干净的演示状态，可以一键重置本地数据。</Text>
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
    marginBottom: 10,
  },
  body: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 6,
  },
  resetButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: palette.accentWarm,
  },
  resetText: {
    color: '#261200',
    fontSize: 13,
    fontWeight: '800',
  },
});
