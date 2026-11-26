<script setup>
import { addMusicToMenuAPI, getByMusicMenuIdAPI, GetMusicAllAPI, getMusicMenuAPI, removeMenuItemAPI, removeMusicMenuAPI, saveMusicmenuAPI } from '@/api/musicMenu'
import { upLoadPhotoAPI } from '@/api/poster'
import { getUserAllAPI } from '@/api/user'
import { Delete, EditPen, Plus, Search, View } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'

const baseUrl = import.meta.env.VITE_APP_URL
const form = ref({
    name: ''
})
// 列表数据
const loading = ref(false)
const total = ref(0)
const tableData = ref()
const pageParams = ref({
    currentpage: 1,
    pagesize: 5
})

// 弹窗数据
const title = ref()
const dialogVisible = ref(false)
const menuForm = ref({
    id: '',
    name: '',
    userId: '',
    ifOfficial: 2,
    coverPhoto: ''

})
// 查看音乐弹窗数据
const ViewMenudialogtVisible = ref(false)
const musicTableData = ref([])
const viewMusicMuneId = ref('')
// 添加音乐弹窗
const addMusicDialogFormVisible = ref(false)
const addForm = ref({
    musicId: '',
    musicMenuId: ''
})

// 弹框里的下拉框
const userList = ref([])
const musicList = ref([])
// 模拟原来 filters 的函数，用于拼接图片地址
const filterPhoto = (img) => {
    if (!img) return ''
    //  如果本身是 http 开头的完整网络链接，直接返回，不要去拼后端的下载接口
    if (img.startsWith('http://') || img.startsWith('https://')) {
        return img
    }
    return `${baseUrl}/photo/view?filename=${img}`
}
const filterPhotoList = (img) => {
    if (!img) return []
    if (img.startsWith('http://') || img.startsWith('https://')) {
        return [img]
    }
    return [`${baseUrl}/photo/view?filename=${img}`]
}
// 获取歌单数据
async function getMusicMenu() {
    loading.value = true
    try {
        let params = {
            page: pageParams.value.currentpage,
            size: pageParams.value.pagesize,
            searchEntity: form.value
        }
        const res = await getMusicMenuAPI(params)
        if (res.code === 0) {
            tableData.value = res.data.list || []
            total.value = res.data.total
        } else {
            ElMessage.error('获取列表失败' || res.msg)
        }
    } catch (error) {
        console.error(error)

    } finally {
        loading.value = false
    }
}
// 搜索
function searchMenu() {
    pageParams.value.currentpage = 1
    getMusicMenu()
}
// 分页
function changePagination(page) {
    pageParams.value.currentpage = page
    getMusicMenu()
}
// 添加歌单
function addMusicMenu() {
    menuForm.value = {
        id: '',
        name: '',
        userId: '',
        ifOfficial: 2,
        coverPhoto: ''
    }
    title.value = '添加歌单'
    dialogVisible.value = true
}
// 编辑歌单
function editMusicMenu(row) {
    menuForm.value = { ...row }
    title.value = '编辑歌单'
    dialogVisible.value = true
}
// 初始化下拉框
async function getAllUser() {
    try {
        const res = await getUserAllAPI()
        if (res.code === 0) {
            userList.value = res.data
        }
    } catch (error) {

    }
}
async function getAllMusic() {
    try {
        const res = await GetMusicAllAPI()
        if (res.code === 0) {
            musicList.value = res.data
        }
    } catch (error) {

    }
}
// 删除歌单
async function deleteMenu(row) {
    ElMessageBox.confirm('确定删除该歌单', '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeMusicMenuAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getMusicMenu()
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => { })
}
// 保存歌单信息
async function saveMusicMenu() {
    if (!menuForm.value.name) return ElMessage.warning('请输入歌单名称')
    try {
        const res = await saveMusicmenuAPI(menuForm.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success(res.msg || '保存成功')
            getMusicMenu()
        } else {
            ElMessage.error('保存失败' || res.msg)
        }
    }
    catch (error) {
        console.log(error)
    }
}
// 上传
async function uploadFile(options) {
    const formdata = new FormData()
    formdata.append('photo', options.file)
    try {
        const res = await upLoadPhotoAPI(formdata, { Headers: { 'Content-Type': 'multipart/form-data' } })
        if (res.code === 0) {
            menuForm.value.coverPhoto = res.data
            options.onSuccess(res)
            ElMessage.success('上传成功' || res.msg)
        } else {
            options.onError(res)
            ElMessage.error('图片上传失败' || res.msg)
        }
    } catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')

    }

}
//------ 查看歌单音乐-------
function openView(row) {
    viewMusicMuneId.value = row.id
    getMusicListByMenuId(row.id)
    addForm.value.musicMenuId = row.id
}
// 通过歌单id获取音乐数据
async function getMusicListByMenuId(MenuId) {
    try {
        const res = await getByMusicMenuIdAPI({ id: MenuId })
        if (res.code === 0) {
            musicTableData.value = res.data
            ViewMenudialogtVisible.value = true
        }
    } catch (error) {

    }
}
// 移除音乐
function removeMusic(row) {
    ElMessageBox.confirm(`确定要移除${row.name}吗？`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: "warning"
    }).then(async () => {
        const params = {
            musicId: row.id, musicMenuId: viewMusicMuneId.value
        }
        const res = await removeMenuItemAPI(params)
        if (res.code === 0) {
            ElMessage.success('移除成功' || res.msg)
            getMusicListByMenuId(viewMusicMuneId.value)

        }
    })
}
// -----歌单添加歌曲----
function addMusic() {
    addForm.value.musicId = ''
    addMusicDialogFormVisible.value = true

}
async function addMuiscToMenu() {
    if (!addForm.value.musicId) return ElMessage.warning('请选择音乐')
    try {
        const res = await addMusicToMenuAPI(addForm.value)
        if (res.code === 0) {
            ElMessage.success("添加成功" || res.msg)
            addMusicDialogFormVisible.value = false
            getMusicListByMenuId(viewMusicMuneId.value)
        }
    } catch (error) {

    }
}
onMounted(() => {
    getMusicMenu(),
        getAllMusic(),
        getAllUser()
})
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>歌单管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索框 -->
    <el-form class="form-search" :model="form">
        <el-form-item label="搜索:" prop="name">
            <el-input placeholder="请输入歌单名称" style="width: 250px;" v-model="form.name"></el-input>
        </el-form-item>
        <div class="button">
            <el-button type="primary" :icon="Search" @click="searchMenu">搜索</el-button>
            <el-button type="primary" :icon="Plus" @click="addMusicMenu">添加</el-button>
        </div>
    </el-form>
    <!-- 列表 -->
    <el-table :data="tableData" v-loading="loading" border style="width: 100%;" class="table" height="450">
        <el-table-column label="歌单编号" width="120px" align="center" prop="id"></el-table-column>
        <el-table-column label="歌单封面" width="180px" align="center">
            <template #default="{ row }">
                <img :src="filterPhoto(row.coverPhoto)" alt="" style="width: 150px; height: 80px;">
            </template>
        </el-table-column>
        <el-table-column label="歌单名称" width="140px" align="center" prop="name"></el-table-column>
        <el-table-column label="歌单所属用户昵称" width="160px" align="center" prop="username"></el-table-column>
        <el-table-column label="歌单所属用户头像" width="150px" align="center">
            <template #default="{ row }">
                <img :src="filterPhotoList(row.headPic)" alt="" style="width: 120px; height: 80px; object-fit: cover"
                    :preview-src-list="filterPhotoList(row.coverPhoto)">
            </template>
        </el-table-column>
        <el-table-column label="创建时间" width="120px" align="center" prop="createTime"></el-table-column>
        <el-table-column label="浏览量" width="80px" align="center" prop="viewNum"></el-table-column>
        <el-table-column align="center" label="官方歌单" width="100">
            <template #default="{ row }">
                <el-tag v-if="row.isOfficial === 2" type="success">是</el-tag>
                <el-tag v-else type="info">否</el-tag>
            </template>
        </el-table-column>
        <el-table-column width="300px" align="center" label="操作">
            <template #default="{ row }">
                <el-button type="success" :icon="View" @click="openView(row)">查看</el-button>
                <el-button type="primary" :icon="EditPen" @click="editMusicMenu(row)">编辑</el-button>
                <el-button type="danger" :icon="Delete" @click="deleteMenu(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageParams.currentpage" v-model:page-size="pageParams.pagesize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination"
        style="margin-top: 20px; justify-content: flex-end;" />

    <!-- 添加/修改歌单弹窗 -->
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="500px">
        <el-form :model="menuForm">
            <el-form-item label="歌单名称" prop="name">
                <el-input placeholder="请输入歌单名称" autocomplete="off" style="width: 200px;"
                    v-model="menuForm.name"></el-input>
            </el-form-item>
            <el-form-item label="歌单封面">
                <el-upload class="avatar-uploader" active="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="menuForm.coverPhoto" :src="filterPhoto(menuForm.coverPhoto)" alt="" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="所属用户">
                <el-select placeholder="请选择用户" style="width: 200px;" v-model="menuForm.userId">
                    <el-option v-for="item in userList" :key="item.id" :value="item.id"
                        :label="item.username"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="是否官方歌单">
                <el-radio-group v-model="menuForm.ifOfficial">
                    <el-radio :label="2">是</el-radio>
                    <el-radio :label="1">否</el-radio>
                </el-radio-group>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="saveMusicMenu">确定</el-button>
        </template>
    </el-dialog>
    <!-- 查看歌单 -->
    <el-dialog title="歌单音乐" v-model="ViewMenudialogtVisible" width="700px">
        <div class="viewMenu">
            <el-button :icon="Plus" type="primary" @click="addMusic" class="viewMenu-button">添加音乐</el-button>
            <el-table border :data="musicTableData" width="100%">
                <el-table-column label="音乐编号" width="100" align="center" prop="id"></el-table-column>
                <el-table-column label="音乐名称" width="150" align="center" prop="name"></el-table-column>
                <el-table-column label="音乐封面" width="200" align="center">
                    <template #default="{ row }">
                        <img :src="filterPhoto(row.coverPhoto)" alt=""
                            style="width: 150px; height: 40px; object-fit: cover">
                    </template>
                </el-table-column>
                <el-table-column label=" 所属歌手" width="100" align="center" prop="singerName"></el-table-column>
                <el-table-column label="操作" align="center">
                    <template #default="{ row }">
                        <el-button type="danger" :icon="Delete" @click="removeMusic(row)">移除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <template #footer>
            <el-button type="primary" @click="ViewMenudialogtVisible = false">确认</el-button>
        </template>
    </el-dialog>
    <!-- 歌单添加音乐 -->
    <el-dialog title="添加音乐到歌单" v-model="addMusicDialogFormVisible" width="400px">
        <el-form :model="addForm">
            <el-form-item label="选择音乐" label-width="100px">
                <el-select v-model="addForm.musicId" filterable placeholder="请选择要添加的音乐" style="width: 100%">
                    <el-option v-for="item in musicList" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="addMusicDialogFormVisible = false">取消</el-button>
            <el-button @click="addMuiscToMenu" type="primary">确定</el-button>
        </template>
    </el-dialog>
</template>


<style scoped>
.breadcrumb {
    margin: 10px;
    font-size: 25px;
}

.form-search {
    margin-top: 20px;
    margin-left: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.avatar-uploader {
    border: 1px solid #8c939d;
    width: 250px;
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 250px;
    /* 宽度，和图片保持一致 */
    height: 150px;
    /* 高度，如果你想做成你那种 475x100 的长条，改这里 */
    text-align: center;
    line-height: 200px;
    /* 让加号垂直居中 */
}

.avatar {
    width: 250px;
    height: 160px;
}

.viewMenu-button {
    margin-bottom: 20px;
}
</style>