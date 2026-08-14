// 业务模块：首页
export default {
    greeting: 'Welcome to Simple Home',
    subtitle: 'A cleanly structured project template with built-in internationalization (i18n) and configurable themes.',
    primaryAction: 'Get Started',
    secondaryAction: 'Learn More',
    features: [
        {
            title: 'Internationalization',
            description: 'Switch locale on the fly while keeping every screen in sync.',
        },
        {
            title: 'Theme Switching',
            description: 'Choose Base, Dark or follow your system theme preference.',
        },
        {
            title: 'Component Library',
            description: 'Element Plus integrated on demand with auto-imported APIs.',
        },
        {
            title: 'Business Stores',
            description: 'Pinia stores split by business domain with isolated storage keys.',
        },
    ],
} as const;
