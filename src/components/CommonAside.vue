<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { UseLayoutStore } from '@/stores/layout';
import { useRoute, useRouter } from 'vue-router';
import { MENUS } from '@/utils/menu';

const layoutStore = UseLayoutStore()
const route = useRoute()
const router = useRouter()
const menus = ref(MENUS)
const activeRouter = ref('')
const openedRouter = ref([])
console.log(menus)
// 提取路径的方法
function subPath(url) {
  if (!url) return ''
  // split(）把字符串按 / 劈开，
  // // 提取最后一段
  // pop()它专门用来删除并返回数组的最后一个元素
  return url.split('/').pop()
}

// 有子菜单和没有子菜单的计算
const noChildren = computed(() => {
  return menus.value.filter(item => !item.children || item.children.length === 0)
})
const hasChildren = computed(() => {
  return menus.value.filter(item => item.children && item.children.length > 0)
})

// 点击跳转
function clickMenu(item) {
  router.push(item.url)
}
// 初始化提亮状态
function inMenus() {
  const currentPath = route.path
  activeRouter.value = subPath(currentPath)
  openedRouter.value = [activeRouter.value]
}
// 监听路由变化，自动更新高亮
watch(() => route.path, (newPath) => {
  activeRouter.value = subPath(newPath)
})
onMounted(() => inMenus())
</script>
<template>
  <el-menu :collapse="layoutStore.IsCollapse" class="el-menu-demo" background-color="#334157" text-color="#fff"
    active-text-color="#fff">
    <div class="logo-box">
      <img class="logo-img" src="../assets/img/logo.png">
    </div>
    <!-- 没有子菜单 -->
    <!-- 渲染无子级菜单 -->
    <el-menu-item v-for="item in noChildren" :key="item.name" :index="subPath(item.url)" @click="clickMenu(item)">
      <el-icon v-if="item.icon">
        <component :is="item.icon"></component>
      </el-icon>
      <template #title>
        <span>{{ item.name }}</span>
      </template>
    </el-menu-item>

    <!-- 渲染有子级菜单 -->
    <el-sub-menu v-for="item in hasChildren" :key="item.name" :index="item.name">
      <template #title>
        <el-icon v-if="item.icon">
          <component :is="item.icon"></component>
        </el-icon>
        <span>{{ item.name }}</span>
      </template>

      <!-- 子菜单项 -->
      <el-menu-item v-for="child in item.children" :key="child.name" :index="subPath(child.url)"
        @click="clickMenu(child)">
        <el-icon v-if="child.icon">
          <component :is="child.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ child.name }}</span>
        </template>
      </el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>


<style scoped>
/* 左侧菜单整体样式 */
.el-menu-demo {
  height: 100vh;
  border-right: none;
  overflow-x: hidden;
}

/* 未折叠时的宽度 */
.el-menu-demo:not(.el-menu--collapse) {
  width: 240px;
}

/* 保证菜单项靠左对齐 */
.el-menu-demo:not(.el-menu--collapse) .el-menu-item,
.el-menu-demo:not(.el-menu--collapse) .el-sub-menu__title {
  text-align: left;
}

/* Logo 区域样式 */
.logo-box {
  height: 60px;
  /* 和顶部 Header 高度保持一致 */
  line-height: 60px;
  color: #9d9d9d;
  font-size: 20px;
  text-align: center;
  padding: 10px 0;
  /* 如果 Logo 太长折叠时会被裁切，可以加个溢出隐藏 */
  overflow: hidden;
}

.logo-img {
  height: 40px;
  /* 保证 Logo 垂直居中 */
  vertical-align: middle;
}

/* 消除菜单项组的默认内边距 */
:deep(.el-menu-item-group__title) {
  padding: 0;
}
</style>