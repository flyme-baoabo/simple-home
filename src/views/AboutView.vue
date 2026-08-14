<script setup lang="ts">
defineOptions({ name: 'AboutView' });

const { t } = useI18n();
</script>

<template>
    <div class="about">
        <div class="content">
            <h1>{{ t('about.heading') }}</h1>
            <p class="about-paragraph">{{ t('about.paragraph') }}</p>
        </div>
    </div>
</template>

<style scoped lang="scss">
.about {
    padding: 24px 0;
}

.content {
    max-width: 720px;
    display: grid;
    gap: 1.5rem;
}

h1 {
    font-size: 2rem;
    color: var(--color-heading);
}

.about-paragraph {
    font-size: 16px;
    line-height: 1.7;
    color: var(--el-text-color-secondary);
}
</style>
