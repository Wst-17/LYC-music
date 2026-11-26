<script setup>
import { getAlbumCategoryAllAPI, getAlbumListAPI, removeAlbumAPI, saveAlbumAPI } from '@/api/album'
import { getSingerAllAPI } from '@/api/singer'
import { Delete, EditPen, Plus, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'
import { upLoadPhotoAPI } from '@/api/poster'
const baseUrl = import.meta.env.VITE_APP_URL
const searchForm = ref({
    name: ''
})
const pageParams = ref({
    currentpage: 1,
    pagesize: 5,
})
const total = ref(0)
const tableData = ref()
const loading = ref(false)
// 歌手/专辑分类
const singerList = ref()
const AlbumList = ref()
// 弹框数据
const title = ref()
const dialogVisible = ref(false)
const form = ref({
    id: '',
    name: '',
    coverPhoto: '',
    singerId: '',
    albumCategoryId: ''
})
// 图片处理
const filterPhoto = (img) => {
    if (!img) return ''
    if (img.startsWith('http://') || img.startsWith('https://')) return img
    return `${baseUrl}/photo/view?filename=${img}`
}
const filterPhotoList = (img) => {
    if (!img) return []
    if (img.startsWith('http://') || img.startsWith('https://')) return [img]
    return [`${baseUrl}/photo/view?filename=${img}`]
}
// 获取专辑列表
async function getAblumList() {
    loading.value = true
    try {
        const data = {
            page: pageParams.value.currentpage,
            size: pageParams.value.pagesize,
            searchEntity: searchForm.value
        }
        const res = await getAlbumListAPI(data)
        if (res.code === 0) {
            tableData.value = res.data.list
            total.value = res.data.total
        } else {
            ElMessage.error(res.msg || '获取数据失败')
        }
    } catch (error) {
        console.error(error)
    } finally {
        loading.value = false
    }
}
// 分页
function changePagination(page) {
    pageParams.value.currentpage = page
    getAblumList()
}
// 搜索
function searchAblum() {
    pageParams.value.currentpage = 1
    getAblumList()
}

// 添加专辑
function addAlbum() {
    title.value = '添加专辑'
    dialogVisible.value = true
    form.value = {
        id: '',
        name: '',
        coverPhoto: '',
        singerId: '',
        albumCategoryId: ''
    }
}
// ------获取专辑分类/歌手数据
async function getAblumCategoryall() {
    try {
        const res = await getAlbumCategoryAllAPI()
        if (res.code === 0) {
            AlbumList.value = res.data
        }
    } catch (error) {
        console.error(error)
    }
}
async function getSingerall() {
    try {
        const res = await getSingerAllAPI()
        if (res.code === 0) {
            singerList.value = res.data
        }
    } catch (error) {
        console.error(error)
    }
}
// 上传
async function uploadFile(options) {
    const formData = new FormData()
    formData.append('photo', options.file)
    try {
        const res = await upLoadPhotoAPI(formData, { Headers: { 'Content-Type': 'multipart/form-data' } })
        if (res.code === 0) {
            form.value.coverPhoto = res.data
            options.onSuccess(res)
            ElMessage.success('上传成功' || res.msg)
        } else {
            options.onError(res)
            ElMessage.error('上传失败' || res.msg)
        }
    }
    catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')
    }
}
// 保存专辑
async function saveAblum() {
    if (!form.value.name) return ElMessage.warning('请输入专辑名称')
    try {
        const res = await saveAlbumAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success('保存成功' || res.msg)
            getAblumList()
        } else {
            ElMessage.error('保存失败' || res.msg)
        }
    } catch (error) {
        console.error(error)
    }
}
// 编辑专辑
function editAlbum(row) {
    dialogVisible.value = true
    title.value = '编辑专辑'
    form.value = { ...row }
}
// 删除专辑
async function deleteAlbum(row) {
    ElMessageBox.confirm(`确定要删除${row.name}专辑吗？`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeAlbumAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getAblumList()
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => { })
}
onMounted(() => {
    getAblumList()
    getAblumCategoryall()
    getSingerall()
})
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>专辑管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索框 -->
    <el-form :model="searchForm" class="form-search" :inline="true">
        <el-form-item label="搜索：" prop="name">
            <el-input placeholder="请输入专辑名称" v-model="searchForm.name" style="width: 250px;">
            </el-input>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" :icon="Search" @click="searchAblum">搜索</el-button>
            <el-button type="primary" :icon="Plus" @click="addAlbum">添加</el-button>
        </el-form-item>
    </el-form>
    <el-table border :data="tableData" width="100%" height="450px" v-loading="loading">
        <el-table-column label="专辑编号" align="center" width="120px" prop="id"></el-table-column>
        <el-table-column label="专辑封面" align="center" width="180px">
            <template #default="{ row }">
                <img :src="filterPhoto(row.coverPhoto)" alt="" style="width: 150px; height: 80px; object-fit: cover"
                    :preview-src-list="filterPhotoList(row.coverPhoto)">
            </template>
        </el-table-column>
        <el-table-column label="专辑名称" align="center" width="150px" prop="name"></el-table-column>
        <el-table-column label="专辑所属歌手" align="center" width="150px" prop="singerName"></el-table-column>
        <el-table-column label="专辑所属分类" align="center" width="150px">
            <template #default="{ row }">{{ row.albumCategoryDTO?.name }}</template>
        </el-table-column>
        <el-table-column label="发布时间" align="center" width="150px" prop="createTime"></el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button type="warning" :icon="EditPen" @click="editAlbum(row)">编辑</el-button>
                <el-button type="danger" :icon="Delete" @click="deleteAlbum(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination v-model:current-page="pageParams.currentpage" v-model:page-size="pageParams.pagesize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination" :pager-count="5"
        style="margin-top: 20px; justify-content: flex-end;" />
    <!-- 添加/编辑专辑 -->
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="500px">
        <el-form :model="form">
            <el-form-item label="专辑名称" prop="name">
                <el-input placeholder="请输入专辑名称" autocomplete="off" style="width: 200px;" v-model="form.name"></el-input>
            </el-form-item>
            <el-form-item label="专辑封面">
                <el-upload class="avatar-uploader" active="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="form.coverPhoto" :src="filterPhoto(form.coverPhoto)" alt="" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="所属分类">
                <el-select placeholder="请选择分类" style="width: 200px;" v-model="form.albumCategoryId">
                    <el-option v-for="item in AlbumList" :key="item.id" :value="item.id" :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="所属歌手">
                <el-select placeholder="请选择歌手" style="width: 200px;" v-model="form.singerId">
                    <el-option v-for="item in singerList" :key="item.id" :value="item.id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="saveAblum">确定</el-button>
        </template>
    </el-dialog>
</template>


<style scoped>
.breadcrumb {
    margin: 10px;
    font-size: 25px;
}

.form-search {
    margin-top: 20px;
    margin-left: 10px;
}

.avatar-uploader {
    border: 1px solid #8c939d;
    width: 250px;
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 250px;
    /* 宽度，和图片保持一致 */
    height: 150px;
    /* 高度，如果你想做成你那种 475x100 的长条，改这里 */
    text-align: center;
    line-height: 200px;
    /* 让加号垂直居中 */
}

.avatar {
    width: 250px;
    height: 160px;
    object-fit: cover;
}
</style>