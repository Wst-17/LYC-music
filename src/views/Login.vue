<script setup>
import { getCaptchaAPI } from '@/api/user';
import { ElMessage } from 'element-plus';
import { onMounted, ref, nextTick } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import TheCaptcha from '@/components/TheCaptcha.vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const form = ref({
    username: '',
    password: '',
    captcha: '',
    correctCaptcha: ''

})
const loading = ref(false)

onMounted(() => generatorCode())
// 获取验证码
async function generatorCode() {
    try {
        const res = await getCaptchaAPI()
        form.value.correctCaptcha = res.data
    } catch (err) {
        console.error("获取验证码错误", err)
    }
}
// 提交登录
async function submitLogin() {
    // console.log('点击了登录按钮，准备发请求！')
    if (!form.value.username || !form.value.password || !form.value.captcha) {
        ElMessage.warning('请填写完整信息')
        return
    }
    loading.value = true
    try {
        // console.log('即将发送登录请求，参数：', form.value)
        await userStore.login({
            username: form.value.username,
            password: form.value.password,
            captcha: form.value.captcha,
            correctCaptcha: form.value.correctCaptcha
        })
        ElMessage.success('登录成功' || res.mgs)
        // 等待 Vue 响应式更新完毕
        await nextTick()
        const redirect = route.query.redirect
        if (redirect && typeof redirect === 'string') {
            router.replace(redirect)
        } else {
            router.replace('/home/dash-board')
        }
    } catch (err) {
        generatorCode()
        form.value.captcha = ''
        console.error("登录失败", err)
    } finally {
        loading.value = false
    }

}



</script>
<template>
    <div class="login-wrap">
        <h2 class="copy-right">LYC Music后台管理登录</h2>
        <el-form label-position="left" :model="form" label-width="0px" class="demo-ruleForm login-container">
            <el-form-item prop="username">
                <el-input type="text" v-model="form.username" auto-complete="off" placeholder="用户昵称"></el-input>
            </el-form-item>
            <el-form-item prop="password">
                <el-input type="password" v-model="form.password" auto-complete="off" placeholder="用户密码"
                    show-password></el-input>
            </el-form-item>
            <el-form-item prop="captcha" style="margin-bottom: 0">
                <div class="captcha-container">
                    <el-input type="text" v-model="form.captcha" auto-complete="off" placeholder="验证码"
                        class="captcha-input">
                    </el-input>

                    <TheCaptcha class="captcha-box" @generatorCode="generatorCode"
                        :identify-code="form.correctCaptcha" />
                </div>
            </el-form-item>
            <el-form-item style="width:100%;">
                <el-button type="primary" style="width:100%;" @click="submitLogin" :loading="loading">登录</el-button>
            </el-form-item>

        </el-form>
    </div>
</template>


<style scoped>
.login-wrap {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding-top: 10%;
    background-image: url('../assets/img/bjt.jpg');
    background-repeat: no-repeat;
    background-position: center right;
    background-size: 100%;
}

.login-container {
    border-radius: 10px;
    margin: 0 auto;
    width: 320px;
    padding: 30px 25px 10px 25px;
    background: #fff;
    border: 1px solid #eaeaea;
    text-align: left;
    box-shadow: 0 0 20px 2px rgba(0, 0, 0, 0.1);
}

.title {
    margin: 0 auto 30px auto;
    text-align: center;
    color: #505458;
}

.copy-right {
    text-align: center;
    margin: 0 auto 10 auto;
    color: white;
}

.to-register {
    margin: 0 0 10px 0;
    text-align: right;
    color: dodgerblue;
}

a {
    text-decoration: none;
}

.captcha-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    margin-bottom: 10px;
}

/* 输入框占据 65%，去掉自带的边框圆角，方便和图片贴合 */
.captcha-input {
    flex: 0 0 65%;
    height: 40px;
}

/* 验证码图片占据剩下的 35%，高度强制对齐 */
:deep(.captcha-box) {
    flex: 1;
    height: 40px !important;
    margin-left: 10px;
    /* 留一点点缝隙，或者改成 0 让它们无缝拼接 */
    cursor: pointer;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    align-items: center;
}

/* 强制内部图片/画布铺满 */
:deep(.captcha-box img),
:deep(.captcha-box canvas),
:deep(.captcha-box svg) {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover;
    display: block;
}
</style>