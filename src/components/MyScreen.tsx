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
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>我的</Text>
        <Text style={styles.title}>查看当前版本状态和数据管理入口。</Text>
        <Text style={styles.subtitle}>这里先放最实际的内容，包括版本说明、后续预留能力和演示数据重置。</Text>
      </View>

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

      <View style={styles.panelDark}>
        <Text style={styles.panelTitleDark}>演示数据</Text>
        <Text style={styles.bodyDark}>如果你想回到干净的演示状态，可以一键重置本地数据。</Text>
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
    letterSpacing: 1.4,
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
  panel: {
    backgroundColor: palette.panel,
    borderRadius: 28,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
  },
  panelDark: {
    backgroundColor: palette.panelDark,
    borderRadius: 28,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2E2C3A',
  },
  panelTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  panelTitleDark: {
    color: '#FFFFFF',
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
  bodyDark: {
    color: '#C9C4D3',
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
    backgroundColor: palette.accent,
  },
  resetText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
