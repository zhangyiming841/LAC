export const palette = {
  background: '#F3F6FB',
  backgroundSoft: '#FFFFFF',
  backgroundTint: '#EEF3FF',
  panel: '#FFFFFF',
  panelStrong: '#EAF1FF',
  panelSoft: '#F7F9FD',
  panelDark: '#1E2633',
  border: '#D8E0EB',
  borderSoft: '#E7EDF5',
  text: '#162033',
  textMuted: '#667085',
  textSubtle: '#93A0B4',
  accent: '#4F6CF7',
  accentWarm: '#7E94FF',
  accentSoft: '#E9EEFF',
  success: '#2E9B6F',
  danger: '#D45D67',
  warning: '#F1A548',
  shadow: 'rgba(15, 23, 42, 0.08)',
  shadowStrong: 'rgba(15, 23, 42, 0.16)',
  white: '#FFFFFF',
} as const;

export const masteryMeta = {
  no_response: { label: '无有效作答', color: '#8B97A8' },
  misconception: { label: '错误概念', color: '#D45D67' },
  surface: { label: '表面掌握', color: '#F29B46' },
  functional: { label: '功能掌握', color: '#4F6CF7' },
  generative: { label: '生成掌握', color: '#2E9B6F' },
} as const;

export const urgencyMeta = {
  high: { label: '立即跟进', color: '#D45D67' },
  medium: { label: '持续关注', color: '#F1A548' },
  low: { label: '状态稳定', color: '#2E9B6F' },
} as const;

export const emotionMeta = {
  confident: { label: '自信' },
  confused: { label: '困惑' },
  anxious: { label: '焦虑' },
  frustrated: { label: '挫败' },
  neutral: { label: '平稳' },
} as const;
