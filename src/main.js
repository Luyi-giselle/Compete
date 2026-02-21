import Vue from 'vue';
import App from './App.vue';
import VueRouter from 'vue-router';
import router from './router';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import store from './store';
// 在main.js中配置
import { Button, Select, Upload, Message } from 'element-ui';

Vue.use(Button);
Vue.use(Select);
Vue.use(Upload);
Vue.prototype.$message = Message;

Vue.config.productionTip = false;
Vue.use(VueRouter);
Vue.use(ElementUI);

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app');

