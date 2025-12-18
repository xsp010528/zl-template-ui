import { createWebHistory, createRouter } from 'vue-router';
import Layout from '@/layout';

export const constantRoutes = [
  // 1. 基础路由（匹配项目实际目录）
  {
    path: '/login',
    component: () => import('@/views/login.vue'), // 实际路径：src/views/login.vue
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error/404.vue'), // 实际路径：src/views/error/404.vue
    hidden: true
  },
  {
    path: '', // 根路径
    component: Layout,
    redirect: '/index', // 跳转到实际首页
    children: [
      {
        path: 'index',
        name: 'Index',
        component: () => import('@/views/index.vue'), // 实际路径：src/views/index.vue
        meta: { title: '首页', icon: 'dashboard', affix: true }
      }
    ]
  },

  // 2. 保留你之前写的所有数据上传子菜单（仅修正组件路径逻辑）
  {
    path: '/data-upload',
    component: Layout,
    redirect: '/data-upload/gene/file',
    alwaysShow: true,
    meta: {
      title: '数据上传',
      icon: 'upload'
    },
    children: [
      // 基因信息子菜单（完整保留）
      {
        path: 'gene',
        name: 'GeneData',
        meta: { title: '基因信息' },
        redirect: '/data-upload/gene/file',
        children: [
          {
            path: 'file',
            name: 'GeneFileUpload',
            // 组件路径：按你实际的文件位置调整（若文件在 src/views/data-upload/gene/ 下则无需改）
            component: () => import('@/views/data-upload/gene/FileUpload.vue'),
            meta: { title: '数据文件上传' }
          },
          {
            path: 'single',
            name: 'GeneSingleUpload',
            component: () => import('@/views/data-upload/gene/SingleUpload.vue'),
            meta: { title: '单个数据上传' }
          },
          {
            path: 'submit-record',
            name: 'GeneSubmitRecord',
            component: () => import('@/views/data-upload/gene/SubmitRecord.vue'),
            meta: { title: '提交记录' }
          }
        ]
      },
      // 变异信息子菜单（完整保留，含新增的提交记录）
      {
        path: 'variation',
        name: 'VariationData',
        meta: { title: '变异信息' },
        redirect: '/data-upload/variation/file',
        children: [
          {
            path: 'file',
            name: 'VariationFileUpload',
            component: () => import('@/views/data-upload/variation/FileUpload.vue'),
            meta: { title: '数据文件上传' }
          },
          {
            path: 'single',
            name: 'VariationSingleUpload',
            component: () => import('@/views/data-upload/variation/SingleUpload.vue'),
            meta: { title: '单个数据上传' }
          },
          {
            path: 'submit-record',
            name: 'VariationSubmitRecord',
            component: () => import('@/views/data-upload/variation/SubmitRecord.vue'),
            meta: { title: '提交记录' }
          }
        ]
      }
    ]
  },

  // 3. 404兜底路由（必须在最后）
  { path: '/:pathMatch(.*)*', redirect: '/404', hidden: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };
  }
});

export default router;