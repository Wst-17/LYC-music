// 首页接口
import request from '/src/utils/request'

// 专辑总数
export function getAlbumtotalAPI(){
    return request({
        url:'/admin/album/total',
        method:'post'
    })
}