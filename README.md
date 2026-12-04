# Vibe Coding Video Studio（代码生成视频实战库）

本仓库用于沉淀 **Vibe Coding（代码生成视频 / Video-as-Code）** 的完整实战工作流、提示词模板、Remotion 源码工程与渲染样片。

> 核心理念：**AI 编程 Agent（Antigravity / Gemini CLI） + 长期规范模板（`GEMINI.md`） + Remotion（React/SVG 可编程视频引擎） + Python/FFmpeg 音频合成与混流**。

---

## 一、 首支样片：《消费降级 · 够用》（60s 人文纪录片）

- **主题**：消费降级（Consumer Downgrading）
- **核心锚词**：「**够用**」（开头代表委屈与退守，结尾升华为清醒与自主）
- **成片文件**：[`out/consumer_downgrade_60s.mp4`](out/consumer_downgrade_60s.mp4)（`1920×1080` · `30fps` · `H.264 + AAC 48kHz Stereo` · `16.3 MB`）
- **配乐与踩点**：由 [`scripts/generate_audio.py`](scripts/generate_audio.py) 纯代码合成的 60s 氛围钢琴/大提琴配乐，精确设计 **`16.5s ~ 16.95s` 换气近静音** 与 **`17.00s` 低频重拍冲击**。

### 关键帧预览

| 02.0s · 开场悖论（宣纸古币） | 05.0s · 深夜清单（暗底自适配字幕） |
| :---: | :---: |
| ![02.0s](preview/frame_02_0s.png) | ![05.0s](preview/frame_05_0s.png) |

| 17.0s · 重拍零帧误差爆发「够用」 | 18.0s · 术语浮现与双光环扩散 |
| :---: | :---: |
| ![17.0s](preview/frame_17_0s.png) | ![18.0s](preview/frame_18_0s.png) |

| 22.5s · 1991 东京骤停（等高数字） | 52.0s · 结尾重新定义「够用」 |
| :---: | :---: |
| ![22.5s](preview/frame_22_5s.png) | ![52.0s](preview/frame_52_0s.png) |

### 锚词位置与分镜概览

- **锚词「够用」出现 3 次**：
  1. `00:14.4` 钩子蓄力发问（“还是终于开始问自己：什么才算「够用」？”）
  2. `00:17.0` 音乐重拍砸出（占画宽约 1/3 的巨幅「够用」+ 墨晕炸开）
  3. `00:49.0` 结尾茶纹圆环居中浮现（“原来「够用」不是退让——而是你终于不再为别人的眼光买单。”）
- 完整字幕与时间轴源码见 [`src/data/storyboard.ts`](src/data/storyboard.ts)，视觉贯穿式转场见 [`src/scenes/VisualNarrative.tsx`](src/scenes/VisualNarrative.tsx)。

### 事实核对清单
- `1991 年`：日本资产价格泡沫正式破裂的关键年份。
- `无印良品（MUJI）`：1980 年创立，1990 年代日本经济转型期逆势普及的极简实用品牌代表。
- `预防性储蓄（Precautionary Saving）`：1968 年由经济学家 Hayne Leland（海恩·利兰）在 *Quarterly Journal of Economics* 论文 *Saving and Uncertainty: The Precautionary Demand for Saving* 中正式提出理论模型。

---

## 一（续）、 第二支样片：《集成显卡 vs 独立显卡》（95s 笔记本科普动画）

- **核心类比**：电脑 = 设计公司 · CPU = 老板 · 内存 = 办公桌 · 核显 = 一人工作室 · 独显 = 高薪专业员工 + 专属高速工作台（独立显存）
- **成片文件**：[`projects/gpu-explainer-video/gpu_explainer_16x9_v3.mp4`](projects/gpu-explainer-video/gpu_explainer_16x9_v3.mp4)（`1920×1080` · `30fps` · `H.264 + AAC 48kHz Stereo` · `20.9 MB`）
- **工程与复用手册**：[`projects/gpu-explainer-video/PROJECT_GUIDE.md`](projects/gpu-explainer-video/PROJECT_GUIDE.md)
- **技术亮点**：
  - **HTML5 Canvas + Puppeteer + FFmpeg** 轻量跨平台动效管线（原生支持 Windows RTX 4060 Ti `--nvenc` 与 macOS M5 `--mac` 硬件加速）；
  - **极简科技扁平动画小人**：老板（举手机跑业务、兼职画画、过载晕眼抽帧卡顿、扩招后喝咖啡派任务）与画师（贝雷帽+耳机、4K 剪辑轨 + 120 FPS 3D 全息渲染）；
  - **零失真真人原声 + 真实科技 BGM（*Shiny Tech*）侧链自动闪避 + 45+ 处纯代码高密度音效**（[`gen_sfx_v3.py`](projects/gpu-explainer-video/gen_sfx_v3.py)）。

### 关键帧预览

| 40.5s · 核显过载（老板分身乏术 + 15 FPS） | 64.5s · 独显扩招（喝咖啡分工 + 120 FPS） |
| :---: | :---: |
| ![40.5s](projects/gpu-explainer-video/previews/frame_40_5.png) | ![64.5s](projects/gpu-explainer-video/previews/frame_64_5.png) |

---

## 二、 我们是如何从零跑通整套流程的？（实战复盘）

### 1. 基础环境准备
- **Node.js**（运行 Remotion 视频框架）
- **FFmpeg**（生成纹理贴图、音视频封装与规格校验）
- **Python 3**（通过波形合成生成带精准踩点的氛围配乐与音效）
- **本机 Chrome**（在 [`remotion.config.ts`](remotion.config.ts) 中直接指定 `browserExecutable`，免去首次下载 Headless Chrome 的漫长等待）

### 2. 抽帧视觉自查与性能优化（关键避坑）
1. **逐帧踩点自查**：使用 [`scripts/render_previews.mjs`](scripts/render_previews.mjs) 单次 bundle 批量抽取 11 张关键帧（重点核验 `16.3 / 16.8 / 17.0 / 17.1 / 17.5 / 18.0s`），修正了首版中 `17.00s` 锚词淡入滞后、`16.3s` 字幕淡出过早以及 `52.0s` 印章占位导致文字微偏的问题。
2. **渲染提速 10 倍优化**：初版在每帧全屏 `1920×1080` 实时计算 SVG `feTurbulence` 噪点导致渲染极慢；改用 FFmpeg 预先烘焙轻量宣纸纹理与 4 帧循环胶片颗粒贴图（存放在 `public/textures/`）后，画面质感完全一致，渲染速度大幅提升。

### 3. VS Code + Gemini CLI 工作流接入
为了在原生 VS Code 中随时复现“对话写代码 → 抽帧自查 → 渲染成片”的体验，本机完成了如下配置：
1. 全局安装官方 CLI：`npm.cmd install -g @google/gemini-cli`
2. 安装 VS Code 伴生扩展：`google.gemini-cli-vscode-ide-companion`（支持原生 Diff 视图与编辑器上下文感知）
3. 配置项目级代理 [`.vscode/settings.json`](.vscode/settings.json)：自动为 VS Code 集成终端注入 `HTTP_PROXY` / `HTTPS_PROXY`（`http://127.0.0.1:7890`），解决 Windows 终端默认不走系统代理导致 Google OAuth 登录超时的问题。
4. 固化导演提示词规范至 [`GEMINI.md`](GEMINI.md)：每次在 VS Code 终端运行 `gemini.cmd` 时自动加载。

---

## 三、 提示词库

- **人文纪录片导演提示词（原版）**：[`docs/prompts/documentary-director-prompt.md`](docs/prompts/documentary-director-prompt.md)
- **项目级 Agent 工程规范**：[`GEMINI.md`](GEMINI.md)

---

## 四、 仓库目录结构与快速运行

```text
.
├── GEMINI.md                                # Gemini CLI 自动加载的导演与工程规范
├── docs/prompts/
│   └── documentary-director-prompt.md       # 原始提示词模板归档
├── scripts/
│   ├── generate_audio.py                    # 60s 氛围钢琴/大提琴配乐与踩点音效合成脚本
│   └── render_previews.mjs                  # 关键帧批量抽帧自查脚本
├── public/
│   ├── audio/soundtrack.wav                 # 合成音轨（含 16.5s 换气 + 17.0s 重拍）
│   └── textures/                            # 预烘焙宣纸纹理与 16mm 胶片颗粒贴图
├── src/
│   ├── data/storyboard.ts                   # 字幕、时间码、配色与字体集中配置
│   ├── components/
│   │   ├── PaperBackdrop.tsx                # 宣纸肌理、暗角、亮暗场景与高潮闪白控制
│   │   └── Subtitles.tsx                    # 双语电影字幕（自适应亮暗背景 + 等高数字）
│   ├── scenes/VisualNarrative.tsx           # 13 幕水墨极简动画与贯穿式转场
│   ├── Documentary.tsx                      # 主合成组件
│   └── Root.tsx & index.ts                  # Remotion 入口
├── preview/                                 # 抽检关键帧 PNG
└── out/
    └── consumer_downgrade_60s.mp4           # 最终渲染成片（1920×1080 30fps）
```

### 常用命令（Windows PowerShell）

```powershell
# 1. 安装依赖
npm.cmd install

# 2. 打开 Remotion Studio 实时预览与拖拽时间轴
npm.cmd run dev

# 3. 批量抽取关键帧做视觉自查
node scripts/render_previews.mjs

# 4. 渲染最终 1080p MP4 成片
npx.cmd remotion render Documentary out/consumer_downgrade_60s.mp4 --codec=h264 --crf=18

# 5. 在 VS Code 终端启动 Gemini CLI 制作下一支视频
gemini.cmd
```
