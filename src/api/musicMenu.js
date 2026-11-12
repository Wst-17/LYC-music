import request from '/src/utils/request'

// 歌单总数
export function getMusicMenutotalAPI(){
    return request({
        url:'/admin/music/menu/total',
        method:'post'
    })
}