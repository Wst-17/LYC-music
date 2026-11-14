// 本地存储工具
// 全项目唯一操作localStorage的地方，token的读写删都走这里

const TOKEN_KEY = 'token'

const Tool = {
// 获取token，未登录返回空字符
getLoginUser(){
    return localStorage.getItem(TOKEN_KEY) || ''
},

// 保存token（登录后成功调用）
setLoginUser(token){
 return localStorage.setItem(TOKEN_KEY,token)
},

// 消除token（退出登录）
removeLoginUser(){
    return localStorage.removeItem(TOKEN_KEY)
},

// 是否登录（仅判断本地有没有token，不代表token有效）
hasLogin(){
    return !!Tool.getLoginUser()
}
}
export default Tool

