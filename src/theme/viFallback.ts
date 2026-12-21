export const VI_FALLBACK_BANNER_TEXT = 'Trang này chưa có bản tiếng Việt';

function hasVietnameseDiacritics(text?: string): boolean {
  return typeof text === 'string' && /[\u00C0-\u1EF9]/.test(text);
}

export function shouldShowViFallbackBanner(locale: string, source?: string, generatedTitle?: string): boolean {
  if (locale !== 'vi') return false;
  if (source === undefined) return !hasVietnameseDiacritics(generatedTitle);
  return !source.startsWith('@site/i18n/vi/');
}
