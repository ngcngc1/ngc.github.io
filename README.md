# 宁国琛个人学术主页 · 维护说明

网站地址：<https://www.ningguochen.net/>（GitHub Pages 自动发布，本仓库 `main` 分支即线上内容）

**一句话原则：日常维护只改 `content.js` 一个文件，图片放进 `images/` 文件夹。提交后 1–2 分钟线上自动更新。**

---

## 1. 文件结构

| 文件 / 文件夹 | 作用 | 是否需要经常修改 |
| --- | --- | --- |
| `content.js` | **全部网站内容**：个人信息、研究方向、代表成果（含视频）、论文、项目、联系方式 | ✅ 日常维护只改它 |
| `images/` | 照片与论文图片摘要 | ✅ 新增论文时上传图片 |
| `videos/` | 演示视频（mp4）。首次上传视频时创建 | 按需 |
| `index.html` | 页面结构、样式（清华紫主题）与交互逻辑 | 一般不用动 |
| `CNAME` | 绑定域名 `www.ningguochen.net` | ⚠️ 请勿删除或修改 |
| `README.md` | 本说明 | — |

> 仓库根目录下旧版网站遗留的图片（如 `nc2026.jpg`、`tmrb2025.jpg` 等）新版已不再使用，新版图片全部在 `images/` 中。旧文件可保留，也可随时删除，不影响网站。

---

## 2. 怎么改（两种方式任选）

### 方式 A：在 GitHub 网页上直接改（推荐，最简单）

1. 打开仓库 → 点击 `content.js` → 右上角 ✏️（Edit this file）
2. 修改内容 → 右上角 **Commit changes** → 再点一次 **Commit changes**
3. 等 1–2 分钟，刷新 <https://www.ningguochen.net/>（看不到变化时按 `Ctrl + F5` 强制刷新）

上传图片 / 视频：进入 `images/`（或 `videos/`）文件夹 → **Add file → Upload files** → 拖入文件 → **Commit changes**。

### 方式 B：本地修改后推送

```bash
git clone https://github.com/ngcngc1/ngc.github.io.git
# 编辑 content.js，双击 index.html 即可在浏览器里本地预览
git add . && git commit -m "update" && git push
```

---

## 3. 常见维护任务

### 3.1 新增一篇论文

1. 把图片摘要上传到 `images/`，例如 `tro2027.jpg`
2. 打开 `content.js`，找到 `publications: [`，在**最前面**粘贴一段（注意结尾的逗号）：

```js
    {
      year: 2027,
      title: "论文标题",
      authors: "First Author†, Second Author†, Guochen Ning*",
      venue: "IEEE Transactions on Robotics",
      note: "",
      link: "https://doi.org/xxxx",
      image: "tro2027.jpg",
      themes: ["us", "auto"]
    },
```

各字段含义：

| 字段 | 说明 |
| --- | --- |
| `year` | 年份（数字，不加引号）。年份筛选菜单会自动更新 |
| `authors` | 通讯作者加 `*`，共同一作加 `†`。`Guochen Ning` / `G Ning` 会**自动加粗** |
| `venue` | 期刊或会议名 |
| `note` | 可选的紫色小标签，如 `"Oral"`、`"Early Accept"`、`"Best Paper"`；没有就写 `""` |
| `link` | 论文链接；没有就写 `""`（标题将不可点击） |
| `image` | `images/` 中的文件名；没有就写 `""`（显示占位块） |
| `themes` | 所属研究方向，可多选，见下表；不属于任何方向写 `[]` |

| 代号 | 研究方向 |
| --- | --- |
| `"us"` | 机器人超声 Robotic Ultrasound |
| `"design"` | 医疗机器人结构设计 Medical Robot Structural Design |
| `"auto"` | 自主手术操作与机器人学习 Autonomous Surgical Manipulation & Robot Learning |
| `"imaging"` | 医学影像分析 Medical Image Analysis |

论文总数、各方向篇数、首屏数字、筛选按钮上的计数都会**自动重新统计**，无需手动修改。

> 目前有 11 篇较早的论文（2018–2023）`link` 为空，因为旧版网站上它们的 DOI 是占位符。补上真实链接即可。

### 3.2 给代表成果添加演示视频

代表成果在 `content.js` 的 `featured.items` 中，每项都有一个 `video` 字段，现在是空的 `""`（页面显示图片摘要和 “Demo video coming soon”）。填入后自动出现播放按钮，三种写法任选：

| 方式 | 写法 | 说明 |
| --- | --- | --- |
| 本地视频 | `video: "videos/nc2026.mp4"` | 把 mp4 上传到 `videos/` 文件夹。网页上传单个文件上限 25 MB，建议压缩到 20 MB 以内（1080p、H.264 编码） |
| B 站 | `video: "https://www.bilibili.com/video/BV1xxxxxxxxx"` | 直接粘贴视频页地址，国内访问最稳定，适合较长的视频 |
| YouTube | `video: "https://www.youtube.com/watch?v=xxxxxxxxxxx"` | 国内无法访问，仅适合面向海外 |

### 3.3 更换 / 增减代表成果

在 `featured.items` 中修改、复制或删除整段 `{ ... }` 即可，数量不限（建议 3–5 个）。

- `tab`：切换按钮上的短标题
- `image`：封面图（`images/` 中的文件名）
- `tags`：标签文字，可自由填写
- 其余字段含义与论文相同

### 3.4 修改研究方向

在 `research.directions` 中修改 `title`（英文）、`titleZh`（中文）、`desc`（简介）、`tags`、`image`（配图）。

⚠️ `id`（`us` / `design` / `auto` / `imaging`）是论文归类用的代号，**不要改**；如果新增方向，起一个新的 `id`，并在对应论文的 `themes` 里使用它。

### 3.5 修改个人信息、照片、首屏文字

都在 `profile` 中：姓名、职称、单位、首屏大标题（`headline` + 紫色的 `headlineAccent`）、简介 `bio`、格言 `motto`、邮箱、学术主页链接 `links`。

换照片：上传新照片到 `images/` 并把 `photo` 改为新文件名（建议竖版，宽 ≥ 800 px）。

首屏下方的四个数字在 `stats` 中，可用 `{publications}`、`{directions}`、`{piProjects}`、`{yearRange}` 自动统计，也可以直接写固定文字（如 `"¥2.0M"`）。

### 3.6 更新科研项目

`projects.pi` 是主持项目（左侧表格），`projects.investigator` 是参与项目（右侧卡片），增删一行即可。

### 3.7 修改联系方式

`contact.rows` 中每行一条；有 `url` 则显示为链接，`url: ""` 则为纯文字。

### 3.8 较少用到的修改（需要改 `index.html`）

| 需求 | 位置 |
| --- | --- |
| 更换主题色 | `<style>` 开头的 `--accent:#660874`（清华紫）及其下方几个深浅变体 |
| 浏览器标签页标题、搜索引擎摘要 | `<head>` 中的 `<title>` 和 `<meta name="description">` |
| 导航栏栏目名称 | `<nav class="nav">` 部分 |
| 论文列表默认显示条数（现为 10 条，其余点 “Show all” 展开） | 脚本中的 `INITIAL=10` |

---

## 4. 图片规范

- 格式 `jpg` 或 `png`，文件名用**英文小写、数字、下划线**，不要有空格和中文（推荐 `期刊缩写+年份.jpg`，如 `tbme2026.jpg`）
- 文件名大小写必须与 `content.js` 中完全一致（`MIA2026.jpg` ≠ `mia2026.jpg`）
- 宽度 1200–1600 px 足够，单张尽量 < 300 KB；过大的图请先压缩
- 图片摘要建议白色背景、横版（约 16:9 或 2:1）

---

## 5. 出错了怎么办

**页面顶部出现黄色提示条 “content.js 未能加载或存在语法错误”，或页面大片空白** —— 说明刚才的修改有格式错误，常见原因：

1. 两段 `{ ... }` 之间漏了逗号 `,`
2. 引号不成对，或用了中文引号 `“ ”` 来包裹文字（包裹文字必须用英文 `"`）
3. 文字内部出现了英文双引号（请改成中文引号，或写成 `\"`）
4. 括号 `{ }` `[ ]` 不成对

**还原到之前的版本：** 仓库页面 → 点击 `content.js` → 右上角 **History** → 在出错前的那次提交右侧点 `<>`（Browse repository at this point）→ 打开 `content.js` 复制全部内容 → 回到最新版的 `content.js` 编辑页，全选粘贴覆盖后提交。所有历史版本 GitHub 都会保留，不用担心改坏。

**图片不显示** —— 检查文件是否在 `images/` 中、文件名（含大小写和后缀）是否与 `content.js` 完全一致。

**改了但线上没变化** —— 等 1–2 分钟后 `Ctrl + F5` 强制刷新；仍无变化可在仓库的 **Actions** 页查看 `pages build and deployment` 是否成功。
