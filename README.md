# 日记博客（Next.js + shadcn/ui）

这个博客用于记录：

- 随机日记
- 工作中遇到的问题和难点
- 一些个人想法

## 1. 站点配置与 i18n

项目已升级为原生 i18n（不再依赖 Google 翻译脚本），通过语言按钮在中文/英文之间切换。

文案配置文件：

- `config/site-content.zh.json`
- `config/site-content.en.json`

你可以在这两个文件里修改：

- 站点标题、描述、导航
- 首页文案
- 关于我（姓名、职位、公司、地点）
- 社交链接（X / Reddit / GitHub）
- 标签页和搜索文案
- 404、评论提示、Footer 文案

## 2. 从零创建博客仓库（详细）

### 第一步：在 GitHub 创建仓库

1. 打开 GitHub，点击 `New repository`
2. 仓库名建议：`blog`（可自定义）
3. 选择 `Public`（便于 SEO）
4. 勾选 `Add a README` 可不勾，当前项目已有 README
5. 创建仓库

### 第二步：把本地项目推到这个仓库

在 `D:\AI\diary-blog` 执行：

```bash
git init
git add .
git commit -m "init: personal blog"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

## 3. 本地运行

```bash
npm install
npm run dev
```

访问：`http://localhost:3000`

## 4. 写文章（Markdown）

在 `posts/` 新增 `.md` 文件：

```md
---
title: 今天遇到的一个模型问题
date: 2026-03-09T20:00:00+08:00
description: 一句话摘要
tags:
  - 工作复盘
  - AI
slug: model-issue-log
---

正文...
```

支持字段：

- `title`
- `date`
- `description`
- `tags`
- `slug`（可选）
- `draft`（可选，`true` 不发布）

## 5. Giscus（GitHub 登录留言）详细教程

### 前置条件

- 你已经有博客 GitHub 仓库
- 该仓库已开启 `Discussions`

### 第一步：开启 Discussions

1. 进入你的博客仓库
2. 点击 `Settings`
3. 找到 `Features`
4. 勾选 `Discussions`

### 第二步：安装 Giscus App

1. 打开 [https://github.com/apps/giscus](https://github.com/apps/giscus)
2. 点击 `Install`
3. 选择你的账号
4. 选择刚创建的博客仓库并授权

### 第三步：在 giscus.app 生成参数

1. 打开 [https://giscus.app/zh-CN](https://giscus.app/zh-CN)
2. 填入仓库：`<用户名>/<仓库名>`
3. 选择 Discussion 分类（建议 `General`）
4. 页面会生成一段 script，里面有关键参数：

- `data-repo`
- `data-repo-id`
- `data-category`
- `data-category-id`

### 第四步：写入项目环境变量

在项目根目录新建 `.env.local`：

```bash
NEXT_PUBLIC_SITE_URL=https://<你的域名或vercel域名>
NEXT_PUBLIC_GISCUS_REPO=<用户名>/<仓库名>
NEXT_PUBLIC_GISCUS_REPO_ID=<从giscus页面复制>
NEXT_PUBLIC_GISCUS_CATEGORY=General
NEXT_PUBLIC_GISCUS_CATEGORY_ID=<从giscus页面复制>
```

### 第五步：本地验证

```bash
npm run build
npm run dev
```

打开任意文章页，底部应出现 Giscus 留言区。

## 6. 部署到 Vercel

1. 打开 Vercel，`Add New Project`
2. 选择你的博客仓库并导入
3. 在 `Project Settings -> Environment Variables` 中，添加和 `.env.local` 一样的变量
4. 点击 Deploy
5. 部署后再次打开文章页，确认留言区正常

## 7. SEO 与检索能力（已内置）

- 页面 Metadata（标题、描述、OG、Twitter）
- `sitemap.xml`
- `robots.txt`
- `feed.xml`（RSS）
- 标签分类与站内搜索（标题/摘要/标签/正文）

## 8. 关键目录

- `config/site-content.zh.json`：中文文案
- `config/site-content.en.json`：英文文案
- `posts/`：Markdown 文章
- `app/`：页面路由
- `lib/posts.ts`：文章解析、搜索数据、标签聚合
- `lib/site-content.ts`：i18n 字典与语言选择
- `lib/site.ts`：域名和 Giscus 运行时配置
- `.env.local`：本地环境变量（不提交）