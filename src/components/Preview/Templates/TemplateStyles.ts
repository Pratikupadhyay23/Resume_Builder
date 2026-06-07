import { ThemeConfig } from '../../../types/resume';

export const getThemeSpacingStyles = (theme: ThemeConfig) => {
  const marginMap = {
    compact: '0.4in 0.45in',
    normal: '0.7in 0.75in',
    relaxed: '0.9in 0.95in',
  };
  const spacingMap = {
    compact: '0.4rem',
    normal: '0.85rem',
    relaxed: '1.3rem',
  };
  const fontSizeMap = {
    small: { body: '11px', h1: '20px', h2: '14px', h3: '12px', meta: '10px' },
    medium: { body: '13px', h1: '24px', h2: '16px', h3: '14px', meta: '11px' },
    large: { body: '15px', h1: '28px', h2: '18px', h3: '16px', meta: '13px' },
  };

  return {
    padding: marginMap[theme.margins],
    sectionGap: spacingMap[theme.sectionSpacing],
    fontSizes: fontSizeMap[theme.fontSize],
    fontFamily: theme.fontFamily,
  };
};

export const formatDate = (dateStr: string, current?: boolean): string => {
  if (current) return 'Present';
  if (!dateStr) return '';
  
  // Try to parse YYYY-MM
  const match = dateStr.match(/^(\d{4})-(\d{2})$/);
  if (match) {
    const [_, year, month] = match;
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
  
  return dateStr; // fallback to user raw input
};
