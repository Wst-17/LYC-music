<script setup>
import { getPosterListAPI, removePosterAPI, savePostAPI, upLoadPhotoAPI } from '@/api/poster'
import { Delete, EditPen, Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'

const baseUrl = import.meta.env.VITE_APP_URL
// 列表数据
const tableData = ref([])
const loading = ref(false)
const total = ref(0)
const title = ref()
const pageParams = ref({
    currentPage: 1,
    pagesize: 5,
})
const searchEntity = ref()
// 弹窗数据
const dialogVisible = ref(false)
const form = ref({
    id: '',
    sort: 0,
    photo: ''
})
// 模拟原来 filters 的函数，用于拼接图片地址
const filterPhoto = (img) => {
    if (!img) return ''
    return `${baseUrl}/photo/view?filename=${img}`
}
const filterPhotoList = (img) => {
    if (!img) return []
    return [`${baseUrl}/photo/view?filename=${img}`]
}
// 获取海报数据
async function getPoster() {
    loading.value = true
    try {
        let params = {
            page: pageParams.currentPage,
            size: pageParams.pagesize,
            searchEntity: {}

        }
        const res = await getPosterListAPI(params)
        if (res.code === 0) {
            tableData.value = res.data.list || []
            total.value = res.data.total || 0
        }
        else {
            ElMessage.error(res.msg || '获取数据失败')
        }
    } catch (error) {
        console.error(error || '请求失败')
    } finally {
        loading.value = false
    }
}
// 删除
function deteleposter(row) {
    if (!row) return
    ElMessageBox.confirm('确定要删除该用户', '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(async () => {
        try {
            const res = await removePosterAPI(row)
            if (res.code === 0) {
                ElMessage.success(res.msg)
                getPoster()
            } else {
                ElMessage.error('删除失败')
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => {
        ElMessage.warning('已取消删除')
    })
}
// 编辑海报数据
// Object.assign是JavaScript原生的用来合并（拷贝）对象的属性
async function editPoster(row) {
    // Object.assign(form, row)
    form.value = { ...row }
    dialogVisible.value = true
    title.value = '编辑海报'

}
// 保存海报
async function savePoster() {
    if (!form.value.photo) {
        ElMessage.warning('请上传海报照片')
    }
    try {
        const res = await savePostAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success(res.msg || '操作成功')
            getPoster()
        } else {
            ElMessage.error(res.msg || '操作失败')
        }
    } catch (error) {
        console.error(error)
    }
}
// 添加海报
function addPoster() {
    dialogVisible.value = true
    title.value = '添加海报'
    // Object.assign(form, {
    //     id: '',
    //     sort: 1,
    //     photo: ''
    // })
    form.value = {
        id: '',
        sort: 1,
        photo: ''
    }
}
// 分页点击
const handlePageChange = (page) => {
    // page 就是用户点击的新页码（比如 2）
    pageParams.value.currentPage = page
    // 拿着新的页码，重新发起请求获取第二页的数据
    getPoster()
}
// 上传
async function uploadFile(options) {
    // 浏览器原生提供的内置对象， 专门用来表单数据构建，尤其是为了文件上传而生。
    const formdata = new FormData()
    // 塞文件（options.file 是 el-upload 传给你的文件对象）
    formdata.append('photo', options.file)
    try {
        const res = await upLoadPhotoAPI(formdata, { headers: { 'Content-Type': 'multipart/form-data' } })
        if (res.code === 0) {
            form.value.photo = res.data
            options.onSuccess(res)
            ElMessage.success('图片上传成功')
        } else {
            options.onError(res)
            ElMessage.error('图片上传失败' || res.msg)
        }
    } catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')
    }
}
onMounted(() => getPoster())
</script>
<template>
    <!-- 面包屑 -->
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>海报管理</el-breadcrumb-item>
    </el-breadcrumb>
    <el-button :model="searchEntity" type="primary" :icon="Plus" class="button" @click="addPoster()">添加</el-button>
    <!-- 列表 -->
    <el-table border style="width: 100%;" height="450" :data="tableData" v-loading="loading" highlight-current-row>
        <el-table-column width="120" label="海报编号" align="center" prop="id">
        </el-table-column>
        <el-table-column width="500" label="海报图片" align="center">
            <template #default="{ row }">
                <img :src="filterPhoto(row.photo)" :preview-src-list="filterPhotoList(row.photo)"
                    style="width: 475px;height: 100px; object-fit: cover;">
            </template>
        </el-table-column>
        <el-table-column width="120" label="海报降序" align="center" prop="sort">
        </el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button :icon="EditPen" type="warning" @click="editPoster(row)">编辑</el-button>
                <el-button :icon="Delete" type="danger" @click="deteleposter(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination background layout="total,sizes, prev, pager, next" v-model:current-page="pageParams.currentPage"
        v-model:page-size="pageParams.pagesize" :page-sizes="[5, 10, 15]" :total="total"
        @current-change="handlePageChange" class="pagination" style="margin-top: 20px; justify-content: flex-end;" />
    <el-dialog :title="title" v-model="dialogVisible" class="dialog">
        <el-form :model="form">
            <el-form-item label="海报图片" label-width="120px">
                <!-- 上传海报 -->
                <el-upload class="avatar-uploader" action="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="form.photo" :src="filterPhoto(form.photo)" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="海报排序" label-width="120px">
                <el-input-number v-model="form.sort" :precision="0" :min="0" :max="100"></el-input-number>
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="savePoster">确 定</el-button>
            </div>
        </template>
    </el-dialog>
</template>


<style scoped>
.breadcrumb {
    margin: 10px;
    font-size: 25px;
}

.button {
    margin: 20px 0;
    width: 100px;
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
}
</style>