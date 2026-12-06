export type LocaleCode =
  | 'en'
  | 'ja'
  | 'ko'
  | 'es'
  | 'de'
  | 'fr'
  | 'pt-br'
  | 'zh-tw'
  | 'zh-cn';

export interface LocaleMeta {
  code: LocaleCode;
  hreflang: string;
  ogLocale: string;
  label: string;
  shortCode: string;
  prefix: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'en', hreflang: 'en', ogLocale: 'en_US', label: 'English', shortCode: 'EN', prefix: '' },
  { code: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', label: '日本語', shortCode: 'JA', prefix: '/ja' },
  { code: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', label: '한국어', shortCode: 'KO', prefix: '/ko' },
  { code: 'es', hreflang: 'es', ogLocale: 'es_ES', label: 'Español', shortCode: 'ES', prefix: '/es' },
  { code: 'de', hreflang: 'de', ogLocale: 'de_DE', label: 'Deutsch', shortCode: 'DE', prefix: '/de' },
  { code: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', label: 'Français', shortCode: 'FR', prefix: '/fr' },
  { code: 'pt-br', hreflang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português', shortCode: 'PT', prefix: '/pt-br' },
  { code: 'zh-tw', hreflang: 'zh-TW', ogLocale: 'zh_TW', label: '繁體中文', shortCode: '繁', prefix: '/zh-tw' },
  { code: 'zh-cn', hreflang: 'zh-CN', ogLocale: 'zh_CN', label: '简体中文', shortCode: '简', prefix: '/zh-cn' },
];

export const SITE_URL = 'https://studfinder.ldtiger.com';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/stud-finder-metal-wall-scan/id6832561749';
export const APP_STORE_CN_URL = 'https://apps.apple.com/cn/app/id6832561749';
export const PRIVACY_URL = 'https://www.ldtiger.com/studfinder_privacy-policy.html';
export const TERMS_URL = 'https://www.ldtiger.com/studfinder_terms-of-service.html';

export function getAppStoreUrl(code: LocaleCode): string {
  return code === 'zh-cn' ? APP_STORE_CN_URL : APP_STORE_URL;
}

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function localePath(code: LocaleCode, subPath = '/'): string {
  const meta = getLocaleMeta(code);
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  if (clean === '/') {
    return meta.prefix ? `${meta.prefix}/` : '/';
  }
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${meta.prefix}${withTrailing}`;
}
