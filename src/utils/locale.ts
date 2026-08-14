import { LANGS, type AppLocale } from '@/constants/app';

/**
 * 判断传入值是否为受支持的语言主键（完整码）。
 * 既是运行时校验，也是 TS 类型守卫：返回 true 时 value 即收窄为 AppLocale。
 */
export function isAppLocale(value: unknown): value is AppLocale {
    return typeof value === 'string' && value in LANGS;
}