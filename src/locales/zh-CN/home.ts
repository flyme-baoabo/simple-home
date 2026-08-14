// 业务模块：首页
export default {
    greeting: '欢迎来到简约之家',
    subtitle: '一个结构清晰的项目模板，内置国际化（i18n）与可配置主题。',
    primaryAction: '快速开始',
    secondaryAction: '了解更多',
    features: [
        {
            title: '国际化',
            description: '随时切换语言，所有界面文案保持同步。',
        },
        {
            title: '主题切换',
            description: '选择基础 / 深色主题，或跟随系统偏好。',
        },
        {
            title: '组件库',
            description: 'Element Plus 按需引入，API 自动导入开箱即用。',
        },
        {
            title: '业务 Store',
            description: 'Pinia 按业务域拆分，且各业务使用独立的存储键。',
        },
    ],
} as const;
