<script setup>
import { getAlbumCatagoryListAPI, removeAlbumCatagoryAPI, saveAlbumCatagoryAPI } from '@/api/album';
import { Delete, EditPen, Plus, Search } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted, ref } from 'vue'

const searchForm = ref({
    name: ''
})
const tableData = ref()
const loading = ref(false)
const title = ref()
const total = ref()
const pageParams = ref({
    currentpage: 1,
    pagesize: 5,
})
// 弹窗
const dialogVisible = ref(false)
const form = ref({
    id: '',
    name: '',
    sort: ''
})
// 获取分页专辑分类
async function getAlbumCategoryList() {
    loading.value = true
    try {
        const data = {
            page: pageParams.value.currentpage,
            size: pageParams.value.pagesize,
            searchEntity: searchForm.value
        }
        const res = await getAlbumCatagoryListAPI(data)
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
    getAlbumCategoryList()
}
// 搜索
function searchAblumCategory() {
    pageParams.value.currentpage = 1
    getAlbumCategoryList()
}
// 添加专辑分类
function addAlbumCategory() {
    dialogVisible.value = true
    title.value = '添加专辑分类'
    form.value = {
        id: '',
        name: '',
        sort: ''
    }
}
// 编辑专辑分类
function editAlbumCategory(row) {
    dialogVisible.value = true
    title.value = '添加专辑分类'
    form.value = { ...row }
}
// 删除专辑分类
async function deleteAlbumCategory(row) {
    ElMessageBox.confirm(`确定删除${row.name}专辑分类`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeAlbumCatagoryAPI(row)
            if (res.code === 0) {

                ElMessage.success('删除成功' || res.msg)
                getAlbumCategoryList()
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => { })
}
// 保存专辑分类
async function saveAlbumCategory() {
    if (!form.value.name) return ElMessage.warning('请输入专辑分类名称')
    try {
        const res = await saveAlbumCatagoryAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success('保存成功' || res.msg)
            getAlbumCategoryList()
        } else {
            ElMessage.error('保存失败' || res.msg)
        }
    } catch (error) {
        console.error(error)
    }
}
onMounted(() => getAlbumCategoryList())
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>分类管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索框 -->
    <el-form :model="searchForm" class="form-search" :inline="true">
        <el-form-item label="搜索：" prop="name">
            <el-input placeholder="请输入专辑分类名称" v-model="searchForm.name" style="width: 250px;">
            </el-input>
        </el-form-item>
        <el-form-item><el-button type="primary" :icon="Search" @click="searchAblumCategory">搜索</el-button>
            <el-button type="primary" :icon="Plus" @click="addAlbumCategory">添加</el-button></el-form-item>
    </el-form>
    <!-- 列表 -->
    <el-table border :data="tableData" width="100%" height="450px" v-loading="loading">
        <el-table-column label="专辑分类编号" width="220px" align="center" prop="id"></el-table-column>
        <el-table-column label="专辑分类名称" width="220px" align="center" prop="name"></el-table-column>
        <el-table-column label="专辑分类排序" width="220px" align="center" prop="sort"></el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button type="warning" :icon="EditPen" @click="editAlbumCategory(row)">编辑</el-button>
                <el-button type="danger" :icon="Delete" @click="deleteAlbumCategory(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination v-model:current-page="pageParams.currentpage" v-model:page-size="pageParams.pagesize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination" :pager-count="5"
        style="margin-top: 20px; justify-content: flex-end;" />
    <!-- 修改/添加页面 -->
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="500px">
        <el-form :model="form">
            <el-form-item label="专辑分类名称" label-width="120px">
                <el-input v-model="form.name" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="专辑分类排序" label-width="120px">
                <el-input v-model="form.sort" autocomplete="off"></el-input>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="saveAlbumCategory">确定</el-button>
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
</style>