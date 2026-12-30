# Mant0u的作品集

个人作品集网站，使用 Astro 静态构建并发布到 GitHub Pages。

- **线上地址**：<https://mant0ugit.github.io/creative_studio/>
- **源码仓库**：<https://github.com/Mant0uGit/creative_studio>
- **站点名称**：Mant0u的作品集
- **印章**：馒

## 当前栏目

| 栏目 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/creative_studio/` | 简介、近期项目、精选作品、理解世界入口、关于 |
| 文字创作 | `/creative_studio/writings/` | 文字作品列表与详情 |
| 游戏作品 | `/creative_studio/games/` | 游戏项目列表与详情 |
| 理解世界 | `/creative_studio/learning/` | AI 编写的个人课程教材库；经济学课程 `/creative_studio/learning/economics/` |
| 关于 | `/creative_studio/about/` | 网站与个人介绍 |

原「创作日志」栏目与首页「最近更新」板块已移除。

站点标语 `site.tagline` 目前为空，因此页头和页脚不显示副标题。如果想补一句，在 `src/config.ts` 填入即可自动显示。

## 本地开发

环境要求：Node.js ≥ 22.23.4（当前在 Node 24.15.0 / npm 11.12.1 下验证）。

```powershell
npm install
npm run dev       # http://localhost:4321/creative_studio/
npm run check     # Astro + TypeScript 检查
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建结果
npm run sync:learning  # 手动同步公开课程内容（dev/build/check 前也会自动执行）
```

项目配置了 GitHub Pages 项目子路径，本地地址也带 `/creative_studio/`。

## 目录结构

```text
.
├─ .github/workflows/deploy.yml  # 推送到 main 后自动构建并部署 GitHub Pages
├─ astro.config.mjs              # site / base / 静态输出
├─ package.json                  # Astro 7.5.3 + TypeScript；无 UI 框架
├─ scripts/sync-learning.mjs     # 公开文章进可提交快照；开发草稿进 .astro 忽略目录
├─ public/
│  ├─ art/studio-plate.svg       # 首页图版《纸页与沙盘》
│  ├─ covers/                    # 文字与游戏封面
│  ├─ images/                    # 游戏概念示意图
│  ├─ favicon.svg                # 馒 · 站点图标
│  └─ og-cover.png               # 1200×630 分享封面
└─ src/
   ├─ config.ts                  # 站点名称、印章、描述、导航、联系方式
   ├─ content.config.ts          # writings / games / learning 内容集合
   ├─ content/
   │  ├─ writings/               # 文字作品 Markdown
   │  ├─ games/                  # 游戏项目 Markdown
   │  └─ learning/               # 已公开课程内容的构建快照（由同步脚本生成）
   ├─ components/                # Header、Footer、WorkFeature 等组件
   ├─ layouts/BaseLayout.astro   # 页面骨架与 SEO 元信息
   ├─ lib/                       # 日期、状态、base 路径、学习内容查询
   ├─ pages/                     # 首页、文字、游戏、理解世界、关于、404
   └─ styles/global.css          # 全局设计令牌与样式
```

## 站点配置

统一修改 `src/config.ts`：

```ts
export const site = {
  name: 'Mant0u的作品集',
  seal: '馒',
  englishName: 'MANT0U PORTFOLIO',
  tagline: '', // 留空不显示；填一句则显示在移动端菜单和页脚
  description: '……',
  intro: '……',
  nav: [
    { label: '首页', href: '/', key: 'home' },
    { label: '文字创作', href: '/writings/', key: 'writings' },
    { label: '游戏作品', href: '/games/', key: 'games' },
    { label: '理解世界', href: '/learning/', key: 'learning' },
    { label: '关于', href: '/about/', key: 'about' },
  ],
  contact: { email: '', note: '……' },
  social: [],
};
```

- 站内路径继续写 `/writings/`、`/learning/` 这类相对于站点根的路径；内部会用 `src/lib/url.ts` 的 `withBase()` 自动加上 `/creative_studio/` 前缀。
- 标题、导航、正文里对旧名称「砚边工作室」和旧口号已做清理；图版、封面、favicon 中的「砚」和 `YANBIAN STUDIO` 也已改为「馒」和 `MANT0U`。

## 添加文字与游戏

文字作品放在 `src/content/writings/<id>.md`，游戏项目放在 `src/content/games/<id>.md`，新增文件会自动生成列表卡片和详情页。

文字作品示例：

```markdown
---
title: 作品标题
description: 一两句简介。
date: 2027-01-15
category: 短篇 · 武侠
cover: /covers/my-story.svg
status: 创作中
featured: false
tags:
  - 武侠
---

正文从这里开始。
```

游戏项目在通用字段之外还需要 `screenshots` 数组与 `links` 数组（可以为空），具体字段可参考 `src/content/games/` 现有文件与 `src/content.config.ts` 的校验规则。

## 理解世界课程教材库

「理解世界」是由 AI 持续编写完整课程文章、供读者阅读的个人教材库；知识库默认位于 `../1229理解世界`。课程导览与文章均以知识库 Markdown 为唯一正文来源。

### 文章位置与格式

可发布的文章放在知识库的四个目录中：

- `02_学科知识/`
- `03_专题研究/`
- `04_现实观察/`
- `05_判断与复盘/`

文章示例：

```markdown
---
title: 文章标题
category: 经济学
tags:
  - 激励机制
summary: 一句话概述，会用于课程入口和全文搜索。
updated: 2026-12-29
publish: false
---

这里开始写正文。
```

`publish` 缺省为 `false`。`00_项目管理`、`01_知识地图`、`06_参考资料`、`99_模板` 和 `attachments` 不会被同步到网站。

### 同步流程

```powershell
npm run sync:learning
```

脚本默认运行**生产安全模式**；开发时 `npm run dev` 与 `npm run check` 自动使用草稿模式。脚本会：

1. 读取外部知识库的四个文章目录；
2. 公开模式只复制 `publish: true` 的 Markdown 到 `src/content/learning/`；本地开发模式另将草稿复制到被 Git 忽略的 `.astro/learning-drafts/`；
3. 把其他草稿排除在公开快照之外。

`npm run dev` 和 `npm run check` 会同步本地草稿到 `.astro/learning-drafts/`（该目录被 Git 忽略）；`npm run build` 与 `npm run preview` 只同步已发布内容。如果电脑上没有外部知识库目录（例如 GitHub Actions 的云端构建），脚本会保留仓库里已提交的公开快照并正常继续，因此线上构建不依赖个人电脑上的文件。

**发布一篇课程文章：**

1. 在知识库中把文章写到允许公开的目录，并确认内容可公开后设置 `publish: true`；
2. 在主页目录运行 `npm run sync:learning`（或直接 `npm run build`）；
3. 检查 `src/content/learning/` 中只包含可以公开的文章；
4. `git add`、`git commit`、`git push origin main`，等待 GitHub Actions 完成部署。

> 公开文章的 Markdown 会被提交到公开的 GitHub 仓库；请勿把未公开草稿、私人附件或隐私信息放入 `publish: true` 的文章中。公开文章如需配图，请先把确认可公开的图片放入 `public/learning-assets/` 并引用。文章间的 `.md` 相对链接目前不会自动改写为阅读页地址，发布后请检查链接。

当前已公开：经济学课程导览和第一篇教学文章《经济学究竟研究什么？》。`npm run dev` 与 `npm run check` 会把未发布草稿同步到被 Git 忽略的 `.astro/learning-drafts/` 用于本地预览；`npm run build` 只把 `publish: true` 的内容放入公开快照。后续文章仍默认 `publish: false`，逐篇批准后再发布。

## 发布

仓库设置为 **Public** 后，推送到 `main` 会自动部署 GitHub Pages：

- 工作流：`.github/workflows/deploy.yml`
- 触发：`main` 分支 push 或手动运行 `workflow_dispatch`
- Node：GitHub-hosted runner 上自动安装 Node 22（满足 Astro 的 ≥22.23.4 要求）
- 构建：`npm ci` → `npm run build`（会先运行 `sync:learning`）
- 发布：`actions/upload-pages-artifact` + `actions/deploy-pages`
- 固定环境变量：`SITE_URL=https://mant0ugit.github.io`、`BASE_PATH=/creative_studio/`

日常更新：

```powershell
npm run check
npm run build
git add .
git commit -m "更新说明"
git push origin main
```

仓库需保持 Public 并使用 GitHub Actions 作为 Pages 来源。若以后需要部署到其他平台的根路径，可在构建时覆盖 `BASE_PATH=/` 与 `SITE_URL=https://你的域名`。

## 验证

- `npm run check`：0 errors / 0 warnings / 0 hints。
- `npm run build`：当前生成 12 个静态页面（首页、关于、文字列表 + 2 篇详情、游戏列表 + 2 个项目详情、理解世界、经济学课程、第一篇教学文章详情、404）。
- 无头浏览器检查：1440、768、390、360 宽度下所有主要页面无横向溢出，标题层级与移动导航正常；旧文案与旧品牌字样不再出现在构建产物中。
- 已发布经济学课程导览与《经济学究竟研究什么？》，并验证公开快照只包含这两份 `publish: true` 的内容；`publish: false` 的草稿不会进入公开快照或生产构建产物。
