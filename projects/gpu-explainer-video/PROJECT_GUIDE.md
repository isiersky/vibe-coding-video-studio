# 笔记本科普 · 纯代码动效视频工作流指南（Video-as-Code）

本目录记录了《集成显卡 vs 独立显卡：一人工作室与强力员工》的完整 **纯代码生成 1080p 科普视频** 实战工程与可复用规范。回家在 **Windows 台式机（12600KF + 4060 Ti）** 或 **MacBook Air M5** 上拉取本目录后，无需历史聊天记录，直接让 AI 读取本文档即可 100% 延续同款画风与音质制作下一期。

---

## 一、快速环境部署（5 分钟搞定）

只需安装 **Chrome + Node.js + FFmpeg + Python 3**：

* **Windows（PowerShell）**：
  ```powershell
  winget install OpenJS.NodeJS.LTS
  winget install Gyan.FFmpeg
  npm install
  ```
* **macOS（MacBook Air M5 终端）**：
  ```bash
  brew install node ffmpeg
  npm install
  ```

---

## 二、核心目录结构

| 文件 | 作用 |
| :--- | :--- |
| `scene.html` | **1920×1080 矢量动效引擎**：含扁平科技小人（老板/画师）、粒子数据流、场景 Props、同步高亮字幕、章节 HUD |
| `render.js` | **跨平台渲染器**：自动识别 Windows/macOS Chrome，逐帧通过管道喂给 FFmpeg 封装 MP4（支持 `--preview` 预览关键帧、`--nvenc` 4060 Ti 硬件编码、`--mac` M5 硬件编码） |
| `gen_sfx_v3.py` | **纯代码 45+ 音效合成器**：零外部依赖生成 UI Pop、转场 Whoosh、重击 Slam、过载警报、启动和弦、刻度上升音 |
| `bgm_real_Shiny_Tech.mp3` | 免版权科技感纯音乐 BGM（*Shiny Tech* by Kevin MacLeod, CC-BY 4.0） |
| `gpu_explainer_16x9_v3.mp4` | 最终 1080p 30fps 成片 |

---

## 三、本系列视觉与内容规范（已验证最佳实践）

1. **纯科普质感（去营销味）**：
   * 用贴近生活的**强形象类比**讲清底层硬件原理（例如：CPU=老板、内存=办公桌、核显=一人工作室、独显=高薪专业员工+专属工作台）。
2. **深色极简科技风 + 扁平动画小人**：
   * 背景：深蓝黑径向渐变 + 底部 3D 透视科技网格 + 动态点阵 + 边缘 PCB 电路脉冲光点 + 景深微粒。
   * 色彩语义：青色 `#38BDF8`（CPU/核显）、金色 `#F59E0B`（独显/专业算力）、翠绿 `#10B981`（优势/120 FPS）、玫红 `#F43F5E`（过载/卡顿/代价）。
   * 角色表达：圆润扁平矢量小人，具备眨眼、举手机、挥画笔、过载晕眼冒汗+抽帧卡顿、喝咖啡微笑等动态肢体语言。
   * **HUD 规范**：仅保留左上角章节指示条；**严禁在右上角放时间码或进度条**（避免与平台水印/播放器进度条冲突）。
3. **字幕规范**：
   * 100% 贴合真人录音逐字校对，底部磨砂黑胶囊条，关键词按语义自动高亮。

---

## 四、音频后期与混音规范（防失真铁律）

1. **人声处理（严禁过度频谱降噪）**：
   * **不要使用 `afftdn` 强降噪**（会导致人声发虚、电音失真）。
   * 仅做：口误精准剪辑（`atrim` + `acrossfade=d=0.035`）→ 极轻低切（`highpass=f=75`）→ 响度标准化（`loudnorm=I=-15:TP=-1.5:LRA=11`）。
2. **真实科技 BGM + 侧链自动闪避（Sidechain Ducking）**：
   * 优先选用真实免版权电子科技音乐（音量基准约 `0.20`），通过 `sidechaincompress` 绑定人声轨，实现“说话时自动压低衬底、停顿时自然浮起”。
3. **高密度音效（45+ 处踩点）**：
   * 每个转场、弹窗、数据暴涨、报警、徽章点亮都配清脆音效，音效轨音量基准 `0.80`。

参考混音命令：
```powershell
ffmpeg -y -i voice_natural.wav -i bgm_real_Shiny_Tech.mp3 -i sfx_v3.wav `
  -filter_complex "[0:a]apad=whole_dur=95.5,asplit=2[v_main][v_sc];[1:a]atrim=0:95.5,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=1.2,afade=t=out:st=93.2:d=2.3,volume=0.20[b_raw];[b_raw][v_sc]sidechaincompress=threshold=0.04:ratio=3.5:attack=15:release=350[b_duck];[2:a]atrim=0:95.5,volume=0.80[s];[v_main][b_duck][s]amix=inputs=3:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[out]" `
  -map "[out]" -ar 48000 -ac 2 master_audio_v3.wav
```

---

## 五、常用渲染命令

```bash
# 1. 快速渲染 7 张关键帧截图预览（约 3 秒）
node render.js --preview

# 2. 标准 CPU 渲染（通用，画质最稳）
node render.js

# 3. Windows 4060 Ti 硬件加速渲染（NVENC）
node render.js --nvenc

# 4. macOS MacBook Air M5 硬件加速渲染（VideoToolbox）
node render.js --mac
```

---

## 六、下一期视频复用提示词（直接复制给 AI）

> 请先阅读本目录下的 `PROJECT_GUIDE.md`、`scene.html`、`gen_sfx_v3.py` 和 `render.js`。
> 我要制作下一期笔记本科普视频，主题是：【填写主题，例如：双通道内存是什么？】。
> 1. 先帮我设计一个小白秒懂的生活化比喻 + 约 1 分 20 秒纯科普口播脚本；
> 2. 等我发给你真人录音后，按 `PROJECT_GUIDE.md` 的零失真音频规范 + 侧链 BGM + 高密度音效 + 扁平动画小人 16:9 风格生成新一期成片。
