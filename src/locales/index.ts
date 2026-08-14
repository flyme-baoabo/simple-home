import { createI18n } from 'vue-i18n';
import { APP_CONSTANTS, LANGS } from '@/constants/app';
import enUS from './en-US';
import zhCN from './zh-CN';

const defaultLang = LANGS[APP_CONSTANTS.DEFAULT_LOCALE].lang;

const i18n = createI18n({
    legacy: false,
    locale: defaultLang,
    fallbackLocale: defaultLang,
    messages: {
        [LANGS['en-US'].lang]: enUS,
        [LANGS['zh-CN'].lang]: zhCN,
    },
});

export default i18n;
