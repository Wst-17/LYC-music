// 引入 Element Plus 的图标组件
import { House, User, Picture, Headset, Collection, PriceTag, Microphone, ChatDotRound, List } from '@element-plus/icons-vue'

export const MENUS = [
  {
    name: '首页',
    url: '/home/dash-board',
    icon: House,
    children: []
  },
  {
    name: '系统管理',
    icon: User,
    children: [
      { name: '用户管理', url: '/home/user-list', icon: User }
    ]
  },
  {
    name: '海报管理',
    icon: Picture,
    children: [
      { name: '海报列表', url: '/home/postcard-list', icon: Picture }
    ]
  },
  {
    name: '音乐管理',
    icon: Headset,
    children: [
      { name: '音乐列表', url: '/home/music-list', icon: Headset },
      { name: '歌单列表', url: '/home/music-menu-list', icon: List }
    ]
  },
  {
    name: '专辑管理',
    icon: Collection,
    children: [
      { name: '专辑列表', url: '/home/album-list', icon: Collection },
      { name: '分类管理', url: '/home/album-category-list', icon: PriceTag }
    ]
  },
  {
    name: '歌手管理',
    icon: Microphone,
    children: [
      { name: '歌手列表', url: '/home/singer-list', icon: Microphone }
    ]
  },
  {
    name: '评论管理',
    icon: ChatDotRound,
    children: [
      { name: '评论列表', url: '/home/comment-list', icon: ChatDotRound }
    ]
  }
]