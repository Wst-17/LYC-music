<script setup>
import { getAlbumAllAPI } from '@/api/album'
import { getMusicListAPI, getMusicLyricsListAPI, removeMuiscAPI, removeMusicLyriscAPI, saveMusicAPI, saveMusicLyriscAPI, upLoadMusicAPI } from '@/api/music'
import { upLoadPhotoAPI } from '@/api/poster'
import { getSingerAllAPI } from '@/api/singer'
import { Delete, EditPen, Plus, Search, View } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'

const baseUrl = import.meta.env.VITE_APP_URL
const total = ref(0)
const tableData = ref()
const loading = ref(false)
const searchForm = ref({
    name: ''
})
const pageParams = ref({
    currentpage: 1,
    pagesize: 5,
})
const form = ref({
    id: '',
    name: '',
    coverPhoto: '',
    file: '',
    albumId: '',
    singerId: ''
})

// 歌词相关
const dialogLyricsVisible = ref(false)
const dialogLyricsSaveVisible = ref(false)
const lyricsTitle = ref('')
const lyricsSearchParams = ref({
    content: '',
    musicId: ''
})
const lyricsForm = ref({
    id: '',
    musicId: '',
    content: '',
    minuteTime: 0,
    secondTime: 0
})
const lyricsTableData = ref([])
const lyricsLoading = ref(false)
const lyricsPageParams = ref({
    currentPage: 1,
    pageSize: 5,
})
const lyricstotal = ref(0)
// 初始化歌手/专辑数据
const singerList = ref()
const albumList = ref()
// 添加/修改弹窗数据
const dialogVisible = ref(false)
const title = ref()
// ========== 图片、音频路径处理 ==========
const filterPhoto = (img) => {
    if (!img) return ''
    if (img.startsWith('http://') || img.startsWith('https://')) return img
    return `${baseUrl}/photo/view?filename=${img}`
}
const filterPhotoList = (img) => {
    if (!img) return []
    if (img.startsWith('http://') || img.startsWith('https://')) return [img]
    return [`${baseUrl}/photo/view?filename=${img}`]
}
const filterMusicUrl = (file) => {
    if (!file) return ''
    if (file.startsWith('http://') || file.startsWith('https://')) return file
    return `${baseUrl}/music/view?filename=${file}`
}
// 获取分页音乐数据
async function getMusicList() {
    loading.value = true
    try {
        let params = {
            page: pageParams.value.currentpage,
            size: pageParams.value.pagesize,
            searchEntity: searchForm.value
        }
        const res = await getMusicListAPI(params)
        if (res.code === 0) {
            tableData.value = res.data.list
            total.value = res.data.total
        } else {
            ElMessage.error('获取数据列表失败' || res.msg)
        }
    } catch (error) {
        console.error(error)

    } finally {
        loading.value = false
    }
}
// 搜索
function searchMusic() {
    pageParams.value.currentpage = 1
    getMusicList()
}
// 分页
function changePagination(page) {
    pageParams.value.currentpage = page
    getMusicList()
}
// -----添加/修改音乐----
function addMusic() {
    form.value = {
        id: '',
        name: '',
        coverPhoto: '',
        file: '',
        albumId: '',
        singerId: ''
    }
    title.value = '添加音乐信息'
    dialogVisible.value = true
}
function editMusic(row) {
    title.value = '编辑音乐'
    dialogVisible.value = true
    form.value = { ...row }
}
// 删除音乐
async function deleteMusic(row) {
    ElMessageBox.confirm(`确定删除${row.name}这首歌曲`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeMuiscAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getMusicList()
            }
        } catch (error) {
            console.error(error)
        }
    }).catch(() => { })
}
// 上传图片/音乐
async function uploadFile(options) {
    const formData = new FormData
    formData.append('photo', options.file)
    try {
        const res = await upLoadPhotoAPI(formData, { Headers: { 'Content-Type': 'multipart/form-data' } })
        if (res.code === 0) {
            form.value.coverPhoto = res.data
            options.onSuccess(res)
            ElMessage.success('上传成功')
        } else {
            options.onError(res)
            ElMessage.error('上传失败')
        }
    } catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')
    }
}
async function uploadMusic(options) {
    const formData = new FormData
    formData.append('music', options.file)
    try {
        const res = await upLoadMusicAPI(formData)
        if (res.code === 0) {
            form.value.file = res.data
            options.onSuccess(res)
            ElMessage.success('音乐上传成功')
        } else {
            options.onError(res)
            ElMessage.error('上传失败')
        }
    } catch (error) {
        options.onError(error)
        ElMessage.error('上传出错')
    }
}
// 保存音乐
async function saveMusic() {
    if (!form.value.name) return ElMessage.warning('请输入音乐名称')
    try {
        const res = await saveMusicAPI(form.value)
        if (res.code === 0) {
            dialogVisible.value = false
            ElMessage.success('保存成功' || res.msg)
            getMusicList()
        } else {
            ElMessage.error('保存失败' || res.msg)
        }
    } catch (error) {
        console.error(error)
    }
}
// 初始化歌手/专辑数据
async function getsingerall() {
    try {
        const res = await getSingerAllAPI()
        if (res.code === 0) {
            singerList.value = res.data
        }
    } catch (error) {
        console.error(error)
    }
}
async function getalbumall() {
    try {
        const res = await getAlbumAllAPI()
        if (res.code === 0) {
            albumList.value = res.data
        }
    } catch (error) {
        console.error(error)
    }
}
// --------歌词管理----------
async function openLyrics(row) {
    lyricsPageParams.value.currentPage = 1
    lyricsPageParams.value.size = 5
    lyricstotal.value = 0
    lyricsForm.value.musicId = row.id
    lyricsSearchParams.value.musicId = row.id
    await getMusicLyricsList()
    dialogLyricsVisible.value = true
}
// 获取歌词列表
async function getMusicLyricsList() {
    lyricsLoading.value = true
    try {
        const data = {
            page: lyricsPageParams.value.currentPage,
            size: lyricsSearchParams.value.pageSize,
            searchEntity: lyricsSearchParams.value
        }
        const res = await getMusicLyricsListAPI(data)
        if (res.code === 0) {
            lyricsTableData.value = res.data.list
            lyricstotal.value = res.data.total
        }
    } catch (error) {

    } finally {
        lyricsLoading.value = false
    }
}
// 搜索歌词内容
function searchLyrics() {
    lyricsPageParams.currentPage = 1
    getMusicLyricsList()
}
// 歌词分页
function changeLyricsPagination(page) {
    lyricsPageParams.value.currentPage = page
    getMusicLyricsList()
}
// 添加歌词
function addLyrics() {
    dialogLyricsSaveVisible.value = true
    lyricsTitle.value = '添加歌词'
    lyricsForm.value = {
        id: '',
        musicId: '',
        content: '',
        minuteTime: 0,
        secondTime: 0
    }
}
// 编辑歌词
function editLyrics(row) {
    dialogLyricsSaveVisible.value = true
    lyricsTitle.value = '编辑歌词'
    lyricsForm.value = { ...row }
}
// 保存歌词
async function saveLyrics() {
    try {
        const res = await saveMusicLyriscAPI(lyricsForm.value)
        if (res.code === 0) {
            dialogLyricsSaveVisible.value = false
            ElMessage.success(res.msg || '保存成功')
            getMusicLyricsList()
        }
    } catch (error) {
    }
}
// 删除歌词
async function deleteLyrics(row) {
    ElMessageBox.confirm(`确定删除${row.content} 歌词`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        try {
            const res = await removeMusicLyriscAPI(row)
            if (res.code === 0) {
                ElMessage.success('删除成功' || res.msg)
                getMusicLyricsList()
            } else {
                ElMessage.error('删除失败' || res.msg)
            }
        } catch (error) {
            console.log(error)
        }
    }).catch(() => { })

}
onMounted(() => {
    getMusicList(),
        getalbumall(),
        getsingerall()
})
</script>
<template>
    <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/home/dash-board' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>音乐管理</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 搜索框 -->
    <el-form :model="searchForm" class="form-search">
        <el-form-item label="搜索：" prop="name">
            <el-input placeholder="请输入音乐名称" v-model="searchForm.name" style="width: 250px;">
            </el-input>
        </el-form-item>
        <div class="button">
            <el-button type="primary" :icon="Search" @click="searchMusic">搜索</el-button>
            <el-button type="primary" :icon="Plus" @click="addMusic">添加</el-button>
        </div>
    </el-form>
    <!-- 列表 -->
    <el-table border :data="tableData" width="100%" height="450px">
        <el-table-column label="音乐编号" width="110px" align="center" prop="id"></el-table-column>
        <el-table-column label="音乐名称" width="110px" align="center" prop="name"></el-table-column>
        <el-table-column label="音乐图片" width="160px" align="center">
            <template #default="{ row }">
                <img :src="filterPhoto(row.coverPhoto)" alt="" style="width: 150px; height: 80px; object-fit: cover"
                    :preview-src-list="filterPhotoList(row.coverPhoto)">
            </template>
        </el-table-column>
        <el-table-column label="音乐文件" width="180px" align="center">
            <template #default="{ row }">
                <span>{{ row.file ? '已上传，点击编辑可预览' : '暂无音乐文件' }}</span>
            </template>
        </el-table-column>
        <el-table-column label="所属专辑" width="140px" align="center" prop="albumName"></el-table-column>
        <el-table-column label="所属歌手" width="140px" align="center" prop="singerName"></el-table-column>
        <el-table-column width="300px" align="center" label="操作">
            <template #default="{ row }">
                <el-button type="success" :icon="View" @click="openLyrics(row)">歌词</el-button>
                <el-button type="primary" :icon="EditPen" @click="editMusic(row)">编辑</el-button>
                <el-button type="danger" :icon="Delete" @click="deleteMusic(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination v-model:current-page="pageParams.currentpage" v-model:page-size="pageParams.pagesize" :total="total"
        layout="total ,sizes,prev,pager,next" background @current-change="changePagination" :pager-count="5"
        style="margin-top: 20px; justify-content: flex-end;" />
    <!-- 添加音乐 -->
    <el-dialog :title="title" v-model="dialogVisible" :close-on-click-modal="false" width="600px">
        <el-form :model="form" label-width="120px">
            <el-form-item label="音乐名称">
                <el-input v-model="form.name" autocomplete="off" placeholder="请输入音乐名称" />
            </el-form-item>
            <el-form-item label="封面图片">
                <el-upload class="avatar-uploader" action="#" :show-file-list="false" :http-request="uploadFile"
                    accept="image/*">
                    <img v-if="form.coverPhoto" :src="filterPhoto(form.coverPhoto)" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="音乐文件">
                <div style="display: flex; align-items: center;">
                    <el-upload action="#" :show-file-list="false" :http-request="uploadMusic">
                        <el-button type="danger" :icon="Upload">上传音乐</el-button>
                    </el-upload>
                    <!-- 如果已经上传过，展示音频播放器 -->
                    <audio v-if="form.file" :src="filterMusicUrl(form.file)" controls
                        style="height: 40px; margin-left: 15px;" />
                </div>
            </el-form-item>
            <el-form-item label="所属专辑">
                <el-select v-model="form.albumId" filterable placeholder="请选择专辑" style="width: 100%">
                    <el-option v-for="item in albumList" :key="item.id" :label="item.name" :value="item.id" />
                </el-select>
            </el-form-item>

            <el-form-item label="所属歌手">
                <el-select v-model="form.singerId" filterable placeholder="请选择歌手" style="width: 100%">
                    <el-option v-for="item in singerList" :key="item.id" :label="item.name" :value="item.id" />
                </el-select>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="saveMusic">确 定</el-button>
        </template>
    </el-dialog>
    <!-- 歌词管理 -->
    <el-dialog title="歌词界面" v-model="dialogLyricsVisible" :close-on-click-modal="false" width="700px">
        <!-- 搜索 -->
        <el-form :model="lyricsSearchParams" :inline="true">
            <el-form-item label="搜索：" prop="content">
                <el-input placeholder="请输入歌词内容" v-model="lyricsSearchParams.content" style="width: 250px;">
                </el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" :icon="Search" @click="searchLyrics">搜索</el-button>
                <el-button type="primary" :icon="Plus" @click="addLyrics">添加</el-button>
            </el-form-item>
        </el-form>
        <!-- 列表 -->
        <el-table border :data="lyricsTableData" width="100%" height="300px" v-loading="lyricsLoading">
            <el-table-column label="分钟时间" width="110px" align="center" prop="minuteTime"></el-table-column>
            <el-table-column label="秒时间" width="110px" align="center" prop="secondTime"></el-table-column>
            <el-table-column label="歌词内容" width="250px" align="center" prop="content"></el-table-column>
            <el-table-column align="center" label="操作">
                <template #default="{ row }">
                    <el-button type="primary" :icon="EditPen" @click="editLyrics(row)">编辑</el-button>
                    <el-button type="danger" :icon="Delete" @click="deleteLyrics(row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
        <el-pagination v-model:current-page="lyricsPageParams.currentPage" v-model:page-size="lyricsPageParams.pageSize"
            :total="lyricstotal" layout="total ,sizes,prev,pager,next" background
            @current-change="changeLyricsPagination" :pager-count="5"
            style="margin-top: 20px; justify-content: flex-end;" />
    </el-dialog>
    <!-- 歌词添加/修改弹窗 -->
    <el-dialog :title="lyricsTitle" v-model="dialogLyricsSaveVisible" :close-on-click-modal="false" width="400px">
        <el-form :model="lyricsForm" label-width="100px">
            <el-form-item label="分钟时间">
                <el-input v-model="lyricsForm.minuteTime" type="number" />
            </el-form-item>
            <el-form-item label="秒时间">
                <el-input v-model="lyricsForm.secondTime" type="number" />
            </el-form-item>
            <el-form-item label="歌词内容">
                <el-input v-model="lyricsForm.content" type="textarea" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="dialogLyricsSaveVisible = false">取 消</el-button>
            <el-button type="primary" @click="saveLyrics">确 定</el-button>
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
</style>