import './styles/index.scss';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import i18n from './locales';
// import router from './router';
import { useLocaleStore } from './stores/locale';
import { useThemeStore } from './stores/theme';

const app = createApp(App);
const pinia = createPinia();

// Use Pinia
app.use(pinia);

// Use i18n
app.use(i18n);

// Use Vue Router
// app.use(router);

// initialize theme store
useThemeStore(pinia).initTheme();
// initialize locale store
useLocaleStore(pinia).initLocale();

// Mount the app
app.mount('#app');
