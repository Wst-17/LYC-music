import request from '@/utils/request'

// 封装获取验证码的API
export function getCaptchaAPI() {
  return request({
    url: '/captcha/generate_captcha',
    method: 'post',
  })
}
// 封装登录API
export function loginAPI(data) {
  return request({
    url: '/admin/user/login',
    method: 'post',
    data: data,
  })
}

// 封装登录用户信息
export function getLoginUserAPI() {
  return request({
    url: '/admin/user/getLoginUser',
    method: 'post',
  })
}
// 退出登录
export function LoginOutAPI() {
  return request({
    url: '/admin/user/logout',
    method: 'post',
  })
}
// 获取用户信息
export function getUserlistAPI(data) {
  return request({
    url: '/admin/user/list',
    method: 'post',
    data: data,
  })
}
// 删除用户信息
export function removeUserAPI(data) {
  return request({
    url: '/admin/user/remove',
    method: 'post',
    data: data,
  })
}
//  添加用户信息(添加/修改)
export function saveUserAPI(data){
    return request({
        url:'/admin/user/save',
        method:'post',
        data:data
    })
}
// 获取用户总数据
export function getUserAllAPI(){
  return request({
   url:'admin/user/all',
   method:'post',
   
  })
}