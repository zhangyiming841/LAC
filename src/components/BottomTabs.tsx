import { Pressable, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';
import type { AppTab } from '../types';

const tabs: Array<{ key: AppTab; label: string; icon: string }> = [
  { key: 'home', label: '首页', icon: '◆' },
  { key: 'diagnosis', label: '诊断', icon: '◉' },
  { key: 'students', label: '学生', icon: '◎' },
  { key: 'dashboard', label: '看板', icon: '◌' },
  { key: 'my', label: '我的', icon: '◍' },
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
            <Text style={[styles.icon, active && styles.activeText]}>{tab.icon}</Text>
            <Text style={[styles.label, active && styles.activeText]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#302F3C',
    backgroundColor: palette.panelDark,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 9,
    borderRadius: 16,
  },
  tabActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  icon: {
    color: '#A19CAC',
    fontSize: 15,
  },
  label: {
    color: '#B8B4C1',
    fontSize: 12,
    fontWeight: '700',
  },
  activeText: {
    color: '#FFFFFF',
  },
});