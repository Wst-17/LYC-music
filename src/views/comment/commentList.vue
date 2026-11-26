<script setup>
import { getCommentListAPI, removeCommentAPI } from '@/api/comment';
import { Delete, Search } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted, ref } from 'vue'

const searchForm = ref({
    content: ''
})
const tableData = ref()
const loading = ref(false)
const pageParams = ref({
    currentPage: 1,
    pageSize: 5,
})
const total = ref(0)


// 获取分页评论
async function getCommentList() {
    loading.value = true
    try {
        const data = {
            page: pageParams.value.currentPage,
            size: pageParams.value.pageSize,
            searchEntity: searchForm.value
        }
        const res = await getCommentListAPI(data)
        if (res.code === 0) {
            tableData.value = res.data.list
            total.value = res.data.total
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
// 分页
function changePagination(page) {
    pageParams.value.currentPage = page
    getCommentList()
}
// 搜索
function searchComment() {
    pageParams.value.currentPage = 1
    getCommentList()
}
// 删除
function deleteComment(row) {
    ElMessageBox.confirm(`确定删除${row.content} 评论`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeCommentAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getCommentList()
            } else {
                ElMessage.error('删除失败' || res.msg)
            }
        } catch (error) {
            console.log(error)
        }
    }).catch(() => { })

}

onMounted(() => getCommentList())
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>评论管理</el-breadcrumb-item>
    </el-breadcrumb>

    <el-form :model="searchForm" :inline="true" class="form-search">
        <el-form-item label="搜索：" prop="content">
            <el-input placeholder="输入评论内容" v-model="searchForm.content" style="width: 200px;"></el-input>
        </el-form-item>
        <el-form-item>
            <el-button :icon="Search" type="primary" @click="searchComment">搜索</el-button>
        </el-form-item>
    </el-form>
    <!-- 列表 -->
    <el-table :data="tableData" v-loading="loading" border style="width: 100%;  " height="450px">
        <el-table-column label="评论编号" width="120px" align="center" prop="id" />
        <el-table-column label="评论所属用户" width="150px" align="center" prop="userDTO.username" />
        <el-table-column label="评论内容" width="300px" align="center" prop="content" />
        <el-table-column label="评论所属音乐" width="160px" align="center" prop="musicDTO.name" />
        <el-table-column label="发布时间" width="160px" align="center" prop="createTime" />
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button type="danger" :icon="Delete" @click="deleteComment(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageParams.currentPage" v-model:page-size="pageParams.pageSize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination" :pager-count="5"
        style="margin-top: 20px; justify-content: flex-end;" />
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