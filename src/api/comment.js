import request from '@/utils/request'

export function getCommentListAPI(data){
    return request({
        url:'admin/comment/list',
        method:'post',
        data:data
    })
}
// 删除
export function removeCommentAPI(data){
    return request({
        url:'admin/comment/remove',
        method:'post',
        data:data
    })
}