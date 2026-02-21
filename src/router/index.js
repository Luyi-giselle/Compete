import Vue from 'vue';
import VueRouter from 'vue-router';
import store from '@/store';
import UserLogin from '@/components/UserLogin.vue';
import MyIntroduction from '@/pages/MyIntroduction.vue';
import SmartAnalysis from '@/pages/SmartAnalysis.vue';
import MyCharts from '@/pages/MyCharts.vue';

Vue.use(VueRouter);

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'UserLogin',
    component: UserLogin
  },
  {
    path: '/smart-analysis',
    name: 'SmartAnalysis',
    component: SmartAnalysis,
    meta: { requiresAuth: true }
  },
  {
    path: '/my-charts',
    name: 'MyCharts',
    component: MyCharts,
    meta: { requiresAuth: true }
  },
  {
    path: '/my-introduction',
    name: 'MyIntroduction',
    component: MyIntroduction,
    meta: { requiresAuth: true }
  },
];

const router = new VueRouter({
  routes,
});

// 重写 push 和 replace 方法
const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => {
    if (err.name !== 'NavigationDuplicated') throw err;
  });
};

const originalReplace = VueRouter.prototype.replace;
VueRouter.prototype.replace = function replace(location) {
  return originalReplace.call(this, location).catch(err => {
    if (err.name !== 'NavigationDuplicated') throw err;
  });
};

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const isLoggedIn = store.getters.isLoggedIn; // 假设你有一个 Vuex getter 来检查用户是否登录

  if (requiresAuth && !isLoggedIn) {
    next('/');
  } else {
    next();
  }
});

export default router;