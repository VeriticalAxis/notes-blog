# 个人笔记

这是一个用 Astro 构建、通过 GitHub Pages 发布的 Markdown 笔记博客。

- **博客网址** [https://veriticalaxis.github.io/notes-blog/](https://veriticalaxis.github.io/notes-blog/)
- **首次上线** [2026 年 11 月 24 日 11:04:20（北京时间，UTC+8）](https://github.com/VeriticalAxis/notes-blog/actions/runs/45316826035/job/138185707984)
- **首篇文章** [从波动光学理解光路](https://veriticalaxis.github.io/notes-blog/notes/wave-optics-light-path/)

## 配置方式

### 本地运行

使用 Node.js 24。在本项目目录打开 Windows PowerShell，运行以下命令。

```powershell
npm.cmd ci
npm.cmd run dev
```

打开 [本地首页](http://localhost:4321/)。运行 `npm.cmd run build` 可以生成部署用的 `dist/`。

### Markdown 渲染

在 [`astro.config.mjs`](astro.config.mjs) 中，Unified 负责解析 Markdown，`remark-math` 识别公式，`rehype-katex` 将公式渲染成网页内容。宽表格和独立公式的横向滚动由 [`src/rehype-scrollable.mjs`](src/rehype-scrollable.mjs) 配置。

### GitHub Pages

1. 在仓库的 **Settings → Pages** 中，将 **Source** 设为 **GitHub Actions**。 [Pages 设置](https://github.com/VeriticalAxis/notes-blog/settings/pages)
2. [部署工作流](.github/workflows/deploy.yml) 使用 Node.js 24 构建，每次推送到 `main` 时自动发布，也可在 **Actions → Deploy to GitHub Pages** 手动运行。
3. Astro 在 GitHub Actions 中读取 `GITHUB_REPOSITORY`，为当前仓库生成 `/notes-blog/` 路径。本地预览使用 `/`。

## 添加文章

在 `src/content/notes/` 新建 Markdown 文件。文件名决定文章网址，标题和简介写在文件开头，`date` 可以省略。正文从段落或二级标题开始，页面会用 `title` 生成一级标题。

```markdown
---
title: 我的新笔记
description: 一句话概括这篇笔记。
---

这里开始写正文。行内公式用 $...$，独立公式用两行 $$ 包围。
```

在本地预览文章后，从项目目录提交并推送。

```powershell
git add src/content/notes/
git commit -m "Update notes"
git push origin main
```

这个仓库是公开的，提交的 Markdown 源文件也可被浏览。
