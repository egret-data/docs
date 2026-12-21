export const VI_FALLBACK_BANNER_TEXT = 'Trang này chưa có bản tiếng Việt';

export function shouldShowViFallbackBanner(locale: string, source?: string): boolean {
  if (locale !== 'vi') return false;
  if (source === undefined) return true;
  return !source.startsWith('@site/i18n/vi/');
}
