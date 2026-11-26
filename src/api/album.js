// 首页接口
import request from '/src/utils/request'

// 专辑总数
export function getAlbumtotalAPI(){
    return request({
        url:'/admin/album/total',
        method:'post'
    })
}
// 获取专辑总数
export function getAlbumAllAPI(){
    return request({
        url:'/admin/album/all',
        method:'post'
    })
}
// 获取分页专辑数据
export function getAlbumListAPI(data){
     return request({
        url:'/admin/album/list',
        method:'post',
        data:data
    })
}
// 获取专辑分类总数据
export function getAlbumCategoryAllAPI(){
     return request({
        url:'/admin/album/category/all',
        method:'post',
    })
}
// 保存专辑数据
export function saveAlbumAPI(data){
     return request({
        url:'/admin/album/save',
        method:'post',
        data:data
    })
}
// 删除专辑
export function removeAlbumAPI(data){
     return request({
        url:'/admin/album/remove',
        method:'post',
        data:data
    })
}
// 获取分页专辑分类
export function getAlbumCatagoryListAPI(data){
     return request({
        url:'/admin/album/category/list',
        method:'post',
        data:data
    })
}
// 删除专辑分类
export function removeAlbumCatagoryAPI(data){
     return request({
        url:'/admin/album/category/remove',
        method:'post',
        data:data
    })
}
// 保存专辑分类
export function saveAlbumCatagoryAPI(data){
     return request({
        url:'/admin/album/category/save',
        method:'post',
        data:data
    })
}