# Seevio 复刻（首页 + Image Editor + 五个工具页）

对 `https://seevio.ai/`（首页）、`https://seevio.ai/image-editor`（工具页）以及 `image-to-video` / `text-to-image` / `video-editor` / `text-to-video` / `reference-to-video` 五个工具页的 UI + 交互复刻。**零依赖静态站**（无框架、无构建），生成后台为占位实现，接上真实 API 即可用。

## 运行

```bash
node server.cjs        # http://127.0.0.1:5188
                       # / → 首页，/image-editor/、/image-to-video/、
                       # /text-to-image/、/video-editor/、/text-to-video/、
                       # /reference-to-video/ → 各工具页
# 或任意静态托管：直接部署 site/ 目录即可
```

## 结构

```
site/
  index.html          # 首页（Seedance 2.5/2.0 视频生成器落地页）
  home-data.js        # 首页数据（FAQ 全文/模型/特性/用例/评价/套餐）
  home.js             # 首页交互
  image-editor/
    index.html        # Image Editor 工具页（独立 app.js，完整验证）
  image-to-video/     # 由 gen-tools.cjs 生成（图→视频）
  text-to-image/      # 由 gen-tools.cjs 生成
  video-editor/       # 由 gen-tools.cjs 生成（模型锁定 Seedance 2.5）
  text-to-video/      # 由 gen-tools.cjs 生成（纯提示词→视频）
  reference-to-video/ # 由 gen-tools.cjs 生成（图/视频/音频多类型参考→视频）
  style.css           # 共享样式（双主题 CSS 变量 + 各页段样式）
  tiktok-red.css      # TikTok 红主题覆盖层（当前生效，加载在 style.css 之后）
  app.js              # Image Editor 专用交互
  common-tools.js     # 五工具页共享 shell（主题/导航/促销/模型下拉/页脚）
  tool.js             # 五工具页渲染引擎（按 window.PAGE 配置渲染内容与工作台）
  assets/             # feature-1..3.webp、logo、banana 图标（来自 seevio CDN）
server.cjs            # 零依赖静态服务器（含目录→index.html 解析）
gen-tools.cjs         # 由共享模板 + 每页 PAGE 配置生成三个新工具页
verify.cjs            # Image Editor Playwright 断言（31 条）
verify-home.cjs       # 首页 Playwright 断言（39 条）
verify-tools.cjs      # 三工具页结构/交互断言（标题/章节/FAQ/主题）
verify-tools2.cjs     # 三工具页工作台流程（上传→生成→结果占位）
verify-tools3.cjs     # 三工具页端到端 + 截图
shots/                # 复刻站截图（tool-*.png 为新工具页）
recon/                # 原站 HTML/截图/文案/FAQ 提取
```

## 颜色主题：TikTok 红（当前生效）

- `site/tiktok-red.css` 是**附加覆盖层**，在 `style.css` 之后加载；原 `style.css` 完全未改动。
- 全部 7 个页面（首页 + legacy `image-editor` + 5 个工具页）的 `<head>` 均已引入，`gen-tools.cjs` 模板同步，重生成不会丢。
- 配色：主红 `#FE2C55`、洋红 `#FF0050`、辅青 `#25F4EE`、黑底。按钮 / 徽章 / chips / 侧栏高亮 / 渐变标题 / CTA、定价、轮播大块背景 / 内联 SVG 图标统一改色；画廊缩略图、特性与用例的彩色图标保留原多彩渐变，避免整页死红。
- 深浅双主题均适配：浅色下强调文字自动切深红 `#D81143` 保证对比度。
- **回退原蓝色**：删掉各页 `<head>` 中 `<link rel="stylesheet" href="…tiktok-red.css"/>`（或直接删该文件）。后续调色只改这一个文件。
- 截图：`shots/tiktok-home.png`、`tiktok-home-full.png`、`tiktok-home-light.png`、`tiktok-tool.png`。

## 新增五工具页架构

- 五个页面共享同一套 shell（`common-tools.js` + `style.css`），内容/工作台由页面内联的 `window.PAGE` 配置驱动，`tool.js` 据此渲染：Hero、`What is`、Key Features、How to use、Use Cases、FAQ、CTA，以及工作台控件（上传/提示词/分辨率/比例/时长/运镜/输出格式）。
- 改文案/控件只需编辑 `gen-tools.cjs` 中的 `PAGE` 对象后重跑 `node gen-tools.cjs`，不要手改生成的 `index.html`。
- Video Editor：模型锁定为 Seedance 2.5（video editing enabled），时长随源视频。
- Text To Video：纯提示词生成，无上传控件。
- Reference To Video：多类型参考上传器（`kind: "reference"`，`accept: image/*,video/*,audio/*`，最多 6 个），缩略图按 image/video/audio 分别渲染；需至少 1 个参考 + 提示词才允许生成。

## 首页已复刻的交互

- Hero：公告胶囊、4 个模型 pill、视频工作台（Multi Reference / Image to Video / Text to Video 三 tab，切换隐藏对应控件）
- 模型下拉（New/Hot/With Audio 徽章联动）、参考素材上传（0/50 计数、缩略图、Assets/Virtual Portrait 按钮、Choose from library 占位）
- Return Last Frame / Video Edit / Video Extend 开关（开 Edit/Extend 弹模式提示框）
- Resolution 480p/720p/1080p、Duration 滑杆 4-15s、Aspect Ratio 11 档、Batch 1-10 步进
- 右侧：预览轮播（自动播放 + 箭头 + 圆点）、Seedance 2.5/2.0 Capability Guide 双 tab（Material Limits + Input Combinations 全文）
- Get Inspired 瀑布流画廊（渐变占位卡 + 播放按钮）
- Key Features 6 卡（彩色渐变图标）、Use Cases 9 卡（含标签 chips）
- How to 3 步（黑底）、Testimonials 12 条瀑布流
- Pricing：限时 50% OFF 渐变横幅（双倒计时）、Individual/Team + Monthly/Annually 切换（年付显示划线全价 + 5 折价 + Save 50% 标签）、4 档套餐卡（Max 含 Quantity Adjustment 1x-5x 滑杆联动价格）、支付方式条
- FAQ 14 条（原站答案全文）、终版蓝色渐变 CTA、页脚 5 列
- 两页共享：促销条倒计时/关闭、主题切换、导航下拉、Feedback 浮钮、toast

## 占位部分（待接后台）

- 视频生成结果 / 图片编辑结果：`home.js`、`app.js` 中的 setTimeout 占位
- Sign In / Subscribe / Download / Choose from library / Feedback：toast 占位
- 倒计时：本地假起点；画廊/预览：渐变占位卡（可换真实视频素材）

## 已复刻的交互

- 促销条：渐变横幅 + 倒计时（29:47 起，帧级跳动）+ 关闭 + Claim 锚点滚动
- 导航：AI Video / AI Image / AI Tools 悬停+点击下拉（VIDEO/IMAGE/MUSIC 分组）、语言菜单、深浅主题切换、Sign In（toast 占位）
- 左侧工具栏：VIDEO / IMAGE / MUSIC 三组、当前项高亮（移动端隐藏）
- 工作台：
  - Image to Image / Text to Image 切换（t2i 隐藏上传与 Auto 比例）
  - AI Model 下拉：5 个模型 + High Quality / Multi-Output / credits 徽章，展开显示全部 8 个，选择后名称/描述/credit 提示联动
  - 图片上传：点击 + 拖拽，n/8 计数，"n remaining" 文案，缩略图删除
  - Prompt：0/5000 计数
  - Resolution（1K/2K/4K）、Aspect Ratio（Auto+10 档，带形状示意）、Output Format（PNG/JPG）chip 选择
  - Generate：i2i 需图+prompt 才可用；点击 → spinner → 1.8s 占位结果（i2i 用上传图回显，t2i 显示占位文案），Download/Regenerate
- FAQ 手风琴、Use Cases 6 卡、Key Features 3 行图文（本地 webp）、How to use 3 步、CTA 渐变面板、页脚 5 列全量链接、Feedback 侧边浮钮

## 占位部分（待接后台）

- 生成结果：`app.js` 中 `#generateBtn` 的 setTimeout(1800) 替换为真实 API 调用
- Sign In / Download / Feedback：toast 占位
- 促销倒计时：本地假起点

## 验证

```bash
NODE_PATH=<playwright 所在 node_modules> node verify.cjs   # 31 passed, 0 failed
```
