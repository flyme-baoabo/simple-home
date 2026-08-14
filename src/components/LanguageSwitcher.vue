<script setup lang="ts">
import { Position, ArrowDown } from '@element-plus/icons-vue';
import { LANGS, type AppLocale } from '@/constants/app';
import { useLocaleStore } from '@/stores/locale';
import { isAppLocale } from '@/utils/locale';

defineOptions({ name: 'LanguageSwitcher' });

const { t } = useI18n();
const localeStore = useLocaleStore();

const options = computed(() =>
    (Object.keys(LANGS) as AppLocale[]).map((value) => ({
        value,
        label: t(`language.${value}`),
    })),
);

const currentLabel = computed(() => t(`language.${localeStore.lng.full}`));

function handleCommand(command: string | number | object) {
    if (isAppLocale(command)) {
        localeStore.setLocale(command);
    }
}
</script>

<template>
    <el-dropdown trigger="click" @command="handleCommand">
        <el-button class="switcher-trigger" :aria-label="t('language.label')">
            <el-icon><Position /></el-icon>
            <span>{{ currentLabel }}</span>
            <el-icon class="switcher-caret"><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item v-for="option in options" :key="option.value" :command="option.value" :disabled="localeStore.lng.full === option.value">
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
