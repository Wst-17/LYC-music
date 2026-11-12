<!-- 验证码 -->
<template>
  <div class="s-canvas">
    <!-- 使用 ref 绑定 canvas 元素 -->
    <canvas ref="canvasRef" :width="contentWidth" :height="contentHeight" @click="changeCaptcha"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, nextTick } from 'vue'

// 1. 定义 props 和 emits (Vue 3 语法)
const props = defineProps({
  identifyCode: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['generatorCode'])

// 2. 定义 canvas 的 ref
const canvasRef = ref(null)

// 3. 静态配置数据 (不需要响应式，直接用普通变量即可)
const fontSizeMin = 60
const fontSizeMax = 30
const backgroundColorMin = 180
const backgroundColorMax = 240
const colorMin = 50
const colorMax = 160
const lineColorMin = 40
const lineColorMax = 180
const contentWidth = 120
const contentHeight = 40

// 4. 触发父组件刷新事件
const changeCaptcha = () => {
  emit('generatorCode')
}

// 5. 工具函数
const randomNum = (min, max) => Math.floor(Math.random() * (max - min) + min)

const randomColor = (min, max) => {
  let r = randomNum(min, max)
  let g = randomNum(min, max)
  let b = randomNum(min, max)
  return `rgb(${r},${g},${b})`
}

// 6. 核心绘制方法
const drawPic = () => {
  if (!canvasRef.value) return // 防止未挂载时报错

  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')

  // 绘制背景
  ctx.fillStyle = randomColor(backgroundColorMin, backgroundColorMax)
  ctx.strokeStyle = randomColor(backgroundColorMin, backgroundColorMax)
  ctx.fillRect(0, 0, contentWidth, contentHeight)
  ctx.strokeRect(0, 0, contentWidth, contentHeight)

  // 绘制文字
  for (let i = 0; i < props.identifyCode.length; i++) {
    drawText(ctx, props.identifyCode[i], i)
  }
  drawLine(ctx)
  drawDot(ctx)
}

const drawText = (ctx, txt, i) => {
  ctx.fillStyle = randomColor(colorMin, colorMax)
  ctx.font = randomNum(fontSizeMax, fontSizeMin) + 'px SimHei' // 原代码有个小笔误，fontSizeMin和Max传反了，这里顺手修正一下
  ctx.textBaseline = 'alphabetic'
  let x = (i + 1) * (contentWidth / (props.identifyCode.length + 1))
  let y = randomNum(fontSizeMax, contentHeight - 5)
  var deg = randomNum(-45, 45)

  // 修改坐标原点和旋转角度
  ctx.translate(x, y)
  ctx.rotate(deg * Math.PI / 180)
  ctx.fillText(txt, 0, 0)
  // 恢复坐标原点和旋转角度
  ctx.rotate(-deg * Math.PI / 180)
  ctx.translate(-x, -y)
}

const drawLine = (ctx) => {
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = randomColor(lineColorMin, lineColorMax)
    ctx.beginPath()
    ctx.moveTo(randomNum(0, contentWidth), randomNum(0, contentHeight))
    ctx.lineTo(randomNum(0, contentWidth), randomNum(0, contentHeight))
    ctx.stroke()
  }
}

const drawDot = (ctx) => {
  for (let i = 0; i < 100; i++) {
    ctx.fillStyle = randomColor(0, 255)
    ctx.beginPath()
    ctx.arc(randomNum(0, contentWidth), randomNum(0, contentHeight), 1, 0, 2 * Math.PI)
    ctx.fill()
  }
}

// 7. 监听 props 变化，重新绘制 (替代 watch)
watch(() => props.identifyCode, () => {
  drawPic()
})

// 8. 组件挂载完成后绘制 (替代 mounted)
onMounted(() => {
  // 使用 nextTick 确保 canvas 元素已经真实挂载到 DOM 上了
  nextTick(() => {
    drawPic()
  })
})
</script>

<style scoped>
.s-canvas {
  display: inline-block;
  cursor: pointer;
}
</style>