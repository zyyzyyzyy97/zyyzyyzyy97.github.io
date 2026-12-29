import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'zyy 的主页',
  description: '课程笔记、开源项目与个人介绍',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#1273c4' }],
    ['meta', { property: 'og:title', content: 'zyy 的主页' }],
    ['meta', { property: 'og:description', content: '课程笔记、开源项目（小鲸鱼桌宠）与个人介绍' }],
    ['meta', { property: 'og:url', content: 'https://zyyzyyzyy97.github.io/' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  // 重要：部署到 https://用户名.github.io/仓库名/ 时，改成 '/仓库名/'
  // 若用 用户名.github.io 这个仓库（根域名），保持 '/'
  base: '/',
  markdown: { math: true },
  lastUpdated: true,
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects' },
      { text: '课程笔记', link: '/notes/', activeMatch: '^/notes/' },
      { text: 'GitHub', link: 'https://github.com/zyyzyyzyy97' }
    ],
    sidebar: {
      '/notes/': [
        { text: '课程笔记', link: '/notes/' },
        { text: '物理', collapsed: false, items: [
          { text: '普通物理二 · 光学', link: '/notes/physics/optics' },
          { text: '浙江省大学生物理竞赛', link: '/notes/physics/competition' },
          { text: '理论赛历年卷', link: '/notes/physics/papers' },
          { text: '大学物理实验 · 历年资料', link: '/notes/physics/lab' },
        ] },
        { text: '专业基础课', collapsed: false, items: [
          { text: '工程流体力学（甲）Ⅱ ↗', link: 'https://walkindadhh.github.io/notes/major/foundation/fluid-mechanics-2/' },
        ] },
      ],
      '/projects': [{ text: '项目', items: [{text: '项目总览', link: '/projects'}] }],
    },
    outline: { label: '目录', level: [2, 3] },
    search: { provider: 'local', options: { locales: { root: { translations: { button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索全站' }, modal: { noResultsText: '没有找到相关内容', resetButtonTitle: '清空', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } } } },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lastUpdatedText: '最后更新',
    footer: {
      message: '用好奇心驱动 · 🐋',
      copyright: '© 2026 zyy · 开源作品见 GitHub'
    }
  }
})
