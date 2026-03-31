import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';

export function AppIntroScreen(props: {
  isLoading: boolean;
  canAutoEnter: boolean;
  onEnter: () => void;
}) {
  const opacity = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const handleEnter = () => {
    if (props.isLoading) {
      return;
    }

    props.onEnter();
  };

  return (
    <Animated.View style={[styles.screen, { opacity, transform: [{ translateY }] }]}>
      <View style={styles.orbLarge} />
      <View style={styles.orbSmall} />
      <View style={styles.pathOne} />
      <View style={styles.pathTwo} />
      <View style={styles.pathThree} />
      <View style={styles.pathFour} />

      <View style={styles.heroCard}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Physics LAC</Text>
          </View>
          <Text style={styles.badgeSide}>教师版</Text>
        </View>

        <Text style={styles.eyebrow}>进入应用</Text>
        <Text style={styles.title}>课堂学情诊断，从这一屏开始。</Text>
        <Text style={styles.body}>
          先看清这次课堂能帮你做什么，再进入首页。你可以记录学生原话、快速生成诊断结果，并持续跟踪个人与班级趋势。
        </Text>

        <View style={styles.visualWrap}>
          <View style={styles.visualCard}>
            <View style={styles.visualGlow} />
            <View style={styles.visualGlowSoft} />

            <View style={styles.visualTicket}>
              <Text style={styles.visualTicketText}>今日课堂</Text>
            </View>

            <View style={styles.floatCardTop}>
              <Text style={styles.floatCardLabel}>课堂状态</Text>
              <Text style={styles.floatCardValue}>活跃</Text>
            </View>

            <View style={styles.portraitFrame}>
              <View style={styles.portraitBackdrop} />
              <View style={styles.portraitShadow} />
              <View style={styles.catTail} />
              <View style={styles.catTailTip} />
              <View style={styles.catBodyBack} />
              <View style={styles.catBody} />
              <View style={styles.catChest} />
              <View style={styles.catBodyShade} />
              <View style={styles.catHead} />
              <View style={styles.catHeadPatch} />
              <View style={styles.catHeadHighlight} />
              <View style={styles.catEarLeft} />
              <View style={styles.catEarRight} />
              <View style={styles.catInnerEarLeft} />
              <View style={styles.catInnerEarRight} />
              <View style={styles.catPawLeft} />
              <View style={styles.catPawRight} />
              <View style={styles.catEyeLeft} />
              <View style={styles.catEyeRight} />
              <View style={styles.catNose} />
              <View style={styles.catMouthLeft} />
              <View style={styles.catMouthRight} />
              <View style={styles.whiskerLeftTop} />
              <View style={styles.whiskerLeftBottom} />
              <View style={styles.whiskerRightTop} />
              <View style={styles.whiskerRightBottom} />
            </View>

            <View style={styles.photoCard}>
              <View style={styles.photoThumb}>
                <View style={styles.photoGradientTop} />
                <View style={styles.photoHair} />
                <View style={styles.photoFace} />
                <View style={styles.photoBody} />
                <View style={styles.photoShoulder} />
              </View>
              <Text style={styles.photoLabel}>课堂助手</Text>
              <Text style={styles.photoMeta}>陪你快速进入节奏</Text>
            </View>

            <View style={styles.floatCardBottom}>
              <Text style={styles.floatCardLabelLight}>本周记录</Text>
              <Text style={styles.floatCardValueLight}>8 次</Text>
            </View>

            <View style={styles.sideStat}>
              <Text style={styles.sideStatLabel}>趋势</Text>
              <Text style={styles.sideStatValue}>13k+</Text>
            </View>
          </View>
        </View>

        <View style={styles.featureList}>
          <View style={styles.featureCard}>
            <Text style={styles.featureTitle}>快速诊断</Text>
            <Text style={styles.featureBody}>输入课堂表达，立即得到掌握判断和追问建议。</Text>
          </View>
          <View style={styles.featureCardDark}>
            <Text style={styles.featureTitleDark}>持续跟踪</Text>
            <Text style={styles.featureBodyDark}>按学生和班级两个视角回看问题演变。</Text>
          </View>
        </View>

        <Pressable style={[styles.enterButton, props.isLoading && styles.enterButtonDisabled]} onPress={handleEnter} disabled={props.isLoading}>
          <Text style={styles.enterButtonText}>{props.isLoading ? '正在准备数据...' : '进入应用'}</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: 'center',
  },
  orbLarge: {
    position: 'absolute',
    top: 80,
    right: 30,
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: palette.accent,
    opacity: 0.95,
  },
  orbSmall: {
    position: 'absolute',
    bottom: 136,
    left: 18,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: palette.accentWarm,
    opacity: 0.9,
  },
  pathOne: {
    position: 'absolute',
    top: 112,
    right: 60,
    width: 102,
    height: 38,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#DDCDBB',
    borderTopLeftRadius: 68,
    transform: [{ rotate: '9deg' }],
  },
  pathTwo: {
    position: 'absolute',
    top: 140,
    right: 100,
    width: 46,
    height: 22,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: '#DDCDBB',
    borderBottomRightRadius: 40,
    transform: [{ rotate: '-8deg' }],
  },
  pathThree: {
    position: 'absolute',
    bottom: 226,
    left: 6,
    width: 116,
    height: 50,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#D8CAB8',
    borderBottomLeftRadius: 72,
    transform: [{ rotate: '-15deg' }],
  },
  pathFour: {
    position: 'absolute',
    bottom: 206,
    left: 78,
    width: 54,
    height: 28,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: '#D8CAB8',
    borderTopRightRadius: 40,
    transform: [{ rotate: '16deg' }],
  },
  heroCard: {
    borderRadius: 34,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 22,
    backgroundColor: palette.backgroundSoft,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    shadowColor: palette.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
    overflow: 'hidden',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: palette.border,
  },
  badgeText: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  badgeSide: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
  },
  title: {
    color: palette.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -0.8,
    marginBottom: 8,
  },
  body: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: '600',
    marginBottom: 14,
  },
  visualWrap: {
    marginBottom: 14,
  },
  visualCard: {
    position: 'relative',
    height: 332,
    borderRadius: 32,
    backgroundColor: '#F5EEDF',
    borderWidth: 1,
    borderColor: '#D7C7B7',
    overflow: 'hidden',
  },
  visualGlow: {
    position: 'absolute',
    top: 18,
    right: 12,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: palette.accent,
  },
  visualGlowSoft: {
    position: 'absolute',
    top: 148,
    left: 154,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F2C59A',
    opacity: 0.4,
  },
  visualTicket: {
    position: 'absolute',
    top: 24,
    left: 18,
    borderRadius: 999,
    backgroundColor: '#FFFDFC',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D8CCBE',
  },
  visualTicketText: {
    color: '#8A7F73',
    fontSize: 12,
    fontWeight: '800',
  },
  floatCardTop: {
    position: 'absolute',
    top: 74,
    right: 6,
    width: 78,
    borderRadius: 18,
    backgroundColor: '#FFF7F0',
    borderWidth: 1,
    borderColor: '#E8D8C8',
    paddingHorizontal: 12,
    paddingVertical: 12,
    zIndex: 5,
  },
  floatCardLabel: {
    color: '#8A7768',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  floatCardValue: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '900',
  },
  portraitFrame: {
    position: 'absolute',
    left: 18,
    top: 94,
    width: 176,
    height: 176,
    borderRadius: 28,
    backgroundColor: '#FFFDFC',
    borderWidth: 1,
    borderColor: '#E5D6C6',
    overflow: 'hidden',
  },
  portraitBackdrop: {
    position: 'absolute',
    left: 42,
    top: 30,
    width: 94,
    height: 116,
    borderRadius: 47,
    backgroundColor: '#F1ECE5',
  },
  portraitShadow: {
    position: 'absolute',
    left: 62,
    bottom: 14,
    width: 72,
    height: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(92, 70, 46, 0.12)',
  },
  catTail: {
    position: 'absolute',
    right: 30,
    bottom: 30,
    width: 28,
    height: 74,
    borderRadius: 18,
    backgroundColor: '#F0D7B8',
    transform: [{ rotate: '22deg' }],
  },
  catTailTip: {
    position: 'absolute',
    right: 36,
    bottom: 78,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F2C39A',
  },
  catBodyBack: {
    position: 'absolute',
    left: 50,
    bottom: 28,
    width: 96,
    height: 92,
    borderRadius: 44,
    backgroundColor: '#F8F1E7',
    borderWidth: 1,
    borderColor: '#E9D7C2',
  },
  catBody: {
    position: 'absolute',
    left: 40,
    bottom: 30,
    width: 100,
    height: 94,
    borderRadius: 44,
    backgroundColor: '#FEF8F1',
    borderWidth: 1,
    borderColor: '#E6D1BB',
  },
  catChest: {
    position: 'absolute',
    left: 72,
    bottom: 46,
    width: 38,
    height: 48,
    borderRadius: 22,
    backgroundColor: '#FFF8EF',
  },
  catBodyShade: {
    position: 'absolute',
    left: 104,
    bottom: 44,
    width: 24,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#F2DBC3',
  },
  catHead: {
    position: 'absolute',
    left: 56,
    top: 36,
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#FEF8F1',
    borderWidth: 1,
    borderColor: '#E5D2BE',
  },
  catHeadPatch: {
    position: 'absolute',
    right: 46,
    top: 34,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F6C597',
  },
  catHeadHighlight: {
    position: 'absolute',
    left: 84,
    top: 48,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFDFC',
    opacity: 0.75,
  },
  catEarLeft: {
    position: 'absolute',
    left: 68,
    top: 24,
    width: 20,
    height: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: '#FEF8F1',
    transform: [{ rotate: '-18deg' }],
  },
  catEarRight: {
    position: 'absolute',
    right: 46,
    top: 24,
    width: 20,
    height: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: '#F4D2B3',
    transform: [{ rotate: '18deg' }],
  },
  catInnerEarLeft: {
    position: 'absolute',
    left: 74,
    top: 30,
    width: 9,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FAD5C7',
    transform: [{ rotate: '-18deg' }],
  },
  catInnerEarRight: {
    position: 'absolute',
    right: 51,
    top: 30,
    width: 9,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FAD5C7',
    transform: [{ rotate: '18deg' }],
  },
  catPawLeft: {
    position: 'absolute',
    left: 72,
    bottom: 42,
    width: 20,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4D0B9',
    backgroundColor: '#FFF7EF',
  },
  catPawRight: {
    position: 'absolute',
    left: 96,
    bottom: 42,
    width: 20,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4D0B9',
    backgroundColor: '#FFF7EF',
  },
  catEyeLeft: {
    position: 'absolute',
    left: 84,
    top: 78,
    width: 9,
    height: 11,
    borderRadius: 5,
    backgroundColor: '#252334',
  },
  catEyeRight: {
    position: 'absolute',
    left: 102,
    top: 78,
    width: 9,
    height: 11,
    borderRadius: 5,
    backgroundColor: '#252334',
  },
  catNose: {
    position: 'absolute',
    left: 94,
    top: 96,
    width: 12,
    height: 10,
    borderRadius: 6,
    backgroundColor: palette.accent,
  },
  catMouthLeft: {
    position: 'absolute',
    left: 90,
    top: 108,
    width: 11,
    height: 8,
    borderBottomWidth: 1.5,
    borderColor: '#B9A48D',
    borderBottomLeftRadius: 8,
    transform: [{ rotate: '10deg' }],
  },
  catMouthRight: {
    position: 'absolute',
    left: 99,
    top: 108,
    width: 11,
    height: 8,
    borderBottomWidth: 1.5,
    borderColor: '#B9A48D',
    borderBottomRightRadius: 8,
    transform: [{ rotate: '-10deg' }],
  },
  whiskerLeftTop: {
    position: 'absolute',
    left: 60,
    top: 100,
    width: 26,
    height: 1,
    backgroundColor: '#BDAA95',
    transform: [{ rotate: '-10deg' }],
  },
  whiskerLeftBottom: {
    position: 'absolute',
    left: 60,
    top: 108,
    width: 24,
    height: 1,
    backgroundColor: '#BDAA95',
    transform: [{ rotate: '8deg' }],
  },
  whiskerRightTop: {
    position: 'absolute',
    left: 110,
    top: 100,
    width: 26,
    height: 1,
    backgroundColor: '#BDAA95',
    transform: [{ rotate: '10deg' }],
  },
  whiskerRightBottom: {
    position: 'absolute',
    left: 112,
    top: 108,
    width: 24,
    height: 1,
    backgroundColor: '#BDAA95',
    transform: [{ rotate: '-8deg' }],
  },
  photoCard: {
    position: 'absolute',
    top: 140,
    right: 8,
    width: 82,
    borderRadius: 24,
    backgroundColor: '#FFF7F0',
    borderWidth: 1,
    borderColor: '#E6D6C6',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
    zIndex: 4,
  },
  photoThumb: {
    height: 126,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F4D7CA',
    marginBottom: 10,
  },
  photoGradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 42,
    backgroundColor: '#FAE3D9',
  },
  photoHair: {
    position: 'absolute',
    top: 22,
    left: 15,
    width: 46,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#2B2638',
  },
  photoFace: {
    position: 'absolute',
    top: 44,
    left: 18,
    width: 40,
    height: 44,
    borderRadius: 20,
    backgroundColor: '#F1C299',
  },
  photoBody: {
    position: 'absolute',
    bottom: 0,
    left: 10,
    width: 56,
    height: 44,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    backgroundColor: '#F6B98A',
  },
  photoShoulder: {
    position: 'absolute',
    bottom: 14,
    left: 8,
    width: 60,
    height: 28,
    borderRadius: 16,
    backgroundColor: palette.accent,
    opacity: 0.85,
  },
  photoLabel: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
  },
  photoMeta: {
    color: palette.textMuted,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
  },
  floatCardBottom: {
    position: 'absolute',
    left: 14,
    bottom: 24,
    width: 64,
    borderRadius: 18,
    backgroundColor: '#262436',
    paddingHorizontal: 10,
    paddingVertical: 12,
    zIndex: 4,
  },
  floatCardLabelLight: {
    color: '#A69FB1',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
  },
  floatCardValueLight: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  sideStat: {
    position: 'absolute',
    right: 12,
    bottom: 18,
    alignItems: 'flex-end',
  },
  sideStatLabel: {
    color: '#8F857A',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  sideStatValue: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '900',
  },
  featureList: {
    gap: 10,
    marginBottom: 14,
  },
  featureCard: {
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: palette.panel,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  featureCardDark: {
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: palette.panelDark,
  },
  featureTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  featureBody: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
  },
  featureTitleDark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  featureBodyDark: {
    color: '#C9C3D4',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
  },
  enterButton: {
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: palette.accent,
  },
  enterButtonDisabled: {
    opacity: 0.7,
  },
  enterButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
});
