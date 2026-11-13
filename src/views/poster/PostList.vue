<script setup>
import { Delete, EditPen, Plus } from '@element-plus/icons-vue'
import { ref } from 'vue'

// 列表数据
const tableData = ref([])
const loading = ref(false)
const total = ref(0)
const pageParams = ref({
    currentPage: 1,
    pagesize: 5,
})




</script>
<template>
    <!-- 面包屑 -->
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>海报管理</el-breadcrumb-item>
    </el-breadcrumb>
    <el-button type="primary" :icon="Plus" class="button">添加</el-button>
    <!-- 列表 -->
    <el-table border style="width: 100%;">
        <el-table-column width="120" label="海报编号" align="center">
        </el-table-column>
        <el-table-column width="500" label="海报图片" align="center">
        </el-table-column>
        <el-table-column width="120" label="海报降序" align="center">
        </el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button :icon="EditPen" type="warning">编辑</el-button>
                <el-button :icon="Delete" type="danger">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination :total="10" layout="prev ,pager,next"></el-pagination>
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
</style>