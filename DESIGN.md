# DESIGN.md — 《中国反右运动：1957—1959 历史深度研究馆》视觉与工艺规范

## 1. 美学定位（Aesthetic Direction）
锁定 **方向 B · Paper & Ink Editorial（档案馆铅字与历史文献风）**，灵感源自 1950 年代中国铅印报刊、国家历史档案馆卷宗目录与现代数字人文博物馆。
- **气质关键词**：历史档案、旧报纸、宣纸/档案米白、铅字深灰墨炭、朱砂暗红印记、黑白历史摄影、文献影印感、克制沉静、严禁喧哗。
- **明确排除**：科技风霓虹、深蓝金色模板、商业后台白卡片堆砌、卡片套卡片、内容卡片滥用毛玻璃、游戏化夸张动画、系统 Emoji 充当 UI 图标、大写宽字距英文 Mono 眉标装饰。

## 2. 色彩系统（Color Palette & Surface Hierarchy）
全站彩色像素占比严格控制在 ≤ 5%，主要靠纸张明度阶梯、墨炭灰阶与 0.5px 发丝线建立层次：

| Token | 浅色（默认·档案馆纸本） | 深色（夜间阅读·静谧暗室） | 用途 |
| --- | --- | --- | --- |
| `--bg-paper` | `#F4F0E6` | `#121211` | 页面主画布（旧档案微黄棉纸 / 中性深墨灰，零蓝偏） |
| `--bg-sheet` | `#FAF7F0` | `#1A1918` | 正文纸面、阅读器内页、主要分区底色 |
| `--bg-subtle` | `#EBE5D7` | `#232220` | 引文块、注释槽、搜索框、统计对比底槽 |
| `--ink-primary` | `#1E1D1B` | `#EFECE4` | 主标题与正文铅字炭黑 |
| `--ink-secondary` | `#524E47` | `#B5AFA4` | 副标题、摘要、时间与出处说明 |
| `--ink-muted` | `#7A746A` | `#878177` | 卷宗编号、统计口径标注、页脚 |
| `--accent-crimson` | `#8B2623` | `#C7514B` | 唯一主强调色（档案馆暗红印章、激活导航、关键时间节点） |
| `--accent-crimson-soft` | `rgba(139, 38, 35, 0.09)` | `rgba(199, 81, 75, 0.16)` | 强调标签浅底、摘录高亮底 |
| `--hairline` | `rgba(30, 29, 27, 0.12)` | `rgba(239, 236, 228, 0.12)` | 0.5px / 1px 栏线与目录分隔线 |
| `--hairline-strong` | `rgba(30, 29, 27, 0.28)` | `rgba(239, 236, 228, 0.26)` | 报头双线、卷宗封框 |

## 3. 字体与排版（Typography & Museum Grid）
- **标题字体（人文衬线）**：`'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif`
- **正文字体（清朗易读）**：`'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif`
- **字号阶梯**：
  - 封面主标题：`36px`（移动）/ `52px`（桌面），`font-weight: 700`，`line-height: 1.15`，`letter-spacing: 0.06em`
  - 页面大标题：`26–30px`，`font-weight: 700`，`line-height: 1.25`，`text-wrap: balance`
  - 章节标题：`19–21px`，`font-weight: 600`，`line-height: 1.35`
  - 正文长文：`16px`，`line-height: 1.82`（历史长文阅读舒适行高），最大阅读行宽 `68ch`
  - 注释、出处与统计口径：`13px`，`line-height: 1.55`
- **等宽数字**：年份（`1957.06.08`）、统计人数（`552,877`）、卷宗号统一启用 `font-variant-numeric: tabular-nums`。
- **禁止**在正文施加 `user-select: none`，保留学术引用复制能力。

## 4. 专属辨识元素（Signature Elements）
1. **首屏报刊/档案双线专题封面**：基于核验公有领域 1950 年代历史黑白摄影（带灰度与纸纹叠层，绝不伪造照片），配 1950 年代铅字双线栏眉、暗红「历史研究专档」朱印章与「1957—1959」年代坐标条。
2. **模拟数字档案馆文献阅读器**：具备「原刊摘录 / 历史背景 / 逐条注释 / 版本对照」切换、暗红书签、行间个人笔记抽屉与外部权威查证链接。
3. **无边框新闻栏式排版**：以 1px/2px 报刊双栏线、卷宗索引编号（`卷 01` – `卷 12`）与慷慨留白替代密密麻麻的圆角卡片堆砌。

## 5. 移动原生与动效纪律（Mobile-Native & Motion Craft）
- **视口与安全区**：`viewport-fit=cover` + `env(safe-area-inset-top/bottom)` + `100dvh` 壳层 + `100svh` 封面。
- **底部 5 栏导航**：遵循 Apple 双层模型，毛玻璃 `backdrop-filter: blur(20px) saturate(150%)` 仅用于底部固定导航与顶部浮栏（带 `@supports` 降级），绝不用于内容卡片；触控热区 ≥ `44×44px`。
- **动效规范**：
  - 统一曲线 `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`、`--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`。
  - 所有可交互控件配备 `:active { transform: scale(0.97); }`（`120ms var(--ease-out)`），全部 `:hover` 样式严格包裹在 `@media (hover: hover) and (pointer: fine)` 中。
  - 移动端输入框 `font-size: 16px` 杜绝 iOS 自动缩放；遵循 `prefers-reduced-motion: reduce`。
- **图标系统**：统一使用 `lucide-react`（笔画宽度 `1.6`），零 Emoji 替代。

## 6. 史料严谨与视觉核查清单
- 所有历史照片必须附带明确拍摄年份、公有领域来源与版权说明。
- 所有统计图表必须内嵌「数据来源」「统计时点」「口径说明」三要素。
- 交付前必须在真实浏览器验证 **390×844（移动端）** 与 **1280×800（桌面端）** 布局、对比度、零横向溢出及完整交互闭环。
