import request from '@/utils/request'

// 歌曲数
// 歌曲
export function getMusictotalAPI(){
    return request({
        url:'/admin/music/total',
        method:'post'
    })
}

// 获取分页音乐数据
export function getMusicListAPI(data){
    return request({
        url:'/admin/music/list',
        method:'post',
        data:data
    })
}
// 上传音乐
export function upLoadMusicAPI(data){
    return request({
        url:'music/upload',
        method:'post',
        data:data
    })
}
// 保存音乐
 export function saveMusicAPI(data){
    return request({
        url:'/admin/music/save',
        method:'post',
        data:data
    })
 }
//  删除音乐
export function removeMuiscAPI(data){
    return request({
        url:'/admin/music/remove',
        method:'post',
        data:data
    })
}
// 获取歌词列表
export function getMusicLyricsListAPI(data){
    return request({
        url:'/admin/lyrics/list',
        method:'post',
        data:data
    })
}
// 保存歌词
 export function saveMusicLyriscAPI(data){
    return request({
        url:'/admin/lyrics/save',
        method:'post',
        data:data
    })
 }
//  删除歌词
 export function removeMusicLyriscAPI(data){
    return request({
        url:'/admin/lyrics/remove',
        method:'post',
        data:data
    })
 }