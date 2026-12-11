import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '我的计算机笔记',
  description: '408 考研复习笔记与知识整理',
  cleanUrls: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '计算机组成原理', link: '/notes/计组-5-1' }
    ],

    sidebar: [
      {
        text: '计算机组成原理',
        items: [
          { text: '5.1 CPU 的功能和基本结构', link: '/notes/计组-5-1' }
        ]
      }
    ],

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '主题'
  }
})
