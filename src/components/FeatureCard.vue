<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext';

defineOptions({ name: 'FeatureCard' });

withDefaults(
    defineProps<{
        icon?: string;
        title: string;
        description: string;
    }>(),
    {
        // 图标以圆形占位保留位置
        icon: '',
    },
);

// 从祖先组件（App.vue）获取应用上下文
const { theme, locale, activeTab } = useAppContext();
</script>

<template>
    <el-card shadow="hover" class="feature-card">
        <span class="feature-icon" :aria-hidden="true">{{ icon }}</span>
        <h3 class="feature-title">{{ title }}</h3>
        <p class="feature-description">{{ description }}</p>

        <!-- 展示从 App 注入的值，便于观察传值生效 -->
        <div class="feature-meta">
            <span>主题: {{ theme }}</span>
            <span>语言: {{ locale }}</span>
            <span>当前Tab: {{ activeTab }}</span>
        </div>
    </el-card>
</template>

<style scoped lang="scss">
.feature-card {
    border-radius: 16px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-light);
}

.feature-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    margin-bottom: 16px;
    border-radius: 50%;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 28px;
    font-weight: 700;
}

.feature-title {
    margin-bottom: 8px;
    font-size: 18px;
    color: var(--color-heading);
}

.feature-description {
    font-size: 14px;
    line-height: 1.6;
    color: var(--el-text-color-secondary);
}

.feature-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
    font-size: 12px;

    span {
        padding: 2px 8px;
        border-radius: 6px;
        background: var(--color-primary-soft);
        color: var(--color-primary);
    }
}
</style>
