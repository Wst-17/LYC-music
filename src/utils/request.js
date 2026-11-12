import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const service = axios.create({
 baseURL: import.meta.env.VITE_APP_URL, // 你的 /api 前缀
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    
    // 你的后端基本都是 POST 请求，且接收 @RequestBody
    if (token && config.method === 'post') {
      // 确保 config.data 存在
      config.data = config.data || {}
      // 严格按照 UserDTO 的字段名，把 token 塞进去！
      config.data.token = token 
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
      ElMessage.error(res.msg || '登录已过期，请重新登录')
      localStorage.removeItem('token')
      // 跳转到你的登录页路由
      router.push('/login') 
      return Promise.reject(new Error(res.msg))
    }

    // 其他业务错误（如密码错误 -1007）
    ElMessage.error(res.msg || '操作失败')
    return Promise.reject(new Error(res.msg))
  },
  (error) => {
    ElMessage.error('网络异常，请稍后重试')
    return Promise.reject(error)
  }
)

export default service