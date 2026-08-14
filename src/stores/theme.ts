import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { APP_CONSTANTS, type ResolvedTheme, type ThemeMode } from '@/constants/app';

const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function resolveTheme(theme: ThemeMode): ResolvedTheme {
    if (theme === APP_CONSTANTS.APP_THEME.SYSTEM) {
        return darkMediaQuery.matches ? APP_CONSTANTS.APP_THEME.DARK : APP_CONSTANTS.APP_THEME.BASE;
    }

    return theme;
}

function applyTheme(theme: ThemeMode) {
    const resolvedTheme = resolveTheme(theme);
    const { BASE, DARK } = APP_CONSTANTS.APP_THEME;

    // 自定义主题变量（--color-*）作用于 html[data-theme]
    document.documentElement.dataset.theme = resolvedTheme;
    document.body.dataset.theme = resolvedTheme;

    // Element Plus 的暗色变量作用域为 html.dark，必须挂在根元素上才能换肤
    const isDark = resolvedTheme === DARK;
    document.documentElement.classList.toggle(DARK, isDark);
    document.documentElement.classList.toggle(BASE, !isDark);

    document.body.classList.remove(isDark ? BASE : DARK);
    document.body.classList.add(resolvedTheme);
    document.documentElement.classList.toggle('loading-dark', isDark);
}

export const useThemeStore = defineStore('theme', () => {
    const initialTheme = (localStorage.getItem(APP_CONSTANTS.STORAGE_THEME_KEY) as ThemeMode | null) ?? APP_CONSTANTS.APP_THEME.BASE;
    const theme = ref<ThemeMode>(initialTheme);

    const resolvedTheme = computed(() => resolveTheme(theme.value));

    function setTheme(nextTheme: ThemeMode) {
        theme.value = nextTheme;
        localStorage.setItem(APP_CONSTANTS.STORAGE_THEME_KEY, nextTheme);
        applyTheme(nextTheme);
    }

    function initTheme() {
        applyTheme(theme.value);

        darkMediaQuery.addEventListener('change', () => {
            if (theme.value === APP_CONSTANTS.APP_THEME.SYSTEM) {
                applyTheme(theme.value);
            }
        });
    }

    return {
        theme,
        resolvedTheme,
        setTheme,
        initTheme,
    };
});
