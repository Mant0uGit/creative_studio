# 砚边工作室 · 个人创作作品集网站

一间独立创作工作室的个人主页：用一个安静、有辨识度的中文作品集网站，长期承载**文学创作、独立游戏与创意实验**。

视觉概念是「**纸页与沙盘**」：宣纸底色、墨色文字、朱砂与黛青点缀；宋体负责标题与长文阅读，黑体负责界面。所有封面、图版与概念画面都是本项目原创的本地 SVG，不依赖外部图片、字体 CDN 或第三方脚本。

> **当前阶段：本地可运行的第一版。** 尚未购买域名、未配置备案、未连接任何云托管、未执行 GitHub 推送或公网部署。
> **发布策略：** 源码保存在 GitHub **Private（私有）** 仓库，不开启 GitHub Pages；公网托管目标为 **腾讯云 EdgeOne Pages（现控制台称 EdgeOne Makers）**，站点部署在域名根路径，并计划由 `main` 分支自动构建发布。
> 工作室名称「砚边工作室」、封面、简介与联系方式都是可替换的占位内容。
> 目前所有作品分别处于「构思中」「创作中」「开发中」，**没有已发布作品、没有试玩/下载链接、也没有奖项或玩家数量等未经提供的数据**。游戏详情页的图片均已明确标注为「概念示意 · 非实机画面」。

---

## 界面预览

第一版页面截图（完整页面为长图，可点击查看原图）：

| 首页 · 桌面端 | 首页 · 移动端 |
| --- | --- |
| [![首页桌面端](preview/home-desktop.png)](preview/home-desktop.png) | [![首页移动端](preview/home-mobile.png)](preview/home-mobile.png) |

| 三国策略推演 · 详情页 | 关于工作室 |
| --- | --- |
| [![三国策略推演详情页](preview/games-sanguo-strategy-desktop.png)](preview/games-sanguo-strategy-desktop.png) | [![关于页面](preview/about-desktop.png)](preview/about-desktop.png) |

更多截图见 `preview/`：移动端导航展开、文字创作列表、文字作品详情（移动端）、游戏作品列表。这些截图不参与站点构建与部署。

---

## 1. 本地启动

环境要求：**Node.js ≥ 22.23.4**（本项目在 Node v24.15.0、npm 11.12.1 下完成验证），不需要 pnpm 或全局安装 Astro。

```bash
npm install        # 安装依赖
npm run dev        # 启动开发环境：http://localhost:4321/
npm run build      # 构建静态站点到 dist/
npm run preview    # 预览构建结果：http://localhost:4321/
npm run check      # Astro + TypeScript 检查
```

第一次打开若 4321 端口被占用，Astro 会自动换一个端口，以终端输出为准。

---

## 2. 当前页面

共生成 13 个静态页面（12 个内容页 + 1 个 404）：

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 开篇宣言与原创图版、案头状态、精选作品、两条创作路径、最近更新、关于工作室 |
| 文字创作 | `/writings/` | 文字作品列表（封面、标题、简介、分类、状态、日期、标签） |
| 文学作品详情 | `/writings/<id>/` | 目前两篇：`chuxiao`（出鞘）、`wuxia-project`（武侠小说项目（暂名）） |
| 游戏作品 | `/games/` | 游戏项目列表（三国策略推演、新作预留位） |
| 游戏项目详情 | `/games/<id>/` | 目前两个：`sanguo-strategy`、`next-game` |
| 创作日志 | `/journal/` | 按时间倒序的日志列表 |
| 日志详情 | `/journal/<id>/` | 目前三篇：工作室手记、出鞘创作札记、三国策略推演开发手记 |
| 关于 | `/about/` | 工作室定位、正在做的三件事、创作方式、联系方式 |
| 404 | `/404.html` | 自定义「这一页还没有写出来」页面 |

所有页面共用统一的页头、移动端导航、页脚、字体、颜色与间距系统；标题与描述为每个页面单独生成，包含 canonical、Open Graph、Twitter Card，并输出 `public/og-cover.png`（1200×630）作为分享封面。

---

## 3. 项目目录结构

```text
.
├─ astro.config.mjs           # Astro 配置（site / base / 静态输出）
├─ edgeone.json               # EdgeOne Makers 构建配置（npm run build / dist / Node 24.11.0）
├─ package.json               # 仅 astro + TypeScript + @astrojs/check，无 UI 框架
├─ tsconfig.json
├─ .gitignore                 # 忽略 node_modules、dist、.astro、.env*、.dsh 等
├─ public/
│  ├─ art/studio-plate.svg         # 首页原创图版《纸页与沙盘》
│  ├─ covers/                      # 作品封面（原创 SVG）
│  │  ├─ chuxiao.svg
│  │  ├─ wuxia-project.svg
│  │  ├─ sanguo.svg
│  │  └─ next-game.svg
│  ├─ images/sanguo/               # 三国策略推演的概念示意图（原创 SVG）
│  │  ├─ concept-map.svg
│  │  └─ concept-event.svg
│  ├─ favicon.svg                  # 朱砂印章 favicon
│  └─ og-cover.png                 # 1200×630 社交分享封面
├─ src/
│  ├─ config.ts                    # 全局配置：名称、标语、导航、联系方式
│  ├─ content.config.ts            # 三套内容集合的 schema（Astro Content Layer）
│  ├─ content/
│  │  ├─ writings/                 # 文学作品 Markdown
│  │  ├─ games/                    # 游戏项目 Markdown
│  │  └─ journal/                  # 创作日志 Markdown
│  ├─ components/                  # Header、Footer、WorkFeature、WorkCard、JournalRow、Notice 等 10 个组件
│  ├─ layouts/BaseLayout.astro     # HTML 骨架 + SEO 元信息
│  ├─ lib/                         # 日期格式化、状态样式、base 路径处理
│  ├─ pages/                       # 首页、列表页、详情页、关于、404
│  └─ styles/global.css            # 设计令牌与全局样式
├─ .dsh/skills/web-artifact-designer/   # 本次使用的设计 skill（本地参考，不参与网站运行）
└─ README.md
```

说明：

- 采用 **Astro 7.5.3** 当前推荐的 **Content Layer**：`src/content.config.ts` + `glob()` loader + `astro/zod` 定义 schema；不使用已过时的 `src/content/config.ts` 与旧版内容 API。
- 运行时依赖只有 `astro`；`typescript` 与 `@astrojs/check` 仅用于开发检查。没有 React/Vue、Tailwind、客户端路由或多余框架，页面不发送 JavaScript 包（移动导航用原生 `<details>` 实现）。
- `package-lock.json` 已提交，锁定可复现的依赖版本。
- `.dsh/` 只保留在本机、被 `.gitignore` 忽略，不会提交到仓库；`node_modules/`、`dist/`、`.astro/` 与 `.env*` 同样不会提交。原 GitHub Pages 工作流与 `public/.nojekyll` 已移除。

---

## 4. 设计系统速览

- **概念**：纸页与沙盘 —— 写作如手稿，游戏如推演；首页图版把「手稿纸页 → 墨色山峦 → 沙盘网格」连成同一张画面。
- **色彩**（`src/styles/global.css` 的 `:root`）：宣纸 `#f4efe6`、深纸 `#ebe3d5`、墨色 `#1c1916`、暖灰 `#6a6156`、朱砂 `#a63a27` / `#882c1c`、黛青 `#1f2c2a`、赭金 `#c39a55`。
- **字体**：标题、作品名与长文正文使用 `Noto Serif SC / Source Han Serif SC / Songti SC / STSong / SimSun` 宋体栈；导航、按钮、标签使用 `Noto Sans SC / PingFang SC / Microsoft YaHei` 黑体栈。全部为系统/本机字体回退，不加载外部字体 CDN。实际渲染验证显示本机使用了 **Noto Serif SC** 与 **Noto Sans SC**。
- **版式**：内容最大宽度 1240px，流式留白 `clamp()`，4 的倍数间距刻度；标题排版偏向文学杂志与独立设计工作室——细线分隔、编号眉题、非对称跨页、局部深色面板。
- **组件**：直角/2px 圆角的按钮与标签、编号式状态点（构思中/创作中/开发中/已发布）、带偏移描边的封面、带偏移边框的跨页作品展示、竖排寄语与印章元素。
- **响应式**：断点 960 / 900 / 720 / 560 px；900px 以下切换为移动端导航；关键标题在 1440 / 768 / 390 px 三档宽度下逐行验证无「孤字」折行。
- **可访问性**：语义化标题层级、跳过导航链接、`aria-current`、alt 文本、`:focus-visible` 焦点轮廓、`prefers-reduced-motion` 降级、正文/标签对比度达到 WCAG AA（自动检查全部通过）。

---

## 5. 内容管理：添加与修改

所有内容都放在 `src/content/` 下，**新增一个 Markdown 文件，就自动多一张列表卡片和一个详情页**。文件名（去掉 `.md`）就是详情页 URL 的 `id`，建议用英文小写与连字符，例如 `my-new-story.md` → `/writings/my-new-story/`。

### 5.1 添加一篇文字作品

1. 在 `src/content/writings/` 新建 `<id>.md`。
2. 把封面图放进 `public/covers/`（支持 `svg / png / jpg / jpeg / webp / avif`），在 frontmatter 里写 `/covers/文件名`。
3. 复制下面的模板并修改：

```markdown
---
title: 作品标题
description: 一两句简介，会出现在列表卡片、详情页导语和 SEO 描述里。
date: 2027-01-15
category: 短篇 · 武侠
cover: /covers/my-new-story.svg
coverAlt: 封面的文字描述（可选，建议填写）
status: 创作中
featured: false
tags:
  - 武侠
  - 短篇
notice: 这篇作品仍在创作中，下面是创作说明，不是完整正文。（可选）
---

## 创作说明

正文从这里开始，使用普通 Markdown 书写。

## 试笔片段

> 引用会以朱砂竖线样式显示。

- 列表项会带朱砂圆点
- 支持 `##` / `###` 标题、加粗、链接、表格等常规 Markdown
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 标题 |
| `description` | 是 | 简介 / 摘要 |
| `date` | 是 | 写成 `YYYY-MM-DD` 即可（YAML 会解析成日期，schema 已兼容） |
| `category` | 是 | 分类，如 `短篇 · 武侠`、`互动小说`、`随笔` |
| `cover` | 是 | 以 `/covers/...` 开头的 public 图片路径 |
| `coverAlt` | 否 | 封面替代文本；不填则页面用「标题 + 封面」 |
| `status` | 是 | 只能是：`构思中` / `创作中` / `开发中` / `已发布` |
| `featured` | 是 | `true` 时进入首页「精选作品」（目前论文与游戏混排按日期倒序；首页精选只展示被标记的作品） |
| `tags` | 是 | 字符串数组，可为空 `[]` |
| `notice` | 否 | 显示在正文顶部的状态提示框（详见 `Notice.astro`） |

> 写作中的作品建议如实使用「创作中」或「构思中」，并填写 `notice` 说明正文并非完稿。`《出鞘》` 目前只含创作说明与一句话示例片段，没有代写大段正文；可在 `src/content/writings/chuxiao.md` 直接替换为你的正式稿。

### 5.2 添加一个新游戏

1. 在 `src/content/games/` 新建 `<id>.md`。
2. 封面放到 `public/covers/`，截图放到 `public/images/<项目名>/`。
3. 模板：

```markdown
---
title: 新游戏标题
description: 一两句项目简介。
date: 2027-02-01
category: 独立游戏
cover: /covers/new-game.svg
coverAlt: 封面描述（可选）
status: 开发中
featured: false
tags:
  - 独立游戏
  - 策略
notice: 游戏仍在开发中，目前没有可公开的试玩或下载版本。（可选）
screenshots:
  - src: /images/new-game/shot-01.png
    alt: 实机截图的内容描述
    caption: 沙盘界面与部队部署
    concept: false
links: []
---

## 玩法与特色

- **特色一**：说明文字
- **特色二**：说明文字

## 开发状态

如实写明当前进度与暂未公开的内容。
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| 通用字段 | 是 | 与文字作品相同：`title`、`description`、`date`、`category`、`cover`、`status`、`featured`、`tags`（另可选 `coverAlt`、`notice`） |
| `screenshots` | 是 | 数组，可为 `[]`；每项含 `src`（`/images/...`）、`alt`、可选 `caption`、`concept`（布尔，默认 `false`）。`concept: true` 时详情页会在图注显示「概念示意 · 非实机画面」，并在区块说明中注明全部为概念图 |
| `links` | 是 | 真实存在的试玩 / 下载 / 外部项目链接数组，可为 `[]`。每项：`label`（按钮文字）、`url`（必须是合法 URL）、`type`（`试玩` / `下载` / `外部项目`）。**没有真实链接就保持 `[]`**，详情页会显示「目前还没有可公开的试玩、下载或外部项目链接」，不会出现失效按钮 |

补充：

- `新作预留位`（`next-game.md`）是给未来作品准备的位置，当前 `screenshots: []`、`links: []`；它带有 `预留位` 标签，首页「此刻在案头」会自动过滤掉带此标签的条目。替换成真实项目时改标题、正文、配图与链接，并删掉这个标签即可。
- 现在的两张「三国策略推演」图片是原创界面概念图（`concept: true`），不是实机截图；有真实截图后改 `src`、`alt`、`caption` 并把 `concept` 设为 `false`。

### 5.3 添加一篇创作日志

在 `src/content/journal/` 新建 `<id>.md`，例如 `2027-01-20-new-notes.md`：

```markdown
---
title: 新日志标题
description: 一句话摘要，会显示在列表和页面导语。
date: 2027-01-20
category: 创作日志    # 可用：工作室手记 / 创作日志 / 开发手记 等任意文本
tags:
  - 标签一
  - 标签二
# cover: /covers/optional.svg   # 可选，日志默认不显示封面
---

## 小节标题

日志正文，Markdown 书写。
```

日志不需要 `status` 与 `cover`；`cover` 可选、`featured` 与 `tags` 有默认值。所有日志按日期倒序，详情页底部自动列出最近两篇其他日志。

### 5.4 修改网站名称、简介与联系方式

统一改 `src/config.ts`：

```ts
export const site = {
  name: '砚边工作室',        // 浏览器标题、页头/页脚、关于页
  shortName: '砚边',
  seal: '砚',               // 印章里的单字，建议只放一个汉字
  englishName: 'YANBIAN STUDIO',
  tagline: '在纸上推演，在规则里写人。',
  description: '……',        // 首页/默认 SEO 描述
  intro: '……',              // 首页开篇段落
  established: '2026',
  contact: {
    email: '',              // 填上真实邮箱后，关于页自动出现 mailto 按钮
    note: '联系渠道还在整理中，稍后会在这里补充。',
  },
  social: [],               // 例：{ label: 'GitHub', href: 'https://github.com/your-name' }
  // …导航 nav 也可在此调整
};
```

- 名称、标语也硬编码在首页主标题与部分文案中（例如 `index.astro` 的 H1 与 about 文案），如需整体改名请一同全局搜索替换。
- 改主题色、字体栈、间距刻度：改 `src/styles/global.css` 的 `:root` 变量即可，全站会一起生效。
- 修改 `public/og-cover.png` 可在品牌变化后替换为新的 1200×630 分享图（当前由本项目的设计稿导出，是一张静态图片）。

---

## 6. 发布策略：GitHub Private 仓库 + 腾讯云 EdgeOne Pages

本项目采用**私有源码仓库 + 静态站点托管**分离的策略：

- **GitHub 私有仓库**：只负责保存源码、Markdown 内容与版本历史。仓库必须保持 **Private**，不要开启 GitHub Pages。
- **腾讯云 EdgeOne Pages（当前控制台名称为 EdgeOne Makers）**：通过 GitHub 授权读取私有仓库，在自己的构建环境中执行 `npm install` 与 `npm run build`，并把 `dist/` 作为静态站点发布到公网。
- **根路径部署**：`astro.config.mjs` 固定 `base: '/'`，站内链接和资源全部使用 `/...` 根路径，不再读取或依赖 GitHub Pages 的 `BASE_PATH`。

### 6.1 仓库已具备的发布配置

| 项目 | 值 / 位置 |
| --- | --- |
| 安装命令 | `npm install`（根据 `package-lock.json` 安装） |
| 构建命令 | `npm run build`（即 `astro build`） |
| 输出目录 | `dist` |
| 构建 Node | `24.11.0`（Astro 7.5.3 要求 Node ≥ 22.23.4；EdgeOne Makers 预装版本中必须选 24.x） |
| 平台覆盖配置 | `edgeone.json` 已写入 `installCommand`、`buildCommand`、`outputDirectory`、`nodeVersion`，优先级高于控制台 |
| 站点地址 | 可选环境变量 `SITE_URL`，仅影响 canonical 与 Open Graph 绝对地址；默认占位域名 |
| 根路径 | `base: '/'`，不读取 `BASE_PATH` |

`edgeone.json` 使用 EdgeOne Makers 官方字段（`buildCommand` / `outputDirectory` / `nodeVersion` / `installCommand`）。即使控制台已自动识别 Astro，也建议核对构建配置与 Node 版本。

### 6.2 创建 GitHub Private 仓库并关联本地项目

本项目已在本地完成 `git init` 与首次提交，当前**没有配置远程仓库**。创建私有仓库时：

1. 登录 GitHub，点击 **New repository**。
2. 填写仓库名（例如 `yanbian-studio`），可见性选择 **Private**。
3. **不要**勾选 “Add a README file / .gitignore / license”，避免与本地首次提交冲突。
4. 创建后在仓库页面确认 **Private** 标识；不要进入 Settings → Pages 开启任何 Pages 部署。

然后在项目目录关联远程并推送（以下命令本轮**没有执行**）：

```powershell
cd "<项目目录>"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git branch -M main
git push -u origin main
```

若使用 SSH，把远程地址换成 `git@github.com:<你的用户名>/<仓库名>.git`。推送后仓库应只有源码与文档；`node_modules/`、`dist/`、`.astro/`、`.env*`、`.dsh/` 均不应出现在 GitHub 仓库中。

### 6.3 将 Private 仓库授权给 EdgeOne Pages

1. 登录腾讯云控制台，进入 **边缘安全加速平台 EO → Makers**（即原 EdgeOne Pages；国际站对应 EdgeOne Makers）。
2. 选择 **创建项目 → 导入 Git 仓库**。
3. 在 Git 提供商处点击 **GitHub**，按页面提示完成 GitHub 授权：点击 **Authorize EO Makers**，在 GitHub 的授权页面安装 EdgeOne 的 GitHub App。
4. 授权范围选择 **Only select repositories**，只勾选这个 **Private** 仓库（如仓库属于 GitHub 组织，需要组织管理员批准安装）；点击 **Install**。
5. 回到 EdgeOne 控制台，在仓库列表中应能选到该私有仓库。若看不到，重新编辑 GitHub App 安装权限，确认目标仓库已被勾选。
6. 选择仓库后进入构建配置：Framework 选 **Astro**（平台也会自动识别），根目录 `./`、安装命令 `npm install`、构建命令 `npm run build`、输出目录 `./dist`、Node.js 版本 `24.11.0`，确认后点击开始部署。

> 私有仓库的访问由 EdgeOne 的 GitHub App 授权完成；不要把 GitHub Token 写进仓库或 `edgeone.json`。后续若在 GitHub 撤销该 App 的仓库权限，EdgeOne 将无法拉取代码并触发自动部署。

### 6.4 启用自动部署（Git 推送即发布）

1. 首次部署成功后，进入项目 **项目设置 → 环境管理**。
2. 确认 **生产** 环境关联分支为 `main`（或你实际推送的生产分支），并确保 **自动部署** 处于开启状态。`main` 分支每次新的提交推送后，EdgeOne Makers 会自动拉取最新提交、重新执行构建并更新线上生产部署。其它分支默认进入预览环境（可按需关闭预览环境的自动部署）。
3. 在 **项目设置 → 环境变量** 中（可选）：等绑定正式域名后，为生产环境添加 `SITE_URL=https://你的正式域名`，保存后重新部署一次以刷新 canonical 与 og:url。未设置时 canonical 使用占位地址，不影响页面访问。
4. 首次部署后先检查预览 / 生产域名：首页、`/_astro/` 样式资源、`/writings/`、`/games/`、`/journal/`、`/about/`、封面 SVG 与 `/404.html` 是否都从根路径加载；确认无误后再绑定自定义域名。
5. 后续发布流程：本地修改 → `npm run check && npm run build` 自检 → `git add` / `git commit` → `git push origin main` → 等待 EdgeOne Makers 自动部署完成。

> 本项目不需要 GitHub Actions 工作流，原 GitHub Pages 工作流与 `public/.nojekyll` 已移除。GitHub Pages **不启用**；GitHub 仅作为私有代码托管。
> 功能名称以控制台当前显示为准；官方文档：[导入 Git 仓库](https://pages.edgeone.ai/zh/document/importing-a-git-repository)、[快速部署网站](https://cloud.tencent.com/document/product/1552/119338)、[构建指南](https://cloud.tencent.com/document/product/1552/127392)、[edgeone.json](https://cloud.tencent.com/document/product/1552/127389)。
> 本轮仅完成本地配置与检查，未推送仓库、未在 EdgeOne 创建项目，也未执行远端构建。

---

## 7. 已验证内容（本地第一版）

- `npm run check`：**0 errors / 0 warnings / 0 hints**。
- `npm run build`：**13 个页面全部生成**（详见第 2 节）。
- 自动化浏览器验证（Chrome，桌面 1440×900、平板 768×1024、手机 390×844 三档，覆盖全部 13 个路由）：
  - 0 个控制台错误、0 个未捕获异常、0 个请求失败；
  - 图片全部加载成功（含懒加载 SVG 与 PNG）；每页恰好一个 `<h1>`，标题层级完整；
  - 无横向滚动溢出；标题在关键断点逐行检查后无异常孤字折行；
  - 12 个站内路径全部返回 HTTP 200，站内锚点（`#position`、`#now`、`#way`）全部存在；
  - 主要文字 / 按钮 / 标签对比度检查通过 WCAG AA；
  - 移动菜单可以打开并正确跳转到对应页面。
- 桌面端 / 平板 / 移动端的界面截图保存在 `preview/` 目录（不参与站点构建与部署，仅作预览参考）。
- 发布配置调整后重新执行 `npm run check` 与 `npm run build` 均通过，13 个页面仍正常生成；即使环境中残留 `BASE_PATH=/studio-demo`，构建产物仍只使用 `/_astro/` 与 `/writings/` 等根路径，说明站点不依赖 GitHub Pages 子路径；`edgeone.json` 已通过 JSON 解析校验。远端 EdgeOne 构建未在本轮执行（未推送、未部署）。

## 8. 下一轮值得完善的地方

1. **替换占位内容**：给工作室起最终名字、补上真实邮箱 / 社交链接，并替换 `public/og-cover.png`；把《出鞘》的试笔扩成正式正文，把武侠项目的设定逐渐写实。
2. **接入真实作品素材**：为《三国策略推演》替换实机截图与试玩/下载链接；为下一款游戏补上真实封面与开发记录。在此之前不要移除「概念示意」标记。
3. **发布与域名**：推送到 GitHub Private 仓库后，在 EdgeOne Makers 中导入并授权，确认 `main` 生产分支自动部署；后续若买域名，在 EdgeOne 绑定自定义域名与 HTTPS，并设置 `SITE_URL` 后重新部署。
4. **内容增强**：可选加 RSS、`sitemap.xml`、文章标签归档页、作品上下篇导航（当前只有「其他作品」一条链接）与更细的阅读时长 / 目录（ToC）。
5. **自动生成分享图**：现在 `og-cover.png` 是静态图，后续可写脚本在构建时按品牌配置生成；主要栏目可各配一张 1200×630 分享图。
6. **真实用户测试**：当前验证为自动化检查；正式公开前建议用真实手机与微信内置浏览器快速走查一遍字体回退、长标题换行与点击手感。
