<!-- 通用表格组件 -->
<script setup>

//  父组件传入
defineProps({
    data: {
        type: 'Array',
        default: () => []
    },
    Loading: {
        type: 'Boolean',
        default: false
    }
})
</script>
<template>
    <el-table :size="small" :data="data" v-loading="Loading" border highligh-current-row v-bind="$attrs">
        <!-- v-bind="$attrs" -->
    </el-table>
</template>


<style scoped></style>