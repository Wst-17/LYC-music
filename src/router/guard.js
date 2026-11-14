import { useUserStore } from "@/stores/user"

export function setupRouterGuard(router){
   router.beforeEach(async(to, from) => { 
    const userstore = useUserStore()
console.log('进入守卫, 目标路径:', to.path)
    console.log('当前是否有 token:', !!userstore.token)
    console.log('当前是否有 userInfo:', !!userstore.userInfo)
    if(!to.meta.loginRequire) return true   
    if(!userstore.token) {
        return { path: '/login', query: { redirect: to.fullPath } } 
    }

    if(!userstore.userInfo){
         console.log('没有 token，拦截去登录页')
        const res = await userstore.fetchUserInfo()
        if(!res){
            userstore.resetState()
            console.log('token')
            return { path: '/login', query: { redirect: to.fullPath } }
        }
    }

    return true 
   })
}