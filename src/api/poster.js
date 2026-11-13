import resquest from '/src/utils/request'

// 获取海报数据
export function getPosterListAPI(data){
    return resquest({
url:'/admin/poster/list',
method:'post',
data:data
    })
}
// 删除海报数据
export function removePosterAPI(data){
    return resquest({
        url:'/admin/poster/remove',
        method:'post',
        data:data
    })
}
// 修改/保存海报
export function savePostAPI(data){
    return resquest({
        url:'/admin/poster/save',
        method:'post',
        data:data

    })
}
// 上传图片
export function upLoadPhotoAPI(data){
    return resquest({
        url:'photo/upload',
        method:'post',
        data:data
    })
}