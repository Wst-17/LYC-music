import request from '/src/utils/request'

// 歌单总数
export function getMusicMenutotalAPI(){
    return request({
        url:'/admin/music/menu/total',
        method:'post'
    })
}
// 获取分页歌单数据
export function getMusicMenuAPI(data){
    return request({
        url:'/admin/music/menu/list',
        method:'post',
        data:data
    })
}
// 获取音乐总数
export function GetMusicAllAPI(){
    return request({
        url:'/admin/music/all',
        method:'post'
    })
}
// 保存歌单数据
export function saveMusicmenuAPI(data){
    return request({
        url:'/admin/music/menu/save',
        method:'post',
        data:data
    })
}
// 删除歌单
export function removeMusicMenuAPI(data){
    return request({
        url:'admin/music/menu/remove',
        method:'post',
        data:data
    })
}
// 通过歌单id获取音乐数据
export function getByMusicMenuIdAPI(data){
    return request({
        url:'/admin/music/getByMusicMenuId',
        method:'post',
        data:data
    })
}
// 移除歌单详情数据
export function removeMenuItemAPI(data){
    return request({
        url:'admin/music/menu/removeItem',
        method:'post',
        data:data
    })
}
// 添加音乐到歌单
export function addMusicToMenuAPI(data){
    return request({
        url:'admin/music/menu/add',
        method:'post',
        data:data
    })
}