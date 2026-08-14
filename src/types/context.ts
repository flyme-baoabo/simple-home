import type { Ref } from 'vue';
import type { ResolvedTheme } from '@/constants/app';

/**
 * 全局注入的应用上下文类型。
 * 使用 Symbol + InjectionKey 作为键，既能保证唯一性，也能获得完整的类型推导。
 */
export interface AppContext {
    /** 当前主题（base / dark / system） */
    theme: Ref<ResolvedTheme>;
    /** 当前语言（zh-CN / en-US） */
    locale: Ref<string>;
    /** 当前激活的 tab（home / about） */
    activeTab: Ref<string>;
}