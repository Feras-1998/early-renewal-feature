import i18next from '../libs/i18next';
import en from './locales/en';
import ar from './locales/ar';

export type Lang = 'en' | 'ar';
export type Section = Exclude<keyof typeof en, 'common'>;
type Dict = Record<string, string>;

const STORAGE_KEY = 'lang';

function systemLanguage(): string {
  try {
    if (typeof wx.getAppBaseInfo === 'function') {
      return wx.getAppBaseInfo().language || '';
    }
    return wx.getSystemInfoSync().language || '';
  } catch (e) {
    return '';
  }
}

function detectLanguage(): Lang {
  try {
    const saved = wx.getStorageSync(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch (e) {
  }
  return systemLanguage().toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
}

i18next.init({
  lng: detectLanguage(),
  fallbackLng: 'en',
  supportedLngs: ['en', 'ar'],
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});

export function t(key: string, options?: Record<string, unknown>): string {
  return (options ? i18next.t(key, options) : i18next.t(key)) as string;
}

export function getLang(): Lang {
  return i18next.language === 'ar' ? 'ar' : 'en';
}

export function isRtl(): boolean {
  return i18next.dir() === 'rtl';
}

function sectionTexts(name: string): Dict {
  const texts = i18next.t(name, { returnObjects: true }) as unknown;
  return texts && typeof texts === 'object' ? (texts as Dict) : {};
}

export function pageI18n(section: Section | 'common') {
  return {
    t: { ...sectionTexts('common'), ...sectionTexts(section) },
    dir: isRtl() ? 'rtl' : 'ltr',
    lang: getLang(),
  };
}

export function setLang(lang: Lang) {
  wx.setStorageSync(STORAGE_KEY, lang);
  i18next.changeLanguage(lang);
  const pages = getCurrentPages();
  const current = pages[pages.length - 1];
  const url = current ? '/' + current.route : '/pages/index/index';
  wx.reLaunch({ url });
}

export function toggleLang() {
  setLang(getLang() === 'ar' ? 'en' : 'ar');
}
