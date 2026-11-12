<!-- 首页/仪表盘 -->
<script setup>
import * as echarts from 'echarts'
import { ref, nextTick, onMounted } from 'vue';
import { getAlbumtotalAPI } from '@/api/album';
import { getMusicMenutotalAPI } from '@/api/musicMenu';
import { getMusictotalAPI } from '@/api/music';
import { getSingertotalAPI } from '@/api/singer';
const echartsRef = ref(null)

const musictotal = ref(0)
const musicmenutotal = ref(0)
const albumtotal = ref(0)
const singertotal = ref(0)
// 获取歌曲总数
async function getMusictotal() {
    const res = await getMusictotalAPI()
    // if(res.code === 0)
    musictotal.value = res.data
}
// 获取歌单
async function getMusicMenutotal() {
    const res = await getMusicMenutotalAPI()
    // if(res.code === 0)
    musicmenutotal.value = res.data
}
// 获取专辑
async function getAblumtotal() {
    const res = await getAlbumtotalAPI()
    // if(res.code === 0)
    albumtotal.value = res.data
}
// 获取歌手
async function getSingertotal() {
    const res = await getSingertotalAPI()
    // if(res.code === 0)
    singertotal.value = res.data
}

// 初始化图表方法
const initChart = () => {
    if (!echartsRef.value) return
    // 初始化echart实例
    let mychart = echarts.init(echartsRef.value)

    mychart.setOption({
        title: {
            text: '统计'
        },
        // 当鼠标放在图上时，会有一个小弹框显示具体数值
        tooltip: {
            // 触发方式为坐标轴触发
            trigger: 'axis'
        },
        // 柱子间隔
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            // 防止y轴上的值被截断
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['音乐数', '歌单数', '专辑数', '歌手数'],
            // 刻度线会强制对齐到每个文字标签的正中间
            axisTick: {
                alignWithLabel: true
            }
        },
        yAxis: {
            type: 'value'
        },
        series: [{
            type: 'bar',
            barWidth: '25%',
            label: {
                show: true,
                position: 'top'
            },
            data: [
                {
                    value: musictotal.value,
                    itemStyle: { color: '#5470c6' }
                },
                {
                    value: musicmenutotal.value,
                    itemStyle: { color: '#91cc75' }
                },
                {
                    value: albumtotal.value,
                    itemStyle: { color: '#fac858' }
                },

                {
                    value: singertotal.value,
                    itemStyle: { color: '#ee6666' }
                }
            ]
        }]
    })
}

// 4. 整合请求流程
const fetchAllInterface = async () => {
    // 加 await 等待数据请求完毕
    await getAblumtotal()
    await getMusictotal()
    await getMusicMenutotal()
    await getSingertotal()


    // 确保 DOM 渲染完成后再初始化图表
    nextTick(() => {
        initChart();
    });
}

onMounted(() => {
    fetchAllInterface()
})
</script>
<template>
    <el-row :gutter="20">
        <el-col :span="6">
            <el-card class="box-card">
                <template #header>
                    <div class=" card-title">音乐数</div>
                </template>
                <div class="card-text">
                    <el-icon :size="20" class="icon">
                        <Present />
                    </el-icon>
                    <span class="text">{{ musictotal }}</span>
                </div>
            </el-card>
        </el-col>
        <el-col :span="6">
            <el-card class="box-card">
                <template #header>
                    <div class=" card-title">歌单数</div>
                </template>
                <div class="card-text">
                    <el-icon :size="20" class="icon">
                        <Document />
                    </el-icon>
                    <span class="text">{{ musicmenutotal }}</span>
                </div>
            </el-card>
        </el-col>
        <el-col :span="6">
            <el-card class="box-card">
                <template #header>
                    <div class=" card-title">专辑数</div>
                </template>
                <div class="card-text">
                    <el-icon :size="20" class="icon">
                        <Notebook />
                    </el-icon>
                    <span class="text">{{ albumtotal }}</span>
                </div>
            </el-card>
        </el-col>
        <el-col :span="6">
            <el-card class="box-card">
                <template #header>
                    <div class=" card-title">歌手数</div>
                </template>
                <div class="card-text">
                    <el-icon :size="20" class="icon">
                        <UserFilled />
                    </el-icon>
                    <span class="text">{{ singertotal }}</span>
                </div>
            </el-card>
        </el-col>
    </el-row>

    <div ref="echartsRef" id="main"></div>
</template>


<style scoped>
.box-card {
    width: 260px;
    margin: 10px;
}

:deep(.el-card__header) {
    background-color: bisque;
}

.card-title {
    text-align: center;
    font-size: 20px;
}

.card-text {
    text-align: center;
}

.icon {
    vertical-align: middle;
}

.text {
    padding-left: 5px;
    font-size: 20px;
    vertical-align: middle;
}

#main {
    width: 100%;
    height: 450px;
    margin-top: 20px;
}
</style>