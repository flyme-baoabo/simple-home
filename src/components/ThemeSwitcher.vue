<script setup lang="ts">
import { Sunny, Moon, Monitor, ArrowDown } from '@element-plus/icons-vue';
import { APP_CONSTANTS, type ThemeMode } from '@/constants/app';
import { useThemeStore } from '@/stores/theme';

defineOptions({ name: 'ThemeSwitcher' });

const { t } = useI18n();
const themeStore = useThemeStore();

const iconName: Record<ThemeMode, typeof Sunny> = {
    [APP_CONSTANTS.APP_THEME.BASE]: Sunny,
    [APP_CONSTANTS.APP_THEME.DARK]: Moon,
    [APP_CONSTANTS.APP_THEME.SYSTEM]: Monitor,
};

const options = computed(() =>
    [
        { value: APP_CONSTANTS.APP_THEME.BASE, label: t('theme.base') },
        { value: APP_CONSTANTS.APP_THEME.DARK, label: t('theme.dark') },
        { value: APP_CONSTANTS.APP_THEME.SYSTEM, label: t('theme.system') },
    ].map((o) => ({ ...o, icon: iconName[o.value] })),
);

const currentLabel = computed(() => t(`theme.${themeStore.theme}`));
const currentIcon = computed(() => iconName[themeStore.theme]);

function handleCommand(command: string | number | object) {
    themeStore.setTheme(command as ThemeMode);
}
</script>

<template>
    <el-dropdown trigger="click" @command="handleCommand">
        <el-button class="switcher-trigger" :aria-label="t('theme.label')">
            <el-icon><component :is="currentIcon" /></el-icon>
            <span>{{ currentLabel }}</span>
            <el-icon class="switcher-caret"><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item v-for="option in options" :key="option.value" :command="option.value" :disabled="themeStore.theme === option.value">
                    <el-icon><component :is="option.icon" /></el-icon>
                    <span>{{ option.label }}</span>
                </el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<style scoped lang="scss">
.switcher-trigger {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px;
    border: 1px solid var(--el-border-color);
    border-radius: 999px;
    color: var(--el-text-color-primary);
}

.switcher-caret {
    font-size: 12px;
    color: var(--el-text-color-secondary);
}
</style>
