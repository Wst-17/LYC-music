<script setup>
import { onMounted } from 'vue'
import { UseLayoutStore } from '@/stores/layout';
import imgShowUrl from '@/assets/img/show.png'
import imgCloseUrl from '@/assets/img/sq.png'
import { LoginOutAPI } from '@/api/user';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
const router = useRouter()
const layoutStore = UseLayoutStore()
// 读取：layoutStore.isCollapse
// 切换：layoutStore.toggle()
const imgshow = imgShowUrl
const imgclose = imgCloseUrl
const userStore = useUserStore()

const loginuser = userStore.userInfo

onMounted(() => {
  if (!userStore.userInfo) {
    userStore.fetchUserInfo()
  }
})
async function logout() {
  try {
    const res = await LoginOutAPI()
    if (res.code === 0) {
      userStore.resetState()
      ElMessage.success('退出成功' || res.mgs)
      router.push("/login")
    }
  } catch (err) {
    console.error(err)
  }
}
const filterPhoto = (img) => {
  if (!img) return ''
  // 如果是 http 或 https 开头的完整图片链接，直接返回
  if (img.startsWith('http://') || img.startsWith('https://')) {
    return img
  }
  // 否则才拼成后端的下载路径
  return `${import.meta.env.VITE_APP_URL}/photo/view?filename=${img}`
}
</script>
<template>
  <el-menu :ellipsis="false" class="el-menu-demo" mode="horizontal" background-color="#334157" text-color="#fff"
    active-text-color="#fff">
    <el-button class="button-img" @click="layoutStore.toggle()">
      <img class="show-ing" :src="layoutStore.IsCollapse ? imgclose : imgshow">
    </el-button>
    <el-sub-menu index="2" class="submenu">
      <template #title>
        <img :src="filterPhoto(loginuser.headPic)" class="user" />
        <span style="padding-left: 10px">{{ loginuser.username || '管理员' }}</span>
      </template>
      <el-menu-item index="2-1" @click="logout">退出登录</el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>


<style scoped>
/* 让整个菜单栏变成 flex 布局，两端对齐 */
.el-menu-demo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  /* 左右留点空隙 */
}

/* 左侧按钮组 */
.left-box {
  display: flex;
  align-items: center;
}

/* 右侧用户信息组 */
.submenu {
  margin-left: auto;
  /* 核心魔法：自动把元素推到最右边 */
}

.button-img {
  height: 60px;
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  /* 让里面的图片居中 */
  align-items: center;
}

.user {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

:deep(.el-sub-menu__title) {
  display: flex;
  align-items: center;
}
</style>