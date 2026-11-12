import request from '@/utils/request'

// 歌曲数
// 歌曲
export function getMusictotalAPI(){
    return request({
        url:'/admin/music/total',
        method:'post'
    })
}