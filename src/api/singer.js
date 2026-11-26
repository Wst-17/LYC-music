import request from '/src/utils/request'

// 专辑总数
export function getSingertotalAPI(){
    return request({
        url:'/admin/singer/total',
        method:'post'
    })
}
// 歌手所有数据
export function getSingerAllAPI(){
    return request({
        url:'/admin/singer/all',
        method:'post'
    })
}
// 获取分页歌手数据
export function getSingerListAPI(data){
    return request({
        url:'/admin/singer/list',
        method:'post',
        data:data
    })
}
// 保存歌手
export function saveSingerAPI(data){
    return request({
        url:'/admin/singer/save',
        method:'post',
        data:data
    })
}
// 删除
export function removeSingerAPI(data){
    return request({
        url:'/admin/singer/remove',
        method:'post',
        data:data
    })
}