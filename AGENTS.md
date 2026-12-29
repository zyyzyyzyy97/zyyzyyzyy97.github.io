# 课程笔记维护

- VitePress 1.x，中文。先读 docs/notes/index.md、docs/.vitepress/config.mts 与相邻课程。保留已有文章路径和首页其他模块。
- 新课程用 docs/notes/<学科>/<课程>.md，更新分类索引与 sidebar。单课一个入口，二三级标题生成右侧目录。锚点用稳定的英文短名。
- 参考 physics/competition.md 的开头信息栏。正文从直观问题到适用条件，再推导公式、核对单位、给具体例题。::: details 内放答案。真题附年份、题号与来源，原创和改编明确标注。
- 数学用 $ 行内及独占行的双美元符号块。复用主题、搜索、深色模式。避免给普通课程添加竞赛专属计时器。
- 运行 npm ci、npm run docs:build。检查手机与桌面、锚点、公式、搜索、折叠答案及已有课程链接。默认先本地预览，用户明确确认后才发布，main 会触发 Pages。
