import { defineAsyncComponent, h, type Component } from 'vue';
import HomeView from '@/views/HomeView.vue';

const AboutLoading = () => h('div', { class: 'tab-loading' }, '加载中...');
const AboutError = () => h('div', { class: 'tab-error' }, '组件加载失败，请稍后重试');

export interface AppTab {
    name: string;
    labelKey: string;
    component: Component;
    lazy?: boolean;
}

export const APP_TABS: AppTab[] = [
    { name: 'home', labelKey: 'common.nav.home', component: HomeView, lazy: true },
    {
        name: 'about',
        labelKey: 'common.nav.about',
        component: defineAsyncComponent({
            loader: () => import('@/views/AboutView.vue'),
            loadingComponent: AboutLoading, // 显示 loadingComponent
            errorComponent: AboutError,     // 显示 errorComponent
            delay: 200,                     // 延迟 200ms 才显示 loading, 避免闪烁
            timeout: 3000,                  // 超过 3 秒加载失败，显示 errorComponent
            onError(
                error, retry, 
                fail, attempts
            ) {                             // 加载失败自定义处理，最多重试 3 次
                
                if (attempts <= 3) {        // 重新尝试加载
                    retry();
                } else {
                    fail();                 // 放弃，显示 errorComponent
                }
            },
        }),
        lazy: true,
    },
];
