export const palette = {
  background: '#060B16',
  panel: '#0F1626',
  panelStrong: '#121C31',
  panelSoft: '#18233A',
  border: '#223250',
  text: '#F7F9FC',
  textMuted: '#8A9AB6',
  accent: '#8BB7FF',
  accentWarm: '#FFBE74',
  success: '#78E1AF',
  danger: '#FF7E8A',
  warning: '#FFD76D',
  shadow: 'rgba(0, 0, 0, 0.32)',
} as const;

export const masteryMeta = {
  no_response: { label: '无有效作答', color: '#8D9CB2' },
  misconception: { label: '错误概念', color: '#FF7E8A' },
  surface: { label: '表面掌握', color: '#FFBE74' },
  functional: { label: '功能掌握', color: '#FFD76D' },
  generative: { label: '生成掌握', color: '#78E1AF' },
} as const;

export const urgencyMeta = {
  high: { label: '立即跟进', color: '#FF7E8A' },
  medium: { label: '持续关注', color: '#FFD76D' },
  low: { label: '状态稳定', color: '#78E1AF' },
} as const;

export const emotionMeta = {
  confident: { label: '自信' },
  confused: { label: '困惑' },
  anxious: { label: '焦虑' },
  frustrated: { label: '挫败' },
  neutral: { label: '平稳' },
} as const;
