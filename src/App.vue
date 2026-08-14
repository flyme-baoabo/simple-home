<script setup lang="ts">
import AppBrand from '@/components/AppBrand.vue';
import LanguageSwitcher from '@/components/LanguageSwitcher.vue';
import ThemeSwitcher from '@/components/ThemeSwitcher.vue';
import { APP_CONTEXT_KEY } from '@/composables/useAppContext';
import { APP_TABS } from '@/constants/tabs';
import { useThemeStore } from '@/stores/theme';
import { useLocaleStore } from '@/stores/locale';

defineOptions({ name: 'App' });

const { t, locale } = useI18n();
const themeStore = useThemeStore();
const localeStore = useLocaleStore();

const activeTab = ref('home');

// 通过 provide 向下层组件注入应用级上下文（theme / locale / activeTab）
provide(APP_CONTEXT_KEY, {
    theme: computed(() => themeStore.resolvedTheme),
    locale,
    activeTab,
});

// 恢复持久化的语言设置（初始化已保证 locale 为受支持的短码）
</script>

<template>
    <el-container class="app-shell">
        <el-header class="app-header" height="64px">
            <AppBrand />

            <div class="app-actions">
                <LanguageSwitcher />
                <ThemeSwitcher />
            </div>
        </el-header>

        <el-main class="app-main">
            <el-tabs v-model="activeTab" class="app-tabs">
                <el-tab-pane v-for="tab in APP_TABS" :key="tab.name" :name="tab.name" :label="t(tab.labelKey)" :lazy="tab.lazy">
                    <component :is="tab.component" />
                </el-tab-pane>
            </el-tabs>
        </el-main>
    </el-container>
</template>

<style scoped lang="scss">
.app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 0 24px;
    border-bottom: 1px solid var(--el-border-color);
    background: var(--el-bg-color);
}

.app-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.app-main {
    flex: 1;
    padding: 24px;
}
</style>
