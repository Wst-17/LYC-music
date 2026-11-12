import request from '/src/utils/request'

// 专辑总数
export function getSingertotalAPI(){
    return request({
        url:'/admin/singer/total',
        method:'post'
    })
}