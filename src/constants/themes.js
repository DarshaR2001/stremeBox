// src/constants/themes.js

export const darkTheme = {
  background: '#0a0e27',
  surface: '#1a1f3a',
  card: '#252b48',
  primary: '#6366f1',
  primaryLight: '#818cf8',
  secondary: '#a5b4fc',
  accent: '#c084fc',
  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  border: '#334155',
  error: '#ef4444',
  success: '#10b981',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export const lightTheme = {
  background: '#f8fafc',
  surface: '#ffffff',
  card: '#f1f5f9',
  primary: '#6366f1',
  primaryLight: '#818cf8',
  secondary: '#475569',
  accent: '#c084fc',
  text: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  border: '#e2e8f0',
  error: '#ef4444',
  success: '#10b981',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export const getTheme = (mode) => {
  return mode === 'dark' ? darkTheme : lightTheme;
};