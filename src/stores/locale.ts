import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { APP_CONSTANTS, LANGS, type AppLocale } from '@/constants/app';
import i18n from '@/locales';
import { isAppLocale } from '@/utils/locale';

function resolveInitialLocale(): AppLocale {
    const saved = localStorage.getItem(APP_CONSTANTS.STORAGE_LOCALE_KEY);

    if (saved && isAppLocale(saved)) {
        return saved;
    }

    return APP_CONSTANTS.DEFAULT_LOCALE;
}

function applyLocale(locale: AppLocale) {
    // vue-i18n 使用短码
    i18n.global.locale.value = LANGS[locale].lang;
    // DOM lang 使用完整 BCP-47 码
    document.documentElement.lang = LANGS[locale].full;
}

export const useLocaleStore = defineStore('locale', () => {
    const locale = ref<AppLocale>(APP_CONSTANTS.DEFAULT_LOCALE);

    /** 当前语言映射 { lang, full }，便于外部按需取短码 / 完整码 */
    const lng = computed(() => LANGS[locale.value]);

    function setLocale(nextLocale: AppLocale) {
        locale.value = nextLocale;
        localStorage.setItem(APP_CONSTANTS.STORAGE_LOCALE_KEY, nextLocale);
        applyLocale(nextLocale);
    }

    function initLocale() {
        const initialLocale = resolveInitialLocale();

        locale.value = initialLocale;
        applyLocale(initialLocale);
    }

    return {
        lng,
        setLocale,
        initLocale,
    };
});