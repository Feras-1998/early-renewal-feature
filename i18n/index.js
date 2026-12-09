"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.t = t;
exports.getLang = getLang;
exports.isRtl = isRtl;
exports.pageI18n = pageI18n;
exports.setLang = setLang;
exports.toggleLang = toggleLang;
const i18next_1 = __importDefault(require("../libs/i18next"));
const en_1 = __importDefault(require("./locales/en"));
const ar_1 = __importDefault(require("./locales/ar"));
const STORAGE_KEY = 'lang';
function systemLanguage() {
    try {
        // getAppBaseInfo is the newer API; fall back to getSystemInfoSync on older base libraries.
        if (typeof wx.getAppBaseInfo === 'function') {
            return wx.getAppBaseInfo().language || '';
        }
        return wx.getSystemInfoSync().language || '';
    }
    catch (e) {
        return '';
    }
}
function detectLanguage() {
    try {
        const saved = wx.getStorageSync(STORAGE_KEY);
        if (saved === 'en' || saved === 'ar') {
            return saved;
        }
    }
    catch (e) {
        // storage not available: ignore and use the system language
    }
    return systemLanguage().toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
}
// Runs once, the first time any file imports this module.
// initAsync: false makes init finish right away, so t() works on the next line.
i18next_1.default.init({
    lng: detectLanguage(),
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    resources: {
        en: { translation: en_1.default },
        ar: { translation: ar_1.default },
    },
    initAsync: false,
    interpolation: {
        // WXML already escapes text, so i18next must not escape it again.
        escapeValue: false,
    },
});
/** Translate one key, e.g. t('insufficientBalance.body', { amount: '3.00' }). */
function t(key, options) {
    return (options ? i18next_1.default.t(key, options) : i18next_1.default.t(key));
}
function getLang() {
    return i18next_1.default.language === 'ar' ? 'ar' : 'en';
}
function isRtl() {
    return i18next_1.default.dir() === 'rtl';
}
function sectionTexts(name) {
    const texts = i18next_1.default.t(name, { returnObjects: true });
    return texts && typeof texts === 'object' ? texts : {};
}
/**
 * Everything a page needs in its data: the texts for that page (merged on top
 * of "common"), the text direction and the language.
 */
function pageI18n(section) {
    return {
        t: { ...sectionTexts('common'), ...sectionTexts(section) },
        dir: isRtl() ? 'rtl' : 'ltr',
        lang: getLang(),
    };
}
/** Save the language and reload the current page in that language. */
function setLang(lang) {
    wx.setStorageSync(STORAGE_KEY, lang);
    i18next_1.default.changeLanguage(lang);
    const pages = getCurrentPages();
    const current = pages[pages.length - 1];
    const url = current ? '/' + current.route : '/pages/index/index';
    wx.reLaunch({ url });
}
/** Switch between English and Arabic. */
function toggleLang() {
    setLang(getLang() === 'ar' ? 'en' : 'ar');
}
