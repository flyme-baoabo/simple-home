export interface AppLang {
    /** 短语言码，用于 vue-i18n `locale` 及 `messages` 的 key */
    lang: 'en' | 'zh';
    /** 完整 BCP-47 码，用于 `document.lang`、localStorage 主键及后期分包加载 */
    full: 'en-US' | 'zh-CN';
}

/**
 * 语言映射表：以完整码为主键，派生短码。
 * vue-i18n 统一使用短码 lang，full 用于持久化与按需加载。
 */
export const LANGS: Record<AppLang['full'], AppLang> = {
    'en-US': { lang: 'en', full: 'en-US' },
    'zh-CN': { lang: 'zh', full: 'zh-CN' },
} as const;

export const APP_CONSTANTS = {
    APP_THEME: {
        BASE: 'base',
        DARK: 'dark',
        SYSTEM: 'system',
    },
    STORAGE_THEME_KEY: 'appTheme',
    STORAGE_LOCALE_KEY: 'appLocale',
    /** 默认语言完整码 */
    DEFAULT_LOCALE: 'en-US' as const,
} as const;

export type ThemeMode = (typeof APP_CONSTANTS.APP_THEME)[keyof typeof APP_CONSTANTS.APP_THEME];
export type ResolvedTheme = Exclude<ThemeMode, typeof APP_CONSTANTS.APP_THEME.SYSTEM>;
/** 语言主键 = LANGS 的键（完整码） */
export type AppLocale = keyof typeof LANGS;
