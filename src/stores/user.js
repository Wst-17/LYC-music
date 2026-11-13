// "登录用户状态"的唯一数据源
import { getLoginUserAPI, loginAPI, LoginOutAPI } from "@/api/user"
import Tool from "@/utils/tool"
import { defineStore } from "pinia"
import { ref ,computed } from "vue"
// sanitizeUser 剔除敏感的字段
function sanitizeUser(raw){
if(!raw) return null
// 解构
const { rePassword, captcha, correctCaptcha, token, ...safe } = raw
  return safe
}

export const  useUserStore = defineStore('user',()=>{
//   登录凭证
const token = ref(Tool.getLoginUser() || '')

// 当前用户信息
const userInfo = ref(null)

// 并发去重锁：多个页面同时触发 fetchUserInfo 只发一次请求
let fetchPromise = null

// 是否已经登录
const isLogin = computed(()=>!!token.value)
// 用户昵称
const username = computed(()=> userInfo.value?.username || '')
// 用户头像
const headPic =computed(()=> userInfo.value?.headPic || '')

// 方法
// 保存token
function setToken(t){
    token.value = t
    Tool.setLoginUser(t)
}
// 获取用户信息
async function fetchUserInfo(){
    if(!token.value) return null
    if(userInfo.value) return userInfo.value
    if(fetchPromise) return fetchPromise

    // 并发去重：仍然需要一个"进行中"的标记
    // (async () => { ... })()    // ③ 后面加 ()，立刻调用它
    fetchPromise = (async()=>{
try{
   const res =  await getLoginUserAPI()
   if(res.code === 0 && res.data){
    userInfo.value = sanitizeUser(res.data)
    return userInfo.value
   }return null 
     }catch{
      return null
     }finally{
          fetchPromise = null
}
    })()

    return fetchPromise
}
// 登录
async function login(payload){
    const res = await loginAPI(payload)
    if(res.code===0 && res.data?.token){
      setToken(res.data.token)
      userInfo.value = sanitizeUser(res.data)
      return res
    }
    throw new Error(res.msg || '登录失败')
}

// 退出登录
async function logout(){
    try{
         await LoginOutAPI()
    }catch{

    }
    resetState()
}

// 重置token和用户信息
function resetState(){
    token.value = '',
    userInfo.value = null,
    fetchPromise = null,
    Tool.removeLoginUser()
}
return{
    token,userInfo,isLogin,username,headPic,
    setToken,fetchUserInfo,login,logout,resetState
}
})

