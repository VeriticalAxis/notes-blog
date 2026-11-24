# 个人笔记

这是一个用 Astro 构建的静态博客。文章存放在 `src/content/notes/`，第一篇是《从波动光学理解光路》。

## 本地运行

使用 Node.js 24。在本项目目录打开 Windows PowerShell，运行以下命令。

```powershell
npm.cmd ci
npm.cmd run dev
```

打开 [本地首页](http://localhost:4321/)。运行 `npm.cmd run build` 可以生成部署用的 `dist/`。

## 添加文章

在 `src/content/notes/` 新建 Markdown 文件。文件名决定文章网址，标题和简介写在文件开头，`date` 可以省略。正文从段落或二级标题开始，页面会用 `title` 生成一级标题。

```markdown
---
title: 我的新笔记
description: 一句话概括这篇笔记。
---

这里开始写正文。行内公式用 $...$，独立公式用两行 $$ 包围。
```

## 发布到 GitHub Pages

项目仓库是 [VeriticalAxis/notes-blog](https://github.com/VeriticalAxis/notes-blog)。文章在本地预览后，从项目目录提交并推送到 `main`。

```powershell
git add src/content/notes/
git commit -m "Update notes"
git push origin main
```

在仓库的 **Settings → Pages** 里选择 **GitHub Actions** 作为发布源。每次推送到 `main` 都会触发部署，也可以在 **Actions → Deploy to GitHub Pages** 里手动运行。部署成功后，**Settings → Pages** 会显示站点地址。

构建会读取 GitHub 仓库名来生成站点路径，同时支持 `用户名.github.io` 和 `用户名.github.io/仓库名/`。公开仓库中的文章源文件也可被浏览，提交时只保留准备公开的内容。
