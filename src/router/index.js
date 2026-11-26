import { createRouter, createWebHistory } from 'vue-router'
import { setupRouterGuard } from './guard'
import { useUserStore } from '@/stores/user'
import { setUnauthorizedHandler } from '@/utils/request' 
import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'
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
      },
      {
        path:'music-list',
        name:'music-list',
        component:()=>import('@/views/music/MusicList.vue'),
        meta:{
          loginRequire:true,
        }
      },{
        path:'album-list',
        name:'album-list',
        component:()=>import('@/views/album/albumList.vue'),
        meta:{
          loginRequire:true,
        }
      },{
        path:'album-category-list',
        name:'album-category-list',
        component:()=>import('@/views/album/albumCategory.vue'),
        meta:{
          loginRequire:true,
        }
      },{
        path:'singer-list',
        name:'singer-list',
        component:()=>import('@/views/singer/singerList.vue'),
        meta:{
          loginRequire:true,
        }
      },{
        path:'comment-list',
        name:'comment-list',
        component:()=>import('@/views/comment/commentList.vue'),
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
