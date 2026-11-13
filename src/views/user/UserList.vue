<script setup>
import { getUserlistAPI, removeUserAPI } from '@/api/user'
import { Delete, EditPen, Plus, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'

const form = ref({
    username: '',
    roleId: 0,
})
const tabledata = ref([])
const loading = ref(false)
const pageParams = ref({
    currentPage: 1,
    pageSize: 5,
})
const total = ref(0)
// 获取用户
async function getuserlist() {
    loading.value = true
    try {
        // 严格按照后端的 PageDTO 传参
        const res = await getUserlistAPI({
            page: pageParams.currentPage,
            size: pageParams.pageSize,
            paging: 1,
            searchEntity: {
                username: form.username,
                roleId: form.roleId
            }
        })      // 根据你的代码，返回的结果在 res.data 里
        if (res.code === 0 || res.data?.code === 0) {
            // 兼容你的请求封装，这里可能需要调整
            const realData = res.data?.data || res.data;
            tabledata.value = realData.list || []
            total.value = realData.total || 0
        } else {
            ElMessage.error(res.msg || '获取数据失败')
        }
    } catch (error) {
        console.error(error)
        ElMessage.error('请求失败')
    } finally {
        loading.value = false
    }
} const getPhotoUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/100x60?text=No+Image'
    return `http://localhost:8085/photo/view?filename=${img}`
}

// 添加用户
function addUser() {

}
onMounted(() => { getuserlist() })

// 删除
async function removeUser(row) {

    ElMessageBox.confirm(`是否要删除${row.username}用户信息`, '系统警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(async () => {
        try {
            // 2. 调用你封装的删除接口，把这一行的数据（包含 ID）传过去
            const res = await removeUserAPI(row)

            // 3. 解析返回结果（兼容你之前的封装逻辑）
            const responseData = res.data || res;

            if (responseData.code === 0) {
                ElMessage.success('删除成功！')
                // 4. 删完之后，重新请求一次列表，刷新表格
                getuserlist()
            } else {
                ElMessage.error(responseData.msg || '删除失败')
            }
        } catch (error) {
            console.error(error)
            ElMessage.error('网络请求出错啦')
        }
    }).catch(() => {
        // 用户点击了“取消”按钮
        ElMessage.warning('已取消删除')
    })
}
// 搜索
function searchUser() {
    pageParams.currentPage = 1
    getuserlist()
}
</script>
<template>
    <!-- 面包屑 -->
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>用户管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索筛选 -->
    <e-form :model="form">
        <div class="search-form">
            <div class="search">
                <el-form-item label="搜索：" prop="username">
                    <el-input placeholder="请输入用户昵称" v-model="form.username"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-select placeholder="请选择用户角色" style="width:220px;" v-model="form.roleId">
                        <el-option label="全部" :value="0"> </el-option>
                        <el-option label="用户" :value="1"> </el-option>
                        <el-option label="管理员" :value="2"> </el-option>
                    </el-select>
                </el-form-item>
            </div>
            <div class="button">
                <el-button :icon="Search" type="primary" @click="searchUser">搜索</el-button>
                <el-button :icon="Plus" type="primary">添加</el-button>
            </div>
        </div>
    </e-form>
    <!-- 表格 -->
    <el-table border :data="tabledata" v-loading="loading" style="width: 100%;  ">
        <el-table-column label="用户编号" align="center" width="160" prop="id" />
        <el-table-column label="用户昵称" align="center" width="160" prop="username" />
        <el-table-column label="用户头像" align="center" width="120">
            <template #default="{ row }">
                <el-image :src="getPhotoUrl(row.headPic)" style="width: 100px; height: 80px; border-radius: 4px;"
                    fit="cover" />
            </template>
        </el-table-column>
        <el-table-column label="手机号码" align="center" width="160" prop="phone" />
        <el-table-column label="所属角色" align="center" width="160">
            <template #default="{ row }">
                {{ row.roleId === 1 ? '普通用户' : (row.roleId === 2 ? '管理员' : '未知') }}
            </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
            <template #default="{ row }">
                <el-button type="warning" :icon="EditPen">编辑</el-button>
                <el-button type='danger' :icon="Delete" @click="removeUser(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageParams.currentPage" v-model:page-size="pageParams.pageSize"
        :page-sizes="[5, 10, 15]" background :total="total" layout="total, sizes, prev, pager, next"
        @current-change="getuserlist" @size-change="getuserlist" style="margin-top: 20px; justify-content: flex-end;" />
    <el-dialog>
        <el-form>
            <el-form-item laber="用户昵称">
                <el-input palceholder="请输入用户昵称"></el-input>
            </el-form-item>
            <el-form-item laber="用户密码">
                <el-input palceholder="请输入用户密码"></el-input>
            </el-form-item>
            <el-form-item laber="用户头像">
                <el-input palceholder="请上传用户头像"></el-input>
            </el-form-item>
            <el-form-item laber="用户手机号码">
                <el-input palceholder="请输入用户手机号码"></el-input>
            </el-form-item>

        </el-form>
    </el-dialog>
</template>


<style scoped>
.breadcrumb {
    margin: 10px;
    font-size: 25px;
}

.search-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.button {
    padding: 10px;
}

.search {
    display: flex;
    padding: 10px;
    gap: 20px;
}
</style>