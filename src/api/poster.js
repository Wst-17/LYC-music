import resquest from '/src/utils/request'

// 获取海报数据
export function getPosterListAPI(data){
    return resquest({
url:'/admin/poster/list',
method:'post',
data:data
    })
}