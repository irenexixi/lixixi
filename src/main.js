import { createApp } from 'vue';
import App from './App.vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import { createRouter, createWebHashHistory } from 'vue-router';
import Home from './Views/Home/index.vue';
import Detail from './Views/Detail/index.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/detail/:name', component: Detail },
    // 其他路由可以在这里添加
  ],
});

const app = createApp(App);
app.use(ElementPlus);
app.use(router);
app.mount('#app');
