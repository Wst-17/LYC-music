import { createRouter, createWebHistory } from 'vue-router'


const routes = [
  {
    path:'/Home',
    name:'Home',
    component:()=>import('@/views/Home.vue'),
    meta:{
      loginRequire:true
    },
     children:[
      {
        path:'dash-board',
        name:'dash-board',
        component:()=>import('@/views/system/DashBoard.vue'),
        meta:{
          loginRequire:true
        }
      },
      {
        path:'user-list',
        name:'user-list',
        component:()=>import('@/views/user/UserList.vue'),
        meta:{
          loginRequire:true
        }
      }
     ]
    
  },
  {
    path:'/Login',
    name:'Login',
    component:()=>import('@/views/Login.vue')
  },
  {
   path:'/',
   redirect:'/Login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
// 
export default router
