import { createRouter, createWebHistory } from 'vue-router'
import { setupRouterGuard } from './guard'
import { useUserStore } from '@/stores/user'
import { setUnauthorizedHandler } from '@/utils/request' 
const routes = [
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/Home.vue'),
    meta: {
      loginRequire: true,
    },
    children: [
      {
        path: 'dash-board',
        name: 'dash-board',
        component: () => import('@/views/system/DashBoard.vue'),
        meta: {
          loginRequire: true,
        },
      },
      {
        path: 'user-list',
        name: 'user-list',
        component: () => import('@/views/user/UserList.vue'),
        meta: {
          loginRequire: true,
        },
      },
      {
        path: 'postcard-list',
        name: 'postcard-list',
        component: () => import('@/views/poster/PostList.vue'),
        meta: {
          loginRequire: true,
        },
      },
      {
        path:'music-menu-list',
        name:'music-menu-list',
        component:()=>import('@/views/musicMenu/MusicMenu.vue'),
        meta:{
          loginRequire:true,
        }
      }
    ],
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue'),
  },
  {
    path: '/',
    redirect: '/login',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 挂守卫
setupRouterGuard(router)
// ② token 失效兜底
setUnauthorizedHandler(() => {
  useUserStore().resetState()
  router.push('/login')
})
//
export default router
