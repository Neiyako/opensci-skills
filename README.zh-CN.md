<p align="center">
  <img src="assets/brand/logo.svg" alt="OpenSci Presentation" width="360" />
</p>

<h1 align="center">OpenSci Presentation</h1>

<p align="center">
  <strong>Beyond Slides. Beyond Static Pages.</strong><br />
  不只是制作幻灯片，而是构建有叙事、有设计、有交互、可验证的数字演示作品。
</p>

<p align="center">
  <a href="https://opensci.icu/">在线演示</a> ·
  <a href="https://neiyako.github.io/opensci-skills/">Pages 镜像</a> ·
  <a href="README.md">English</a> ·
  <a href="docs/zh-CN/install.md">文档</a> ·
  <a href="#安装为-agent-skill">安装</a> ·
  <a href="https://opensci.icu/gallery.html">动效库</a> ·
  <a href="https://github.com/Neiyako/opensci-skills">GitHub</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Neiyako/opensci-skills?color=0d5c50" alt="License: MIT" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/releases"><img src="https://img.shields.io/github/v/release/Neiyako/opensci-skills?color=b8412a" alt="Latest release" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/actions/workflows/ci.yml"><img src="https://github.com/Neiyako/opensci-skills/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/stargazers"><img src="https://img.shields.io/github/stars/Neiyako/opensci-skills?color=c58a2e" alt="GitHub stars" /></a>
</p>

<p align="center">
  <a href="https://opensci.icu/">
    <img src="assets/brand/opensci-og.png" alt="OpenSci Presentation — Beyond Slides. Beyond Static Pages." width="1200" />
  </a>
</p>

大多数 AI 演示工具在幻灯片生成出来之后就结束了。真正难的部分在生成之前和之后：这套演示到底要论证什么，用什么视觉语言才对得起手头的材料，以及怎么证明它真的按你想要的方式渲染出来。

OpenSci Presentation 把演示当成一个小型前端项目来做，而且是有编辑立场的项目：先有主张和证据，再长出自己的视觉世界，然后加上动效与交互，最后在浏览器里过一遍。它有两种发布形态：Agent Skill（1 个导演技能 + 22 个专家技能），以及带七个入口、可以直接运行的 Vite 项目。每一页都是真实 DOM，图表、3D 场景和交互都是代码。仓库里同时保留了验收证据和复跑命令，你可以自己再验一遍。

## 为什么做这个

一套演示通常在完成后才被评价。到那时候，论点已经定死，视觉语言是借来的，剩下的问题只是「这个模板看起来贵不贵」。我想把顺序倒过来：先想清楚这套演示要干什么，再让材料自己给出视觉语言，然后把东西做出来，放进浏览器里看。

技能编码的就是这个顺序。仓库里有七个完整入口而不是一个样板，也是因为这个：科研汇报、工程答辩、产品走查、课程讲座、视觉论文、系统演示、气候数据。它们共享引擎，不共享皮肤。

## 包含什么

- **艺术指导从内容里长出来。** 科研案例用期刊图版和误差棒；机器人案例借的是控制室蓝图；产品案例看起来像一张定价页。三者不共享色板、字体系统和版式。
- **23 个技能，按需读取。** 导演技能负责编排；专家技能覆盖内容分析、叙事、艺术指导、风格选择、设计语言、字体、色彩、版式、科学可视化、图示、3D、信息图、素材、动效、交互、导航、前端工程、无障碍、视觉验收、可编辑 PowerPoint 导出和交付。任务命中某个领域时才加载对应技能，而不是一开始就全塞进上下文。
- **一套有具体数字的参考库。** 15 种深度视觉风格加 30 张风格配方、30 种版式、20 套配色、15 组字体配对、20 个图表案例、25 种动效、25 种交互、12 种图示结构、10 种 3D 场景。
- **像软件一样工作的演示运行时。** 固定 1600×900 画布、自适应缩放、演讲者驱动的分步、分层转场、幻灯片生命周期与资源释放、总览缩略图、讲者备注、计时器、演讲者同步、hash 路由、黑屏、全屏 HUD 和打印 / PDF 模式。
- **真的在跑的动效。** V5 引擎只用一个编排时钟，配三档性能、六种粒子模式、SVG / 网络 / 雷达线条引擎、九种环境背景、中文分词动态排版、滚动动效和 15 个 demo。下面的 GIF 只是录屏，demo 本身是实时的。
- **真实的场景和交互。** 六个 Three.js 场景，带画质上限、减少动态静态帧、CSS 回退和资源释放。九个可键盘操作的组件：tabs、disclosure、reveal、range、compare、hotspots、lightbox、stepper、timeline。
- **两种产物模式。** 固定画布 deck，以及响应式编辑报告，两者共用同一套视觉引擎契约。
- **可以复跑的验收。** Playwright 冒烟测试、逐页截图、溢出和控制台检查、交互断言、动效像素证据、性能预算和结构审计。发布门禁拒绝把 `NOT_RUN` 记成 `PASS`。

整套流程一行就能写完：

```
内容分析 → 叙事 → 艺术指导 → 设计系统 → 动效
→ 交互 → 前端工程 → 视觉验收 → 交付
```

## 案例 Gallery

五个领域，外加两个入口。下面每一张图都来自真实构建，没有效果图。

| 科研 | 工程 / 机器人 | 产品叙事 |
| --- | --- | --- |
| <a href="https://opensci.icu/examples/scientific/"><img src="assets/previews/scientific-data.webp" alt="科研数据图版：误差棒与对数轴" width="380" /></a> | <a href="https://opensci.icu/examples/robotics/"><img src="assets/previews/robotics-hardware.webp" alt="ORCA-1 硬件爆炸图" width="380" /></a> | <a href="https://opensci.icu/examples/product/"><img src="assets/previews/product-insight.webp" alt="Aperture 知识图谱" width="380" /></a> |
| **潮汐边缘的微塑料**<br>期刊图版、误差棒、联动多面板、残差诊断，以及明确标注的合成数据。 | **ORCA-1 巡检机器人**<br>程序化 Three.js 车体、爆炸视图、传感器视场、SLAM 栅格、PID 控制与时延预算。 | **Aperture 空间知识台**<br>可交互知识图谱、READ / MAP / COMPOSE 演示、定价切换与明示的假设。 |

| 信号与系统 | 编辑报告 | 数据案例 |
| --- | --- | --- |
| <a href="https://opensci.icu/examples/signals/"><img src="assets/previews/signals-frequency.webp" alt="信号频域图" width="380" /></a> | <a href="https://opensci.icu/examples/editorial/"><img src="assets/previews/editorial-cover.webp" alt="《图像的证词》编辑报告" width="380" /></a> | <a href="https://opensci.icu/examples/east-climate/"><img src="assets/previews/east-climate-cover.webp" alt="华东 2024 气温数据案例" width="380" /></a> |
| **同一个世界，六种写法**<br>六种视觉语言本身就是论点：时域、卷积、频谱、复平面、采样与系统。 | **图像的证词**<br>可滚动的视觉论文。桌面和手机版式都是一等公民；公共领域图版记录在 manifest 里。 | **华东的 2024**<br>真实的 ERA5 与 GISTEMP 数据，用地图、距平、极端日数和全球背景讲清楚。 |

仓库里还有 **《演示不是模板》**，一套印刷校样风格的系统演示，含分步、讲者备注和运行时走查。入口在 [examples/journal](https://opensci.icu/examples/journal/)。

每个入口的艺术指导都不同，这是故意的。科研用纸色、墨绿、赭石和朱砂；工程用海军蓝、青色和琥珀；产品用暖黑、奶油和朱砂；编辑报告待在深绿档案场里。

## Motion Design Engine（V5）

<p align="center">
  <img src="assets/motion/opensci-motion.gif" alt="OpenSci 动效引擎的实时环境粒子场" width="640" />
</p>

GIF 是真实组件的录屏，组件本身运行在 [opensci.icu/gallery.html](https://opensci.icu/gallery.html)：15 个 demo，每个都能独立启动、暂停、重置和调参。没有视频，没有预渲染动画。

- 单一编排时钟，带命名式暂停原因、页面可见性处理和共享 FPS 预算。
- 三档性能（`high`、`balanced`、`lite`），自动缩放粒子数、DPR、连线、辉光和 WebGL 可用性。
- 六种粒子模式（ambient、flow、network、morph、interactive、scientific）、SVG 线条引擎、网络场和雷达扫描。
- 九种环境背景、CJK 感知动态排版、滚动动效和电影转场。
- 减少动态静态帧和降级路径是组件契约的一部分。

```bash
npm run motion:audit    # 每套 deck 的像素级动效证据
npm run motion:shots    # 基线截图
```

## 演示运行时（V3）

| 按键 | 动作 |
| --- | --- |
| → / ↓ / Space / PageDown / Enter | 下一分步，再下一页 |
| ← / ↑ / Backspace / PageUp | 上一分步，再上一页 |
| Shift + → / Shift + ← | 跳过分步并翻页 |
| Home / End | 首页 / 末页 |
| G / O | 页面总览 |
| N / S | 讲者备注 |
| P | 演讲者窗口 |
| F | 全屏 |
| H | 演示时切换 HUD |
| B | 黑屏 |
| T | 计时器 |
| ? | 快捷键帮助 |
| Esc | 退出黑屏 / 关闭浮层 |

在任意案例 URL 后面加 `?print=1`，就会按 16:9 序列打印；分步内容按最终状态输出。用浏览器的「另存为 PDF」导出。拿到的是浏览器打印结果，不是伪造的矢量排版文件。

两种产物模式共享同一套契约：

- **Deck**：固定 1600×900 画布、自适应缩放、幻灯片生命周期与资源释放。
- **Report**：没有固定画布；桌面和手机版式都是响应式的，滚动驱动阅读节奏。

## Agent Skills 架构

仓库根目录本身就是合法的 Agent Skill：`SKILL.md` + `skills/<name>/SKILL.md` + `references/`。

```
SKILL.md                         主技能：路由 + 硬规则
skills/                          22 个子技能
  presentation-director/         流程、证据台账、发布门禁
  content-analysis/              主张、证据、张力、删减
  storytelling/                  叙事弧、节拍、开场与收束
  art-direction/                 概念、字体声部、色场
  design-language/               tokens、组件、材质与状态
  style-atlas/                   30 张风格配方、融合与章节轮换
  typography/ color-design/ layout-engine/
  scientific-visualization/ diagram-engineering/ three-dimensional/
  infographic-design/ visual-assets/ motion-design/
  interaction-design/ presentation-navigation/
  frontend-engineering/ accessibility/ visual-qa/ deployment-delivery/
references/                      按需读取：风格、版式、配色、图表、动效、
                                 交互、图示、3D、验收
```

主技能只保留路由和硬规则。任务命中某个领域时，才去读对应的 `SKILL.md` 和参考条目。所以那份两百多页的目录，在需要之前不会占住上下文。

## 验收与证据

```bash
npm run check         # TypeScript + 项目结构 + 技能/frontmatter + 素材 + SEO
npm run test          # Playwright 冒烟测试（六套 deck、首页、英文首页、编辑报告）
npm run qa            # 逐页截图、溢出、控制台/网络、交互断言
npm run audit:assets  # 静态校验全部案例的素材清单
npm run audit:visual  # 编辑报告的浏览器审计（需 dev server）
npm run build         # 静态构建到 dist/
```

含 WebGL 的 deck 要跑 `npm run perf` 和 `npm run audit:deck`（需 dev server）。证据落在 `qa/perf/` 和 `qa/deck-audit/`，判定标准在 `references/presentation-engine/performance.md`。

当前证据，记录于 2026-12-09：

- Playwright QA：62 张幻灯片、6 套 deck、0 阻塞性 console error、0 失败的本地位图/字体请求、15 组交互读数 0 errors、0 移动端水平溢出。
- 性能审计：scientific、robotics、journal、signals、east-climate 均为 PASS（0 console error、0 失败请求、0 移动端溢出）。headless SwiftShader 下 FPS 只作参考。
- 结构审计：五套 deck 为 CONDITIONAL_PASS，0 裁切文本、0 重复截图、0 零透明度页面。只剩不裁切的字框溢出警告。
- ACQAS 自测：14/14。scientific 和 east-climate 达到 `PASSED WITH LIMITATIONS`；robotics 保持 `BLOCKED`，因为 R003 的 3D 感知 / SLAM / 规划要求没满足（Canvas2D）。harness 不会改写要求来放行。

`IMPLEMENTED` 不等于 `VERIFIED`，`NOT_RUN` 永远不是 `PASS`。合成数据在每套案例、每个 `data.ts` 里都有标注。每份素材只用一次，来源、许可、sha256 和评分都记在该作品的 manifest 中。检查失败就报 `FAIL` 或 `NOT_RUN`。没人看过的页面，不叫完成。三套压测作品标为 `simulated-pressure-test`：它们证明门禁会拒绝不完整交付，不代表第三方 Agent 被实测过。

## 快速开始

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:5173` 看首页，也可以直接去：

- [科研](http://127.0.0.1:5173/examples/scientific/)：潮汐边缘的微塑料
- [工程 / 机器人](http://127.0.0.1:5173/examples/robotics/)：ORCA-1 巡检机器人
- [产品叙事](http://127.0.0.1:5173/examples/product/)：Aperture 空间知识台
- [信号与系统](http://127.0.0.1:5173/examples/signals/)：同一个世界，六种写法
- [编辑报告](http://127.0.0.1:5173/examples/editorial/)：图像的证词
- [系统演示](http://127.0.0.1:5173/examples/journal/)：演示不是模板
- [数据案例](http://127.0.0.1:5173/examples/east-climate/)：华东的 2024

构建并离线服务：

```bash
npm run build
npm run serve          # 在 http://127.0.0.1:4173 服务 dist/
```

构建使用相对资源路径，拉丁字体全部随包分发；中文回退到系统字体。运行时没有 API 调用、CDN 字体或远程图片。

## 安装为 Agent Skill

```bash
npm run install:skills
```

默认目标：

```
${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}/opensci-presentation
```

安装脚本会复制 `SKILL.md`、`skills/`、`references/` 和 `LICENSE`。已有安装时拒绝覆盖，除非传入 `--force`：

```bash
npm run install:skills -- --force
```

只预览不写入：

```bash
npm run install:skills -- --dry-run
```

装完重启 Agent 会话。其他兼容 Agent Skills 的环境，把同样的几个路径复制进自己的技能目录就行。

## 常见问题

**这是 PowerPoint 的替代品吗？** 不是。它产出的是能在浏览器里运行的网页演示（HTML/CSS/TS），通过打印导出 PDF。必须交付可编辑的 `.pptx` 时，用内置的 `pptx-export` 技能：它把设计好的页面重建为原生 PowerPoint 文本、形状、图片与图表，而不是整页截图；动效、3D 与交互会转为静态状态。

**运行需要什么环境？** Node.js 和 npm。执行 `npm install`，再 `npm run dev`。静态构建可以离线使用，不需要 API key 或云服务。

**怎么在 Claude Code 或其他 Agent 里用？** 运行 `npm run install:skills`，重启会话，然后直接让 Agent 做一套演示。任何支持 Agent Skills 的环境都能用同一套文件。

**数据是真的吗？** 气候案例用的是真实 ERA5 与 GISTEMP 数据；合成或演示数据在每套案例和 `data.ts` 中明确标注。每份素材的来源、许可、sha256 和评分都记录在作品的 manifest 里。

**许可是什么？** 项目本身是 MIT。第三方字体、图片和数据遵循各自的许可，列在 [docs/zh-CN/attributions.md](docs/zh-CN/attributions.md)。

## 项目结构

```
SKILL.md                  主技能：路由 + 硬规则
skills/                   22 个子技能
references/               视觉风格、版式、配色、图表、验收、
                          visual-engine、presentation-engine、acqas
design-system/            design token、字体、主题、材质、网格、背景、卡片
engine/src/               演示引擎、分步、演讲者、场景、交互、图表、3D、动效
examples/                 七个可运行入口
assets/previews/          首页与 README 使用的真实 WebP 截图
assets/brand/             Logo 与 1200×630 社交分享图
assets/motion/            动效 GIF 录屏
scripts/                  截图、交互测试、检查、审计、SEO 门禁、
                          OG 渲染、安装脚本、部署
tests/                    Playwright 冒烟测试
docs/                     安装、使用、技能、架构、验收、许可
public/                   robots.txt、sitemap.xml、llms.txt、manifest、404、OG 图
```

## 文档

- [安装与部署](docs/zh-CN/install.md)
- [使用指南](docs/zh-CN/usage.md)
- [技能索引](docs/zh-CN/skills-index.md)
- [架构说明](docs/zh-CN/architecture.md)
- [演示引擎参考](references/presentation-engine/README.md)
- [验收记录](docs/zh-CN/qa-results.md)
- [许可与致谢](docs/zh-CN/attributions.md)

English docs: [Install](docs/install.md) · [Usage](docs/usage.md) · [Skills](docs/skills-index.md) · [Architecture](docs/architecture.md) · [QA](docs/qa-results.md) · [Licenses](docs/attributions.md)

## 贡献

见 [CONTRIBUTING.md](CONTRIBUTING.md)。贡献必须遵守证据与许可规则；再好看但编造数据的页面也不会被合并。

## 许可

MIT，见 [LICENSE](LICENSE)。
