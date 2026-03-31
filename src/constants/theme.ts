export const palette = {
  background: '#F1EEE8',
  backgroundSoft: '#FBF8F4',
  panel: '#FCFAF7',
  panelStrong: '#F6F0E7',
  panelSoft: '#F8F2EB',
  panelDark: '#232230',
  border: '#D8CFC3',
  borderSoft: '#E7DDD1',
  text: '#21202B',
  textMuted: '#80786D',
  accent: '#F07B3A',
  accentWarm: '#E5B25E',
  accentSoft: '#FFE1CB',
  success: '#7EAE90',
  danger: '#D47361',
  warning: '#D8AE54',
  shadow: 'rgba(43, 32, 25, 0.1)',
} as const;

export const masteryMeta = {
  no_response: { label: '无有效作答', color: '#A59B90' },
  misconception: { label: '错误概念', color: '#D47361' },
  surface: { label: '表面掌握', color: '#EE9A5B' },
  functional: { label: '功能掌握', color: '#D8AE54' },
  generative: { label: '生成掌握', color: '#7EAE90' },
} as const;

export const urgencyMeta = {
  high: { label: '立即跟进', color: '#D47361' },
  medium: { label: '持续关注', color: '#D8AE54' },
  low: { label: '状态稳定', color: '#7EAE90' },
} as const;

export const emotionMeta = {
  confident: { label: '自信' },
  confused: { label: '困惑' },
  anxious: { label: '焦虑' },
  frustrated: { label: '挫败' },
  neutral: { label: '平稳' },
} as const;
