import { Pressable, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';
import { SurfaceCard } from './ui';

export function AppIntroScreen(props: {
  isLoading: boolean;
  canAutoEnter: boolean;
  onEnter: () => void;
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.topGlow} />
      <View style={styles.bottomGlow} />

      <SurfaceCard style={styles.heroCard}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Physics LAC</Text>
          </View>
          <Text style={styles.badgeSide}>教师端</Text>
        </View>

        <Text style={styles.title}>让课堂诊断回到清楚、安静、能马上用。</Text>
        <Text style={styles.body}>
          记录学生原话，快速得到掌握判断、追问建议和后续动作。页面只保留老师真正会用到的东西，不再堆满装饰和噪音。
        </Text>

        <View style={styles.heroPanel}>
          <View style={styles.heroPanelTop}>
            <View>
              <Text style={styles.heroPanelLabel}>今日工作台</Text>
              <Text style={styles.heroPanelTitle}>先看重点，再点进去处理</Text>
            </View>
            <View style={styles.heroMetric}>
              <Text style={styles.heroMetricValue}>3</Text>
              <Text style={styles.heroMetricLabel}>主要入口</Text>
            </View>
          </View>

          <View style={styles.agendaList}>
            <View style={styles.agendaItem}>
              <View style={[styles.agendaDot, styles.dotBlue]} />
              <View style={styles.agendaCopy}>
                <Text style={styles.agendaTitle}>诊断台</Text>
                <Text style={styles.agendaBody}>录入课堂表达，直接得到结果。</Text>
              </View>
            </View>
            <View style={styles.agendaItem}>
              <View style={[styles.agendaDot, styles.dotGreen]} />
              <View style={styles.agendaCopy}>
                <Text style={styles.agendaTitle}>学生画像</Text>
                <Text style={styles.agendaBody}>回看个人记录，盯住反复卡点。</Text>
              </View>
            </View>
            <View style={styles.agendaItem}>
              <View style={[styles.agendaDot, styles.dotOrange]} />
              <View style={styles.agendaCopy}>
                <Text style={styles.agendaTitle}>班级看板</Text>
                <Text style={styles.agendaBody}>先抓高风险，再看整班趋势。</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.featureRow}>
          <SurfaceCard variant='soft' style={styles.featureCard}>
            <Text style={styles.featureTitle}>一次诊断，两步完成</Text>
            <Text style={styles.featureBody}>输入和结果分开，操作更顺。</Text>
          </SurfaceCard>
          <SurfaceCard variant='tint' style={styles.featureCard}>
            <Text style={styles.featureTitle}>界面更克制</Text>
            <Text style={styles.featureBody}>像一个真正能长期用的教学工具。</Text>
          </SurfaceCard>
        </View>

        <Pressable style={[styles.enterButton, props.isLoading && styles.enterButtonDisabled]} onPress={props.onEnter} disabled={props.isLoading}>
          <Text style={styles.enterButtonText}>{props.isLoading ? '正在准备数据...' : '进入应用'}</Text>
        </Pressable>
      </SurfaceCard>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 20,
    backgroundColor: palette.background,
  },
  topGlow: {
    position: 'absolute',
    top: 72,
    right: -28,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#DCE6FF',
  },
  bottomGlow: {
    position: 'absolute',
    left: -40,
    bottom: 86,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#E6F7F0',
  },
  heroCard: {
    gap: 18,
    padding: 22,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: palette.accentSoft,
  },
  badgeText: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  badgeSide: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    color: palette.text,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '800',
  },
  body: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  heroPanel: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: palette.panelSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    gap: 18,
  },
  heroPanelTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroPanelLabel: {
    color: palette.textSubtle,
    fontSize: 12,
    fontWeight: '700',
  },
  heroPanelTitle: {
    marginTop: 6,
    color: palette.text,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    maxWidth: 210,
  },
  heroMetric: {
    minWidth: 84,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: palette.backgroundSoft,
    alignItems: 'center',
  },
  heroMetricValue: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '800',
  },
  heroMetricLabel: {
    marginTop: 2,
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  agendaList: {
    gap: 14,
  },
  agendaItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  agendaDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
  },
  dotBlue: {
    backgroundColor: palette.accent,
  },
  dotGreen: {
    backgroundColor: palette.success,
  },
  dotOrange: {
    backgroundColor: palette.warning,
  },
  agendaCopy: {
    flex: 1,
  },
  agendaTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  agendaBody: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 12,
  },
  featureCard: {
    flex: 1,
    gap: 8,
    padding: 16,
  },
  featureTitle: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  featureBody: {
    color: palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  enterButton: {
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  enterButtonDisabled: {
    opacity: 0.6,
  },
  enterButtonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '800',
  },
});
