import axios from 'axios'
import { ElMessage } from 'element-plus'
import Tool from './tool'
const service = axios.create({
 baseURL: import.meta.env.VITE_APP_URL, // 你的 /api 前缀
  timeout: 10000
})
// ===== 未登录处理：回调注册，不 import router =====
let onUnauthorized = null
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn
}

// 防重复弹窗
let unauthorizedLock = false
function handleUnauthorized(msg) {
  if (unauthorizedLock) return
  unauthorizedLock = true
  ElMessage.error(msg || '登录已过期，请重新登录')
  Tool.removeLoginUser()
  // && 的特性：左边为假时，右边根本不执行。
  onUnauthorized && onUnauthorized()
  // 等价于if (onUnauthorized) {
//   onUnauthorized()
// }
  setTimeout(() => { unauthorizedLock = false }, 2000)
}

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('token')
    const token = Tool.getLoginUser()
    
    // 你的后端基本都是 POST 请求，且接收 @RequestBody
    if (token && config.method === 'post') {
      if(config.data instanceof FormData){
        config.headers.token = token
      }
      else{
        // 确保 config.data 存在
      config.data = config.data || {}
      // 严格按照 UserDTO 的字段名，把 token 塞进去！
      config.data.token = token 
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data

    // 0 代表成功
    if (res.code === 0) {
      return res 
    } 
    
    // -6 代表未登录/会话失效（对应的就是 UserDTO 里的 token 校验没通过）
    if (res.code === -6) {
      handleUnauthorized(res.msg)
      // ElMessage.error(res.msg || '登录已过期，请重新登录')
      // // localStorage.removeItem('token')
      // Tool.removeLoginUser()
      // // 跳转到你的登录页路由
      // router.push('/login') 
      return Promise.reject(new Error(res.msg))
    }

    // 其他业务错误（如密码错误 -1007）
    ElMessage.error(res.msg || '操作失败')
    return Promise.reject(new Error(res.msg))
  },
  (error) => {
    const status = error.response?.status
  if (status === 401) {
    handleUnauthorized('登录已过期，请重新登录')   // ← 跳登录
  } else {
    ElMessage.error('网络异常，请稍后重试')
  }
  return Promise.reject(error)
  }
)

export default service