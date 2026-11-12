<template>
    <el-pagination class="page-box" @size-change="handleSizeChange" @current-change="handleCurrentChange" background
        :current-page="params.currentPage" :page-sizes="[5, 10, 20, 30]" :page-size="params.pageSize"
        layout="total, sizes, prev, pager, next" :total="params.total">
    </el-pagination>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

// 1. 接收父组件传进来的参数
const props = defineProps({
    params: {
        type: Object,
        required: true
    }
})

// 2. 定义要发给父组件的事件
const emit = defineEmits(['changePagination'])

// 3. 改变每页条数
const handleSizeChange = (val) => {
    // 注意：这里不能直接修改 props，要把新值传给父组件
    emit('changePagination', {
        currentPage: props.params.currentPage,
        pageSize: val
    })
}

// 4. 改变当前页码
const handleCurrentChange = (val) => {
    emit('changePagination', {
        currentPage: val,
        pageSize: props.params.pageSize
    })
}
</script>

<style>
.page-box {
    margin: 20px auto;
    display: flex;
    justify-content: flex-end;
    /* 让分页靠右显示更好看 */
}
</style>