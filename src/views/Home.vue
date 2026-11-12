<script setup>
import CommonHeader from '@/components/CommonHeader.vue'
import CommonAside from '@/components/CommonAside.vue'
import { UseLayoutStore } from '@/stores/layout'
const layoutStore = UseLayoutStore()
</script>
<template>
    <div class="common-layout">
        <el-container>
            <el-aside :width="layoutStore.IsCollapse ? '64px' : '240px'" transition="">
                <CommonAside />
            </el-aside>
            <el-container>
                <el-header>
                    <CommonHeader />
                </el-header>
                <el-main>
                    <RouterView></RouterView>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>



<style scoped>
.common-layout {
    height: 100vh;
    width: 100vw;
    /* 防止出现滚动条 */
    overflow: hidden;
}

:deep(.el-header) {
    padding: 0;
    border: 1px black solid;
}
</style>