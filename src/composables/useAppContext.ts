import { inject, type InjectionKey } from 'vue';
import type { AppContext } from '@/types/context';

/**
 * 使用 Symbol + InjectionKey 作为键，既能保证唯一性，也能获得完整的类型推导。
 */
export const APP_CONTEXT_KEY: InjectionKey<AppContext> = Symbol('app-context');

/**
 * 封装 useAppContext：在组件中获取应用上下文。
 *
 * 相比直接 `inject(APP_CONTEXT_KEY)`，这里做了空值校验——
 * 若祖先组件未 provide，会抛出可读的错误信息，方便排查，
 * 而非静默返回 undefined 导致运行期才出问题。
 */
export function useAppContext(): AppContext {
    const ctx = inject(APP_CONTEXT_KEY);
    if (!ctx) {
        throw new Error('[AppContext] 未找到应用上下文，请确认该组件位于 <App> 内部并已 provide 上下文');
    }
    return ctx;
}