<script setup>
import { getUserlistAPI, removeUserAPI, saveUserAPI } from '@/api/user'
import { Delete, EditPen, Plus, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'
import { upLoadPhotoAPI } from '@/api/poster'
const baseUrl = import.meta.env.VITE_APP_URL
const searchForm = ref({
    username: '',
    roleId: 0,
})
const tabledata = ref([])
const loading = ref(false)
const pageParams = ref({
    currentPage: 1,
    pageSize: 5,
})
const total = ref(0)
// 弹框
const dialogVisible = ref(false)
const title = ref()
const form = ref({
    id: '',
    username: '',
    password: '',
    phone: '',
    roleId: 1,
    headPic: ''
})
// 获取用户
async function getuserlist() {
    loading.value = true
    try {
        // 严格按照后端的 PageDTO 传参
        const res = await getUserlistAPI({
            page: pageParams.value.currentPage,
            size: pageParams.value.pageSize,
            paging: 1,
            searchEntity: {
                username: searchForm.value.username,
                roleId: searchForm.value.roleId
            }
        })      // 根据你的代码，返回的结果在 res.data 里
        if (res.code === 0) {
            tabledata.value = res.data.list || []
            total.value = res.data.total || 0
        } else {
            ElMessage.error(res.msg || '获取数据失败')
        }
    } catch (error) {
        console.error(error)
        ElMessage.error('请求失败')
    } finally {
        loading.value = false
    }
}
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
// 添加用户
function addUser() {
    dialogVisible.value = true
    title.value = '添加用户信息'
    form.value = {
        id: '',
        username: '',
        password: '',
        phone: '',
        roleId: 1,
        headPic: ''
    }
}
// 删除
async function removeUser(row) {
    ElMessageBox.confirm(`是否要删除${row.username}用户信息`, '系统警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(async () => {
        try {
            // 2. 调用你封装的删除接口，把这一行的数据（包含 ID）传过去
            const res = await removeUserAPI(row)

            // 3. 解析返回结果（兼容你之前的封装逻辑）
            const responseData = res.data || res;

            if (responseData.code === 0) {
                ElMessage.success('删除成功！')
                // 4. 删完之后，重新请求一次列表，刷新表格
                getuserlist()
            } else {
                ElMessage.error(responseData.msg || '删除失败')
            }
        } catch (error) {
            console.error(error)
            ElMessage.error('网络请求出错啦')
        }
    }).catch(() => {
        // 用户点击了“取消”按钮
        ElMessage.warning('已取消删除')
    })
}
// 搜索
function searchUser() {
    pageParams.value.currentPage = 1
    getuserlist()
}
// 编辑用户
function editUser(row) {
    dialogVisible.value = true
    title.value = '添加用户信息'
    form.value = { ...row }
}
// 保存用户
async function saveUser() {
    if (!form.value.username) return ElMessage.warning('请输入用户昵称')
    try {
        const res = await saveUserAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success('保存成功' || res.msg)
            getuserlist()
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
    }
    catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')
    }
}
onMounted(() => { getuserlist() })
</script>
<template>
    <!-- 面包屑 -->
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>用户管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索筛选 -->
    <el-form :model="searchForm" :inline="true">
        <div class="search-form">
            <div class="search">
                <el-form-item label="搜索：" prop="username">
                    <el-input placeholder="请输入用户昵称" v-model="searchForm.username"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-select placeholder="请选择用户角色" style="width:220px;" v-model="searchForm.roleId">
                        <el-option label="全部" :value="0"> </el-option>
                        <el-option label="用户" :value="1"> </el-option>
                        <el-option label="管理员" :value="2"> </el-option>
                    </el-select>
                </el-form-item>
            </div>
            <el-form-item>
                <el-button :icon="Search" type="primary" @click="searchUser">搜索</el-button>
                <el-button :icon="Plus" type="primary" @click="addUser">添加</el-button>
            </el-form-item>
        </div>
    </el-form>
    <!-- 表格 -->
    <el-table border :data="tabledata" v-loading="loading" style="width: 100%;  " height="450px">
        <el-table-column label="用户编号" align="center" width="160" prop="id" />
        <el-table-column label="用户昵称" align="center" width="160" prop="username" />
        <el-table-column label="用户头像" align="center" width="160">
            <template #default="{ row }">
                <el-image :src="filterPhoto(row.headPic)" style="width: 130px; height: 80px; object-fit: cover"
                    :preview-src-list="filterPhotoList(row.coverPhoto)" />
            </template>
        </el-table-column>
        <el-table-column label="手机号码" align="center" width="160" prop="phone" />
        <el-table-column label="所属角色" align="center" width="160">
            <template #default="{ row }">
                {{ row.roleId === 1 ? '普通用户' : (row.roleId === 2 ? '管理员' : '未知') }}
            </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button type="warning" :icon="EditPen" @click="editUser(row)">编辑</el-button>
                <el-button type='danger' :icon="Delete" @click="removeUser(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageParams.currentPage" v-model:page-size="pageParams.pageSize"
        :page-sizes="[5, 10, 15]" background :total="total" layout="total, sizes, prev, pager, next"
        @current-change="getuserlist" @size-change="getuserlist" style="margin-top: 20px; justify-content: flex-end;" />
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="500px">
        <el-form :model="form" label-width="120px">
            <el-form-item label="用户昵称">
                <el-input v-model="form.username" style="width: 300px;" autocomplete="off" placeholder="请输入用户昵称" />
            </el-form-item>
            <el-form-item label="用户密码">
                <el-input v-model="form.password" style="width: 300px;" autocomplete="off" type="password" show-password
                    placeholder="请输入密码" />
            </el-form-item>

            <el-form-item label="用户头像">
                <el-upload class="avatar-uploader" action="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="form.headPic" :src="filterPhoto(form.headPic)" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>

            <el-form-item label="用户手机号">
                <el-input v-model="form.phone" style="width: 300px;" autocomplete="off" placeholder="请输入手机号"
                    maxlength="11" />
            </el-form-item>

            <el-form-item label="用户角色">
                <el-select v-model="form.roleId" placeholder=" 请选择用户角色" style="width: 300px">
                    <el-option label="普通用户" :value="1" />
                    <el-option label="管理员" :value="2" />
                </el-select>
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="saveUser">确 定</el-button>
            </div>
        </template>
    </el-dialog>
</template>


<style scoped>
.breadcrumb {
    margin: 10px;
    font-size: 25px;
}

.search-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.button {
    padding: 10px;
}

.search {
    display: flex;
    padding: 10px;
    gap: 20px;
}

.avatar-uploader :deep(.el-upload) {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader :deep(.el-upload:hover) {
    border-color: var(--el-color-primary);
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 250px;
    height: 150px;
    text-align: center;
    line-height: 150px;
}

.avatar {
    width: 250px;
    height: 160px;
    display: block;
    object-fit: cover;
}
</style>