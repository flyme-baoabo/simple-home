<script setup lang="ts">
import FeatureCard from '@/components/FeatureCard.vue';

defineOptions({ name: 'HomeView' });

// computed / useI18n 由 unplugin-auto-import 自动注入，无需手动 import
const { t, tm } = useI18n();

const features = computed(() => tm('home.features') as unknown as Array<{ title: string; description: string }>);

const iconLetters = ['A', 'B', 'C', 'D'];

function callToAction() {
    // 预留能力，可后续扩展
}
</script>

<template>
    <div class="home">
        <section class="hero">
            <h1 class="hero-title">{{ t('home.greeting') }}</h1>
            <p class="hero-subtitle">{{ t('home.subtitle') }}</p>
            <div class="hero-actions">
                <el-button type="primary" size="large" @click="callToAction">
                    {{ t('home.primaryAction') }}
                </el-button>
                <el-button size="large" @click="callToAction">
                    {{ t('home.secondaryAction') }}
                </el-button>
            </div>
        </section>

        <section class="features">
            <FeatureCard
                v-for="(feature, index) in features"
                :key="index"
                :icon="iconLetters[index % iconLetters.length]"
                :title="feature.title"
                :description="feature.description"
            />
        </section>
    </div>
</template>

<style scoped lang="scss">
.home {
    padding: 8px 0 24px;
}

.hero {
    padding: 24px 0;
}

.hero-title {
    font-size: 2rem;
    line-height: 1.2;
    color: var(--color-heading);
    margin-bottom: 12px;
}

.hero-subtitle {
    max-width: 560px;
    font-size: 18px;
    color: var(--el-text-color-secondary);
    margin-bottom: 24px;
}

.hero-actions {
    display: flex;
    gap: 12px;

    :deep(.el-button + .el-button) {
        margin-left: 0;
    }
}

.features {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
}
</style>
