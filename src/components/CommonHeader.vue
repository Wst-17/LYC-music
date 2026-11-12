<script setup>
import { onMounted, ref } from 'vue'
import { UseLayoutStore } from '@/stores/layout';
import imgShowUrl from '@/assets/img/show.png'
import imgCloseUrl from '@/assets/img/sq.png'
import { getLoginUserAPI, LoginOutAPI } from '@/api/user';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

const router = useRouter()
const layoutStore = UseLayoutStore()
// 读取：layoutStore.isCollapse
// 切换：layoutStore.toggle()
const imgshow = imgShowUrl
const imgclose = imgCloseUrl
const loginUser = ref({
  headPic: '',
  username: ''
})
onMounted(() => getLoginUser())

async function getLoginUser() {

  try {
    const res = await getLoginUserAPI()
    if (res.code === 0) {
      if (res.data) {
        loginUser.value = res.data
      } else {
        ElMessage.error(res.msg || '请先登录')
        router.push("/login")
      }
    }
  } catch (err) {
    console.error('获取用户信息失败', err)
  }
}
async function logout() {
  try {
    const res = await LoginOutAPI()
    if (res.code === 0) {
      localStorage.removeItem('token')
      ElMessage.success('退出成功' || res.mgs)
      router.push("/login")
    }
  } catch (err) {
    console.error(err)
  }
}
const filterPhoto = (img) => {
  if (!img) return ''
  return import.meta.env.VITE_APP_URL + "/photo/view?filename=" + img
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
        <span class="el-dropdown-link">
          <img :src="filterPhoto(loginUser.headPic)" class="user" />
        </span>
        <span style="padding-left: 10px">{{ loginUser.username }}</span>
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

/* 去掉原来的 float: right 和绝对定位 */
.button-img {
  height: 60px;
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  /* 让里面的图片居中 */
  align-items: center;
}

.show-img {
  width: 26px;
  height: 26px;

}


.user {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
</style>