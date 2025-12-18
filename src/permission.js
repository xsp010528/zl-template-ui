import router from './router';
import { ElMessage } from 'element-plus';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { getToken } from '@/utils/auth';
import { isHttp } from '@/utils/validate';
import { isRelogin } from '@/utils/request';
import useUserStore from '@/store/modules/user';
import useSettingsStore from '@/store/modules/settings';
import usePermissionStore from '@/store/modules/permission';

NProgress.configure({ showSpinner: false });

const whiteList = ['/login', '/register'];

router.beforeEach((to, from, next) => {
  NProgress.start();
  if (getToken()) {
    to.meta.title && useSettingsStore().setTitle(to.meta.title);
    if (to.path === '/login') {
      next({ path: '/' });
      NProgress.done();
    } else if (whiteList.indexOf(to.path) !== -1) {
      next();
    } else {
      if (useUserStore().permissions.length === 0) {
        isRelogin.show = true;
        useUserStore().getLoginUser().then((res) => {
          isRelogin.show = false;
          usePermissionStore().generateRoutes(res.data.routes).then(accessRoutes => {
            accessRoutes.forEach(route => {
              // if (!isHttp(route.path)) {
                router.addRoute(route);
              // }
            })
            next({ ...to, replace: true });
          })
        }).catch(err => {
          useUserStore().logout().then(() => {
            ElMessage.error(err);
            next({ path: '/' });
          })
        })
      } else {
        next();
      }
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      next();
    } else {
      next(`/login?redirect=${to.fullPath}`);
      NProgress.done();
    }
  }
})

router.afterEach(() => {
  NProgress.done();
})
