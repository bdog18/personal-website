import { createApp } from 'vue';
import App from './App.vue';
import vuetify from './plugins/vuetify';
import router from './router/router.js';

// Import the global CSS file
import './assets/global.css';

createApp(App).use(vuetify).use(router).mount('#app');
