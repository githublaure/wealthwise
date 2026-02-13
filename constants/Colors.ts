/**
 * Wealthwise Color Palette
 * A sophisticated color scheme for financial independence and growth
 */

export const Colors = {
  // Primary Colors
  softCream: '#F9F6F1',
  sageGreen: '#A8BBA5',
  eucalyptus: '#86A38D',
  softGold: '#D4AF37',

  // Accent Colors
  deepSage: '#6B8268',
  lightCream: '#FFFBF5',
  goldAccent: '#C4A22B',

  // Neutrals
  charcoal: '#3A3A3A',
  warmGray: '#8B8680',
  white: '#FFFFFF',

  // Semantic Colors
  success: '#86A38D',
  warning: '#D4AF37',
  error: '#C17B6F',
};

export const Gradients = {
  primaryBackground: [Colors.softCream, Colors.lightCream] as const,
  accentGlow: [Colors.softGold, Colors.goldAccent] as const,
  greenGrowth: [Colors.eucalyptus, Colors.sageGreen] as const,
};
