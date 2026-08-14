<script setup lang="ts">
import { House } from '@element-plus/icons-vue';

defineOptions({ name: 'AppBrand' });

const { t } = useI18n();
</script>

<template>
    <div class="brand">
        <span class="brand-logo" aria-hidden="true">
            <el-icon><House /></el-icon>
        </span>
        <span class="brand-name">{{ t('common.appName') }}</span>
    </div>
</template>

<style scoped lang="scss">
.brand {
    display: flex;
    align-items: center;
    gap: 10px;
}

.brand-logo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--color-primary-soft);
    border: 2px solid var(--color-primary);
    color: var(--color-primary);
    font-size: 16px;
}

.brand-name {
    font-size: 18px;
    font-weight: 600;
    color: var(--color-heading);
}
</style>
