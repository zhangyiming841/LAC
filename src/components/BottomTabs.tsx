import { Pressable, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';
import type { AppTab } from '../types';

const tabs: Array<{ key: AppTab; label: string; hint: string }> = [
  { key: 'home', label: '首页', hint: '总览' },
  { key: 'diagnosis', label: '诊断', hint: '录入' },
  { key: 'students', label: '学生', hint: '画像' },
  { key: 'dashboard', label: '看板', hint: '趋势' },
  { key: 'my', label: '我的', hint: '设置' },
];

export function BottomTabs(props: {
  activeTab: AppTab;
  onChange: (tab: AppTab) => void;
}) {
  return (
    <View style={styles.wrap}>
      {tabs.map((tab) => {
        const active = tab.key === props.activeTab;
        return (
          <Pressable key={tab.key} onPress={() => props.onChange(tab.key)} style={[styles.tab, active && styles.tabActive]}>
            <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
            <Text style={[styles.hint, active && styles.hintActive]}>{tab.hint}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: palette.borderSoft,
    backgroundColor: 'rgba(255,255,255,0.96)',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 10,
    borderRadius: 18,
  },
  tabActive: {
    backgroundColor: palette.accentSoft,
  },
  label: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  labelActive: {
    color: palette.accent,
  },
  hint: {
    color: palette.textSubtle,
    fontSize: 10,
    fontWeight: '600',
  },
  hintActive: {
    color: palette.accent,
  },
});
