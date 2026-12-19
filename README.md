<div align="center">

# DSPlay

**数据结构，不该只靠想象。**

一个开源的数据结构与算法可视化实验台，用逐帧动画把抽象逻辑变成可见过程。

</div>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.4-42b883?logo=vuedotjs&logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-5.4-646cff?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/p5.js-1.x-ED225D?logo=p5dotjs&logoColor=white" alt="p5.js" />
  <img src="https://img.shields.io/badge/cytoscape-3.x-39a9c4" alt="cytoscape.js" />
  <img src="https://img.shields.io/badge/algorithms-109-69c3b5" alt="109 algorithms" />
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT" />
</p>

---

## 为什么是 DSPlay

数据结构与算法的难点不在记公式，而在脑子里建立"过程感"——数组下标怎么移动、指针指向谁、树怎么旋转、图怎么松弛。

DSPlay 把每一步执行都画出来：**每一帧动画对应代码的一行执行**，速度可调、可单步、可回放。算法不再是静态文字，而是会动的实验。

### 核心特征

| 特征 | 说明 |
|------|------|
| **逐帧执行** | 每帧对应一行代码，支持播放 / 暂停 / 单步 / 跳转 / 关键帧标记 |
| **代码同步** | 右侧代码面板随动画逐行高亮，变量状态实时显示 |
| **自定义输入** | 可编辑数组、目标值、树深度、节点直径等参数，实时重跑 |
| **图算法帧序列** | Dijkstra / Floyd / Prim 等 8 种图算法均支持逐帧回放与进度拖拽 |
| **理论辅助** | 每个算法附要点总结、复杂度、关联章节，理论 / 代码面板可翻转切换 |
| **多引擎渲染** | p5.js 驱动数组 / 链表 / 树，cytoscape.js 驱动图 |
| **整体居中** | 树形布局采用 bounding box 预计算，视觉居中不偏移 |
| **自适应调速** | 长动画自动加速，短动画放慢，始终在舒适观察区间 |
| **按钮提示** | 所有操作按钮悬停显示功能说明，降低上手门槛 |

---

## 演示算法一览

DSPlay 内置 **109 个算法**，覆盖 10 个核心类别：

| 类别 | 数量 | 算法 |
|------|:----:|------|
| **排序** | 10 | 冒泡 · 选择 · 插入 · 希尔 · 归并 · 快排 · 堆排 · 计数 · 桶 · 基数 |
| **查找** | 3 | 二分查找 · Leftmost · Rightmost |
| **数据结构** | 13 | 动态数组 · 单/双向链表 · Floyd判圈 · 大/小顶堆 · 优先队列 · 哈希表 · 队列(链表/环形数组) · 栈(链表/数组) · 双端队列 |
| **二叉树** | 6 | 前/中/后序遍历(递归+非递归) · BST · AVL · 红黑树 · 2-3树 · B树 |
| **图算法** | 9 | Dijkstra · Bellman-Ford · Floyd · Prim · Kruskal · BFS · DFS · 并查集 · 拓扑排序 |
| **LeetCode** | 52 | LRU/LFU缓存 · 跳表 · 最小栈 · 三/四数之和 · 接雨水 · 滑动窗口 · N皇后 · 解数独 · 股票系列 · 零钱兑换 · 全排列 · 组合总和 · 验证/对称/翻转/构造二叉树 · 反转/合并/判圈链表 等 |
| **动态规划** | 5 | 0-1背包 · 完全背包 · 钢条切割 · 最长公共子序列 · Catalan数 |
| **分治** | 3 | 快速选择 · 快速幂 · 平方根 |
| **贪心** | 2 | 活动选择 · 分数背包 |
| **其他** | 6 | 斐波那契 · 汉诺塔 · Huffman树 · 二进制运算 · 缓存行 · Monitor锁 |

---

## 快速开始

### 环境要求

- Node.js ≥ 18
- npm ≥ 9

### 一键启动（Windows）

仓库根目录提供 `start.bat`，双击即可自动检测 Node.js 并启动：

```bat
start.bat
```

### 手动启动

```bash
# 安装依赖
npm install

# 开发模式（默认端口 3000）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

启动后浏览器访问 `http://localhost:3000`。

---

## 键盘快捷键

| 按键 | 功能 |
|------|------|
| `Space` | 播放 / 暂停 |
| `←` | 上一步 |
| `→` | 下一步 |
| `C` | 切换代码面板显示 |
| `R` | 随机生成数据 |

---

## 算法页面布局

每个算法演示页面采用三栏布局，信息密度高但层次清晰：

```
┌─────────────────────────────────────────────────────────┐
│ 面包屑 · 算法名 · 英文名 · 时间/空间复杂度              │
├──────────┬──────────────────────────┬───────────────────┤
│ 参数设置 │                          │ 理论 / 代码       │
│          │     可视化动画区域        │ (点击翻转切换)    │
│ 操作面板 │   (p5.js / cytoscape)    │                   │
│ 颜色图例 │                          │ 变量状态面板      │
├──────────┴──────────────────────────┴───────────────────┤
│ ◀ 上一步 │ ▶ 播放/暂停 │ 下一步 ▶ │ 速度滑块 │ 重置   │
└─────────────────────────────────────────────────────────┘
```

- **左侧**：参数设置（可编辑数据、目标值、树深度等）+ 操作按钮（悬停显示功能说明）+ 颜色图例
- **中间**：可视化动画区域，p5.js 渲染数组/链表/树，cytoscape.js 渲染图
- **右侧**：理论 / 代码翻转卡片（理论要点 → 点击翻转 → 代码同步高亮 + 变量状态）
- **底部**：帧控制条（上一步 / 播放暂停 / 下一步 / 进度条 / 速度滑块 / 重置）

---

## 项目架构

DSPlay 采用严格的分层架构，核心引擎、算法实现、UI 组件、数据配置各司其职。

```
src/
├── core/                       # 核心引擎层（不依赖 algorithms/ 和 components/）
│   ├── Draw.js                 # 帧动画调度器 + 指针渲染（AnimationScheduler / Pointers / Draw）
│   ├── helpers.js              # 颜色常量、居中计算、树构造等公共工具
│   ├── treeRenderers.js        # 二叉树 / AVL / 红黑 / 2-3 / B树 / Huffman 渲染器
│   └── arrayRenderers.js       # 数组类算法通用柱状图渲染器
│
├── algorithms/                 # 算法实现层（纯函数，输入数据输出帧序列）
│   ├── sort/                   # 10 种排序
│   ├── search/                 # 二分查找及变体
│   ├── ds/                     # 链表 / 堆 / 哈希 / 队列 / 栈 / 双端队列
│   ├── tree/                   # 二叉树 / BST / AVL / 红黑 / 2-3 / B树
│   ├── graph/                  # 9 种图算法
│   ├── leetcode/               # 52 道 LeetCode 经典题
│   ├── dp/                     # 背包 / LCS / Catalan 等
│   ├── dc/                     # 快速选择 / 快速幂 / 平方根
│   ├── greedy/                 # 活动选择 / 分数背包
│   └── other/                  # 斐波那契 / 汉诺塔 / Huffman / 位运算 / 缓存行 / 锁
│
├── composables/
│   ├── useAlgorithmOps.js      # 算法操作组合式函数 + P5 路由表 + 图算法路由
│   └── useGraphFrames.js       # 图算法帧序列管理器（独立于 Draw 实例）
│
├── data/                       # 数据配置层
│   ├── menuData.js             # 菜单结构（10 类 109 个算法）
│   ├── menu.js                 # 算法配置（代码 / 图例 / 默认参数）
│   ├── algorithmMeta.js        # 英文名 / 复杂度 / 参数标签 / 操作按钮 / 悬停提示
│   └── knowledgeData.js        # 理论要点 / 复杂度 / 关联章节
│
├── components/
│   ├── visualizers/            # ArrayVisualizer · TreeVisualizer · LinkedListVisualizer · GraphVisualizer
│   ├── common/                 # ParamPanel · FrameControls · CodePanel · ColorLegend · BubbleSortDemo
│   └── layout/                 # Sidebar · AppHeader · AppFooter
│
├── views/
│   ├── Home.vue                # 首页：学习路径 + 算法导览 + 产品能力展示
│   ├── CategoryPage.vue        # 分类列表页
│   ├── VisualizerPage.vue      # 可视化主界面（三栏布局 + 帧控制适配层）
│   └── LearnPage.vue           # 理论学习页
│
├── router/index.js             # SPA 路由配置
└── main.js                     # 应用入口
```

### 设计原则

1. **算法即纯函数** — `export function algo(d, data, frameRenderer)`，输入数据输出帧序列，无副作用
2. **渲染与逻辑解耦** — 算法只生成帧状态，渲染由 `frameRenderer` 闭包独立完成
3. **路由即映射** — `P5_ROUTES` / `GRAPH_ROUTES` 将算法 key 映射到对应 Op 函数，新增算法只需加一行
4. **分层零穿透** — `core/` 不依赖 `algorithms/`，`algorithms/` 不依赖 `components/`
5. **图帧独立管理** — 图算法不使用 p5.js Draw 实例，由 `useGraphFrames` 独立管理帧序列

---

## AI 助手

DSPlay 内置 AI 助手（`/ai-assistant`），用自然语言描述算法需求即可生成对应的可视化代码，自动接入帧引擎并支持逐帧回放。

默认不内置任何 API Key。首次使用时在 AI 助手页的配置面板填入自己的 Key：支持 OpenAI 兼容接口（ModelScope、OpenAI、智谱、Moonshot 等），配置仅保存在浏览器 localStorage，不会上传或写入仓库。本地开发时，Vite dev server 将 `/llm-proxy` 转发到 ModelScope 以绕过 CORS。

> 注意：API Key 属于个人凭证，请勿提交到仓库。生产环境应改为后端代理转发，避免在前端暴露密钥。

---

## 新增一个算法

DSPlay 的扩展性是核心设计目标。新增一个算法只需 4 步：

1. **实现算法文件** — 在 `src/algorithms/<类别>/` 下新建 `.js`，导出帧生成函数
2. **注册路由** — 在 `useAlgorithmOps.js` 的 `P5_ROUTES` 或 `GRAPH_ROUTES` 添加 key → Op 映射
3. **配置菜单** — 在 `menuData.js` 加菜单项，在 `menu.js` 加配置（代码/图例/参数），在 `algorithmMeta.js` 加操作按钮
4. **补充元数据** — 在 `algorithmMeta.js` 加英文名和复杂度，在 `knowledgeData.js` 加理论

---

## 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| 框架 | Vue 3 + Composition API | 响应式 UI |
| 构建 | Vite 5 | 开发服务器 + 打包 |
| 路由 | Vue Router 4 | SPA 路由 |
| 数组/链表/树渲染 | p5.js | Canvas 2D 绘图 |
| 图渲染 | cytoscape.js | 图布局与交互 |
| 代码高亮 | Prism.js | 语法着色 |
| AI 助手 | OpenAI 兼容接口 | 自然语言生成算法可视化代码 |

---

## 适配范围

| 设备 | 断点 | 布局 |
|------|------|------|
| 桌面端 | ≥ 1024px | 完整三栏布局 |
| 平板 | 768–1024px | 参数面板可折叠 |
| 移动端 | < 768px | 单栏堆叠，保留动画与控制条 |

---

## 许可证

MIT License。详见 [LICENSE](LICENSE)。

项目在 `public/libs/` 中内置了以下第三方库，各自遵循其原始许可证：

| 库 | 许可证 |
|----|--------|
| p5.js | LGPL-2.1 |
| cytoscape.js | MIT |
| Prism.js | MIT |

---

<div align="center">

**如果 DSPlay 帮到了你，欢迎点个 Star ⭐**

</div>
