import { defineStore } from "pinia"
import { ref } from "vue"
// 切换边框栏

export const UseLayoutStore = defineStore('layout',()=>{
   const IsCollapse = ref(false)

   const toggle = ()=>{
    IsCollapse.value = !IsCollapse.value
   }
   return{IsCollapse , toggle}
})

// 其他页面调用
// import { useLayoutStore } from '@/store/layout'
// const layoutStore = useLayoutStore()
// // 读取：layoutStore.isCollapse
// // 切换：layoutStore.toggle()