<script setup>
import { upLoadPhotoAPI } from '@/api/poster';
import { getSingerListAPI, removeSingerAPI, saveSingerAPI } from '@/api/singer';
import { Plus, Search } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted, ref } from 'vue'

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

// 弹窗
const dialogVisible = ref(false)
const title = ref()
const form = ref({
    id: '',
    name: '',
    nation: '',
    headPic: '',
    birthday: '',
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
// 获取分页歌手
async function getSingerList() {
    loading.value = true
    try {
        const data = {
            page: pageParams.value.currentpage,
            size: pageParams.value.pagesize,
            searchEntity: searchForm.value
        }
        const res = await getSingerListAPI(data)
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
    getSingerList()
}
// 搜索
function searchSinger() {
    pageParams.value.currentpage = 1
    getSingerList()
}
// 添加歌手
function addSinger() {
    dialogVisible.value = true
    title.value = '添加歌手信息'
    form.value = {
        id: '',
        name: '',
        nation: '',
        headPic: '',
        birthday: '',
    }
}
// 编辑歌手
function editSinger(row) {
    dialogVisible.value = true
    title.value = '编辑歌手信息'
    form.value = { ...row }
}
// 保存歌手
async function saveSinger() {
    if (!form.value.name) return ElMessage.warning('请输入歌手名称')
    try {
        const res = await saveSingerAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success('保存成功' || res.msg)
            getSingerList()
        } else {
            ElMessage.error('保存失败' || res.msg)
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
            form.value.headPic = res.data
            options.onSuccess(res)
            ElMessage.success('上传成功' || res.msg)
        } else {
            options.onError(res)
            ElMessage.error('上传失败' || res.msg)
        }
    } catch (error) {
        options.onError(error)
        ElMessage.error('上传失败')
    }
}
// 删除歌手
function deleteSinger(row) {
    ElMessageBox.confirm(`确定删除${row.name}歌手？`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeSingerAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getSingerList()
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => { })
}

onMounted(() => {
    getSingerList()
})
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>歌手管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索框 -->
    <el-form :model="searchForm" class="form-search" :inline="true">
        <el-form-item label="搜索：" prop="name">
            <el-input placeholder="请输入歌手名称" v-model="searchForm.name" style="width: 250px;">
            </el-input>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" :icon="Search" @click="searchSinger">搜索</el-button>
            <el-button type="primary" :icon="Plus" @click="addSinger">添加</el-button>
        </el-form-item>
        <el-table border :data="tableData" width="100%" height="450px" v-loading="loading">
            <el-table-column label="歌手编号" align="center" width="120px" prop="id"></el-table-column>
            <el-table-column label="歌手头像" align="center" width="180px">
                <template #default="{ row }">
                    <img :src="filterPhoto(row.headPic)" alt="" style="width: 150px; height: 80px; object-fit: cover"
                        :preview-src-list="filterPhotoList(row.headPic)">
                </template>
            </el-table-column>
            <el-table-column label="歌手名称" align="center" width="150px" prop="name"></el-table-column>
            <el-table-column label="歌手国家" align="center" width="150px" prop="nation"></el-table-column>
            <el-table-column label="歌手生日" align="center" width="150px" prop="birthday">
            </el-table-column>
            <el-table-column label="浏览量" align="center" width="150px" prop="viewNum"></el-table-column>
            <el-table-column label="操作" align="center">
                <template #default="{ row }">
                    <el-button type="warning" :icon="EditPen" @click="editSinger(row)">编辑</el-button>
                    <el-button type="danger" :icon="Delete" @click="deleteSinger(row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
    </el-form>
    <!-- 分页 -->
    <el-pagination v-model:current-page="pageParams.currentpage" v-model:page-size="pageParams.pagesize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination" :pager-count="5"
        style="margin-top: 20px; justify-content: flex-end;" />
    <!-- 添加/编辑歌手 -->
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="500px">
        <el-form :model="form">
            <el-form-item label="歌手名称" prop="name">
                <el-input placeholder="请输入歌手名称" autocomplete="off" style="width: 200px;" v-model="form.name"></el-input>
            </el-form-item>
            <el-form-item label="专辑封面">
                <el-upload class="avatar-uploader" active="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="form.headPic" :src="filterPhoto(form.headPic)" alt="" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="歌手国家" prop="nation">
                <el-input placeholder="请输入歌手国籍" autocomplete="off" style="width: 200px;"
                    v-model="form.nation"></el-input>
            </el-form-item>
            <el-form-item label="歌手生日">
                <el-date-picker v-model="form.birthday" type="date" value-format="YYYY-MM-DD" placeholder="请选择日期"
                    style="width: 200px" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="saveSinger">确定</el-button>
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
    height: 150px;
}
</style>