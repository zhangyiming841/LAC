import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import { palette } from '../constants/theme';

type SurfaceVariant = 'default' | 'soft' | 'tint' | 'dark';

export function SurfaceCard(props: {
  children: ReactNode;
  variant?: SurfaceVariant;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, cardVariants[props.variant ?? 'default'], props.style]}>{props.children}</View>;
}

export function PageHeader(props: {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <SurfaceCard style={styles.headerCard}>
      <View style={styles.headerOrb} />
      <View style={styles.headerTopRow}>
        <Text style={styles.eyebrow}>{props.eyebrow}</Text>
        {props.meta ? <Text style={styles.meta}>{props.meta}</Text> : null}
      </View>
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.description}>{props.description}</Text>
      {props.children ? <View style={styles.headerFooter}>{props.children}</View> : null}
    </SurfaceCard>
  );
}

export function SectionHeading(props: { title: string; meta?: string }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{props.title}</Text>
      {props.meta ? <Text style={styles.sectionMeta}>{props.meta}</Text> : null}
    </View>
  );
}

const cardVariants = StyleSheet.create({
  default: {
    backgroundColor: palette.panel,
    borderColor: palette.borderSoft,
  },
  soft: {
    backgroundColor: palette.panelSoft,
    borderColor: palette.borderSoft,
  },
  tint: {
    backgroundColor: palette.panelStrong,
    borderColor: '#D9E4FF',
  },
  dark: {
    backgroundColor: palette.panelDark,
    borderColor: '#2A3447',
  },
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    shadowColor: palette.shadowStrong,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  headerCard: {
    overflow: 'hidden',
  },
  headerOrb: {
    position: 'absolute',
    right: -12,
    top: -12,
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: palette.accentSoft,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  meta: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    marginTop: 10,
    color: palette.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    maxWidth: '86%',
  },
  description: {
    marginTop: 10,
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: '92%',
  },
  headerFooter: {
    marginTop: 18,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 19,
    fontWeight: '700',
  },
  sectionMeta: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
});
