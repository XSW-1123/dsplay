// 树形可视化渲染器集合
// 严格对齐 资料/资料/ 下 tree_binary.html / tree_binary_search.html / tree_avl.html /
// tree_redblack.html / tree_2_3.html / tree_n.html 的绘制方式
//
// 关键设计:
//   1. n（树深度参数）严格使用 params.treeDepth，与资料 options.n 一致，不用实际深度替代
//   2. 整体居中: 先按资料公式预遍历求 minX/maxX，再平移根 x 使 (minX+maxX)/2 = width/2
//   3. 颜色/状态位/文本偏移严格对齐资料

import { COLORS } from './helpers.js'

// ============ 通用工具 ============

// 递归计算树深度（按 hasNodeFn 判定有效节点）
export function getTreeDepth(node, hasNodeFn) {
  if (!node || !hasNodeFn(node)) return 0
  const l = getTreeDepth(node.left, hasNodeFn)
  const r = getTreeDepth(node.right, hasNodeFn)
  return Math.max(l, r) + 1
}

// 多路树子节点水平偏移表（2-3树 / B树共用）
// 严格对齐资料 tree_2_3.html / tree_n.html 的 switch case 1~6
function childOffsets(n, step) {
  switch (n) {
    case 1: return [0]
    case 2: return [-step, step]
    case 3: return [-step, 0, step]
    case 4: return [-step, -step / 2.5, step / 2.5, step]
    case 5: return [-step, -step / 2.5, 0, step / 2.5, step]
    case 6: return [-step, -step / 1.5, -step / 3.5, step / 3.5, step / 1.5, step]
    default: return []
  }
}

// 预遍历求二叉树 bounding box（用于整体居中）
// 沿用资料 drawTree 的位置公式，只记录 x，不求 y
function calcBinaryBounds(node, x, deep, n, DIAMETER, hasNodeFn, acc) {
  if (!node || !hasNodeFn(node)) return
  if (node.txt !== undefined || node.key !== undefined) {
    if (acc.minX === null || x < acc.minX) acc.minX = x
    if (acc.maxX === null || x > acc.maxX) acc.maxX = x
  }
  const hOffset = Math.pow(2, deep) * DIAMETER / 4
  if (node.left) calcBinaryBounds(node.left, x - hOffset, deep - 1, n, DIAMETER, hasNodeFn, acc)
  if (node.right) calcBinaryBounds(node.right, x + hOffset, deep - 1, n, DIAMETER, hasNodeFn, acc)
}

// 预遍历求多路树 bounding box（2-3 / B 树）
function calcMultiBounds(node, x, deep, n, WIDTH, isBTree, totalHeight, acc) {
  if (!node) return
  if (node.keys && node.keys.length >= 0) {
    if (acc.minX === null || x < acc.minX) acc.minX = x
    if (acc.maxX === null || x > acc.maxX) acc.maxX = x
  }
  if (!node.children || node.children.length === 0) return
  let step, vStep, hightIncreament
  if (isBTree) {
    hightIncreament = Math.pow(2, totalHeight - node.height) * WIDTH
    step = Math.pow(2, node.height) * WIDTH - 150
    vStep = hightIncreament
  } else {
    step = Math.pow(2, deep) * WIDTH / 8 - 47
    vStep = Math.pow(2, n - deep) * WIDTH / 2
  }
  const offsets = childOffsets(node.children.length, step)
  offsets.forEach((dx, i) => {
    calcMultiBounds(node.children[i], x + dx, deep - 1, n, WIDTH, isBTree, totalHeight, acc)
  })
}

// ============ 通用二叉树绘制 ============
// 严格对齐 资料/资料/tree_binary.html 与 tree_binary_search.html
// 布局公式:
//   - 根节点: (p.width/2 + offsetX, startY)  其中 offsetX 为整体居中平移量
//   - 水平偏移: Math.pow(2, deep) * DIAMETER / 4
//   - 垂直偏移: Math.pow(2, n - deep) * DIAMETER / 2
// startY 由 frameData.startY 指定:
//   - tree_binary.html: startY = DIAMETER
//   - tree_binary_search.html: startY = DIAMETER / 2 + 4
// 颜色:
//   - status&1/2/4 = #00FF99 (set), 默认 #ccc
//   - status&8 = #f08d49 全圆 (前驱/后继)
//   - ancestorFromLeft = #f0ff1c 外圈, ancestorFromRight = #ff371c 外圈
// textYOffset: tree_binary=-6, tree_binary_search=+4
export function drawStandardTree(P5, node, params = {}, frameData = {}) {
  if (!P5 || !node) return
  const p = P5
  const DIAMETER = params.DIAMETER || 50
  const n = params.treeDepth || 5
  const ancestorFromLeft = frameData.ancestorFromLeft || ''
  const ancestorFromRight = frameData.ancestorFromRight || ''
  const textYOffset = frameData.textYOffset !== undefined ? frameData.textYOffset : -6
  const startY = frameData.startY !== undefined ? frameData.startY : DIAMETER
  // 非递归遍历高亮（对齐 tree_binary2.html）
  const curr = frameData.curr || ''
  const left = frameData.left || ''
  const right = frameData.right || ''
  const pop = frameData.pop || ''

  function hasNode(n) {
    return !!(n && (n.txt !== undefined || n.key !== undefined))
  }

  if (!hasNode(node)) return

  // 预遍历求 bounding box，计算整体居中偏移
  const acc = { minX: null, maxX: null }
  calcBinaryBounds(node, p.width / 2, n - 1, n, DIAMETER, hasNode, acc)
  let offsetX = 0
  if (acc.minX !== null && acc.maxX !== null) {
    offsetX = p.width / 2 - (acc.minX + acc.maxX) / 2
  }

  function draw(node, x, y, deep, px, py) {
    if (!hasNode(node)) return
    const hasContent = node.txt !== undefined || node.key !== undefined
    if (hasContent) {
      if (px && py) {
        p.stroke(0)
        p.line(x, y, px, py)
      }
    }
    const hOffset = Math.pow(2, deep) * DIAMETER / 4
    const vOffset = Math.pow(2, n - deep) * DIAMETER / 2
    if (node.left) draw(node.left, x - hOffset, y + vOffset, deep - 1, x, y)
    if (node.right) draw(node.right, x + hOffset, y + vOffset, deep - 1, x, y)
    if (hasContent) {
      const txt = node.txt !== undefined ? String(node.txt) : String(node.key)
      // ancestorFromLeft: 黄色外圈（对齐资料 #f0ff1c）
      if (ancestorFromLeft && ancestorFromLeft == txt) {
        p.fill(COLORS.YELLOW); p.noStroke()
        p.circle(x, y, DIAMETER + 4)
      }
      // ancestorFromRight: 红色外圈（对齐资料 #ff371c）
      if (ancestorFromRight && ancestorFromRight == txt) {
        p.fill(COLORS.RED); p.noStroke()
        p.circle(x, y, DIAMETER + 4)
      }
      // 非递归遍历: curr 橙色外圈（对齐资料 #f08d49）
      if (curr && curr == txt) {
        p.fill(COLORS.HIGHLIGHT); p.noStroke()
        p.circle(x, y, DIAMETER + 6)
      }
      // 非递归遍历: pop 青色外圈（对齐资料 #67cdcc）
      if (pop && pop == txt) {
        p.fill(COLORS.DEFAULT); p.noStroke()
        p.circle(x, y, DIAMETER + 6)
      }
      // 三段弧：status 位用 #00FF99, 默认 #ccc（严格对齐资料）
      p.stroke(0)
      p.fill((node.status & 1) ? COLORS.GREEN : COLORS.SORTED)
      p.arc(x, y, DIAMETER, DIAMETER, p.PI, p.TWO_PI)
      p.fill((node.status & 2) ? COLORS.GREEN : COLORS.SORTED)
      p.arc(x, y, DIAMETER, DIAMETER, p.HALF_PI, p.PI)
      p.fill((node.status & 4) ? COLORS.GREEN : COLORS.SORTED)
      p.arc(x, y, DIAMETER, DIAMETER, 0, p.HALF_PI)
      // 非递归遍历: left 橙色左弧（对齐资料 #f08d49）
      if (left && left == txt) {
        p.fill(COLORS.HIGHLIGHT)
        p.arc(x, y, DIAMETER, DIAMETER, p.HALF_PI, p.PI)
      }
      // 非递归遍历: right 橙色右弧（对齐资料 #f08d49）
      if (right && right == txt) {
        p.fill(COLORS.HIGHLIGHT)
        p.arc(x, y, DIAMETER, DIAMETER, 0, p.HALF_PI)
      }
      // status & 8: 前驱/后继标记，用 #f08d49 全圆覆盖（对齐资料）
      if ((node.status & 8) === 8) {
        p.fill(COLORS.HIGHLIGHT)
        p.circle(x, y, DIAMETER)
      }
      p.fill(COLORS.BLACK); p.noStroke()
      p.text(txt, x, y + textYOffset)
    }
  }

  draw(node, p.width / 2 + offsetX, startY, n - 1, 0, 0)
}

// ============ AVL 树绘制 ============
// 严格对齐 资料/资料/tree_avl.html
// 布局公式:
//   - 水平偏移: Math.pow(2, deep) * DIAMETER / 4
//   - 垂直偏移: Math.pow(2, n - deep) * DIAMETER / 5  (注意是 /5)
//   - 第 i 棵树起始 y: DIAMETER / 2 + 10 + i * 120
// 颜色（实心圆，覆盖式判断）:
//   - 默认 #ccc, status&1: #ff371c, status&2: #f0ff1c, status&4: #00FF99
// 文本: `${key}_${subs[height]}`
export function drawAVLTree(P5, data, params = {}) {
  if (!P5 || !data) return
  const p = P5
  const DIAMETER = params.DIAMETER || 25
  const n = params.treeDepth || 5
  const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

  const trees = Array.isArray(data) ? data : [data]
  const validTrees = trees.filter(t => t)
  if (validTrees.length === 0) return

  function hasNode(node) {
    return !!(node && node.key !== undefined)
  }

  function drawTree(node, x, y, deep, px, py) {
    if (!node) return
    if (node.key !== undefined) {
      if (px && py) {
        p.stroke(0)
        p.line(x, y, px, py)
      }
    }
    const hOffset = Math.pow(2, deep) * DIAMETER / 4
    const vOffset = Math.pow(2, n - deep) * DIAMETER / 5
    if (node.left) drawTree(node.left, x - hOffset, y + vOffset, deep - 1, x, y)
    if (node.right) drawTree(node.right, x + hOffset, y + vOffset, deep - 1, x, y)
    if (node.key !== undefined) {
      // 覆盖式判断：1>#ff371c, 2>#f0ff1c, 4>#00FF99，默认 #ccc
      let color = COLORS.SORTED
      const s = node.status || 0
      if ((s & 1) === 1) color = COLORS.RED
      if ((s & 2) === 2) color = COLORS.YELLOW
      if ((s & 4) === 4) color = COLORS.GREEN
      p.stroke(0)
      p.fill(color)
      p.circle(x, y, DIAMETER)
      p.fill(COLORS.BLACK)
      p.noStroke()
      const subIdx = Math.min(node.height || 1, subs.length - 1)
      const text = node.txt !== undefined ? node.txt : `${node.key}_${subs[subIdx]}`
      p.text(text, x, y + 4)
    }
  }

  // 每棵树单独整体居中
  trees.forEach((tree, i) => {
    if (!tree) return
    const acc = { minX: null, maxX: null }
    calcBinaryBounds(tree, p.width / 2, n - 1, n, DIAMETER, hasNode, acc)
    let offsetX = 0
    if (acc.minX !== null && acc.maxX !== null) {
      offsetX = p.width / 2 - (acc.minX + acc.maxX) / 2
    }
    // 严格对齐资料 frame 函数：drawTree(node, width/2, DIAMETER/2 + 10 + i*120, n-1, 0, 0)
    drawTree(tree, p.width / 2 + offsetX, DIAMETER / 2 + 10 + i * 120, n - 1, 0, 0)
  })
}

// ============ 红黑树绘制 ============
// 严格对齐 资料/资料/tree_redblack.html
// 布局公式:
//   - 水平偏移: Math.pow(2, deep) * DIAMETER / 4
//   - 垂直偏移: Math.pow(2, n - deep) * DIAMETER / 5
//   - 第 i 棵树起始 y: DIAMETER / 2 + 10 + i * 120
// 颜色:
//   - 外圈: fill(node.color) circle(DIAMETER + 8) - red/black
//   - 内圈: 覆盖式判断 1=pink, 2=#f0ff1c, 4=#00FF99, 8=white, 默认 #ccc
// 文本: `${node.key}`
export function drawRBTree(P5, node, params = {}) {
  if (!P5 || !node) return
  const p = P5
  const DIAMETER = params.DIAMETER || 25
  const n = params.treeDepth || 5

  const trees = Array.isArray(node) ? node : [node]
  const validTrees = trees.filter(t => t)
  if (validTrees.length === 0) return

  function hasNode(node) {
    return !!(node && node.key !== undefined)
  }

  function draw(node, x, y, deep, px, py) {
    if (!node) return
    if (node.key !== undefined && px && py) {
      p.stroke(0)
      p.line(x, y, px, py)
    }
    const hOffset = Math.pow(2, deep) * DIAMETER / 4
    const vOffset = Math.pow(2, n - deep) * DIAMETER / 5
    if (node.left) draw(node.left, x - hOffset, y + vOffset, deep - 1, x, y)
    if (node.right) draw(node.right, x + hOffset, y + vOffset, deep - 1, x, y)
    if (node.key !== undefined) {
      const s = node.status || 0
      const isRed = node.color === 'red'
      // 外圈：红黑树节点颜色（对齐资料：fill(node.color) circle(DIAMETER+8)）
      p.stroke(0)
      p.fill(isRed ? 'red' : 'black')
      p.circle(x, y, DIAMETER + 8)
      // 内圈：状态位颜色（覆盖式判断 8 > 4 > 2 > 1，对齐资料）
      let innerColor = COLORS.SORTED
      if ((s & 1) === 1) innerColor = 'pink'
      if ((s & 2) === 2) innerColor = COLORS.YELLOW
      if ((s & 4) === 4) innerColor = COLORS.GREEN
      if ((s & 8) === 8) innerColor = COLORS.WHITE
      p.fill(innerColor)
      p.circle(x, y, DIAMETER)
      p.fill(COLORS.BLACK); p.noStroke()
      p.text(node.key, x, y + 4)
    }
  }

  // 每棵树单独整体居中
  trees.forEach((tree, i) => {
    if (!tree) return
    const acc = { minX: null, maxX: null }
    calcBinaryBounds(tree, p.width / 2, n - 1, n, DIAMETER, hasNode, acc)
    let offsetX = 0
    if (acc.minX !== null && acc.maxX !== null) {
      offsetX = p.width / 2 - (acc.minX + acc.maxX) / 2
    }
    // 严格对齐资料 frame 函数：drawTree(node, width/2, DIAMETER/2 + 10 + i*120, n-1, 0, 0)
    draw(tree, p.width / 2 + offsetX, DIAMETER / 2 + 10 + i * 120, n - 1, 0, 0)
  })
}

// ============ 2-3 树绘制 ============
// 严格对齐 资料/资料/tree_2_3.html
// 布局公式:
//   - 水平步长: step = Math.pow(2, deep) * WIDTH / 8 - 47
//   - 垂直步长: Math.pow(2, n - deep) * WIDTH / 2
//   - 第 i 棵树起始 y: WIDTH / 2 + 10 + i * 180, deep = n - 1 - i
// 节点矩形: 上半黑色显示 keys, 下半红色显示 index
// keys 格式: node.keys.map((e, i) => e + subs[i]).join(' ')
export function drawTwoThreeTree(P5, data, params = {}) {
  if (!P5 || !data) return
  const p = P5
  const WIDTH = params.DIAMETER || 40
  const HEIGHT = params.HEIGHT || 25
  const n = params.treeDepth || 6
  const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

  function drawTree(node, x, y, deep, px, py, index) {
    if (!node) return
    if (px && py) {
      p.stroke(0)
      p.line(x, y, px, py)
    }
    const step = Math.pow(2, deep) * WIDTH / 8 - 47
    const vStep = Math.pow(2, n - deep) * WIDTH / 2
    const offsets = childOffsets(node.children ? node.children.length : 0, step)
    offsets.forEach((dx, i) => {
      drawTree(node.children[i], x + dx, y + vStep, deep - 1, x, y, i)
    })
    // 节点矩形：上半黑色显示 keys，下半红色显示 index
    p.stroke(0)
    const keys = (node.keys || []).map((e, i) => e + subs[i]).join(' ')
    const wi = WIDTH + keys.length * 2
    p.fill(COLORS.BLACK)
    p.rect(x - wi / 2, y - HEIGHT / 2, wi, HEIGHT)
    p.fill(COLORS.RED)
    p.rect(x - wi / 2, y + HEIGHT / 2, wi, HEIGHT / 2)
    p.noStroke()
    p.fill(COLORS.WHITE)
    p.text(keys, x, y + 4)
    p.fill(COLORS.WHITE)
    p.text(index !== undefined && index !== '' ? String(index) : '', x, y + HEIGHT / 2 + 11)
  }

  const trees = Array.isArray(data) ? data : [data]
  // 每棵树单独整体居中
  trees.forEach((tree, i) => {
    if (!tree) return
    const acc = { minX: null, maxX: null }
    calcMultiBounds(tree, p.width / 2, n - 1 - i, n, WIDTH, false, 0, acc)
    let offsetX = 0
    if (acc.minX !== null && acc.maxX !== null) {
      offsetX = p.width / 2 - (acc.minX + acc.maxX) / 2
    }
    // 严格对齐资料 frame: drawTree(node, width/2, WIDTH/2 + 10 + i*180, n - 1 - i, 0, 0, '')
    drawTree(tree, p.width / 2 + offsetX, WIDTH / 2 + 10 + i * 180, n - 1 - i, 0, 0, '')
  })
}

// ============ B-树绘制 ============
// 严格对齐 资料/资料/tree_n.html
// 布局公式:
//   - hightIncreament = Math.pow(2, totalHeight - node.height) * WIDTH
//   - step = Math.pow(2, node.height) * WIDTH - aj1 (aj1 默认 150, 可由 params.aj1 指定)
//   - 第一棵树起始: (p.width / 2 - 150, WIDTH / 2 + 10)
//   - 第二棵树起始: (p.width - 150, y2) 其中 y2 按高度差累计偏移
// 节点矩形: 上半黑色显示 keys, 下半红色显示 index
const BTREE_SUBS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
export function drawBTree(P5, data, params = {}) {
  if (!P5 || !data) return
  const p = P5
  const WIDTH = params.DIAMETER || 75
  const HEIGHT = params.HEIGHT || 25
  const aj1 = params.aj1 !== undefined ? params.aj1 : 150

  const trees = Array.isArray(data) ? data : [data]
  if (!trees[0]) return
  const totalHeight = trees[0].height

  function drawTree(node, x, y, px, py, index) {
    if (!node) return
    const hightIncreament = Math.pow(2, totalHeight - node.height) * WIDTH
    if (px && py) {
      p.stroke(0)
      p.line(x, y, px, py)
    }
    const step = Math.pow(2, node.height) * WIDTH - aj1
    const offsets = childOffsets(node.children ? node.children.length : 0, step)
    offsets.forEach((dx, i) => {
      drawTree(node.children[i], x + dx, y + hightIncreament, x, y, i)
    })
    // 节点矩形：上半黑色显示 keys，下半红色显示 index
    p.stroke(0)
    p.textSize(12)
    p.textAlign(p.CENTER)
    const keys = node.keys.map((e, i) => e + BTREE_SUBS[i]).join(' ')
    p.fill(COLORS.BLACK)
    p.rect(x - WIDTH / 2, y - HEIGHT / 2, WIDTH, HEIGHT)
    p.fill(COLORS.RED)
    p.rect(x - WIDTH / 2, y + HEIGHT / 2, WIDTH, HEIGHT / 2)
    p.noStroke()
    p.fill(COLORS.WHITE)
    p.text(keys, x, y + 4)
    p.fill(COLORS.WHITE)
    p.text(index, x, y + HEIGHT / 2 + 11)
  }

  // 整体居中：计算所有树的合并 bounding box
  const acc = { minX: null, maxX: null }
  // 第一棵树起始 x: p.width / 2 - 150
  calcMultiBounds(trees[0], p.width / 2 - 150, 0, 0, WIDTH, true, totalHeight, acc)
  // 第二棵树起始 x: p.width - 150
  if (trees.length > 1 && trees[1]) {
    calcMultiBounds(trees[1], p.width - 150, 0, 0, WIDTH, true, totalHeight, acc)
  }
  let offsetX = 0
  if (acc.minX !== null && acc.maxX !== null) {
    offsetX = p.width / 2 - (acc.minX + acc.maxX) / 2
  }

  // 严格对齐资料 frame 函数
  drawTree(trees[0], p.width / 2 - 150 + offsetX, WIDTH / 2 + 10, 0, 0, '')
  // 第二棵树（分裂过程中的新树）：y 需要按高度差累计偏移
  if (trees.length > 1 && trees[1]) {
    let y2 = WIDTH / 2 + 10
    for (let i = 0; i < totalHeight - trees[1].height; i++) {
      y2 += Math.pow(2, totalHeight - trees[1].height - 1 - i) * WIDTH
    }
    drawTree(trees[1], p.width - 150 + offsetX, y2, 0, 0, '')
  }
}

// ============ Huffman 森林专用 ============
// 资料中 huffman.html 用简单递归布局，本项目按资料风格实现
// 阶段化数据结构:
//   { forest: [...], phase: 'init' | 'offer' } - 仅森林
//   { forest: [...], a, b, phase: 'poll' } - 森林 + poll 出的 a, b
//   { forest: [...], parent, phase: 'merge' } - 森林 + 新创建的 parent
//   { tree, codes, phase: 'final' } - 最终单树 + 编码表
export function drawHuffmanForest(P5, data, params = {}) {
  if (!P5 || !data) return
  const p = P5
  const DIAMETER = params.DIAMETER || 30

  function depth(n) {
    if (!n || n.txt === undefined) return 0
    return Math.max(depth(n.left), depth(n.right)) + 1
  }

  function drawTree(n, x, y, hSpacing, vSpacing, px, py) {
    if (!n || n.txt === undefined) return
    if (px !== null && py !== null) { p.stroke(0); p.line(px, py, x, y) }
    const next = hSpacing / 2
    if (n.left) drawTree(n.left, x - hSpacing, y + vSpacing, next, vSpacing, x, y)
    if (n.right) drawTree(n.right, x + hSpacing, y + vSpacing, next, vSpacing, x, y)
    p.stroke(0)
    p.fill(COLORS.GREEN)
    p.circle(x, y, DIAMETER)
    p.fill(COLORS.BLACK)
    p.noStroke()
    p.textSize(11)
    p.text(n.txt, x, y + 4)
    p.textSize(10)
  }

  function drawForest(trees, baseY) {
    if (!trees || trees.length === 0) return
    const validTrees = trees.filter(t => t)
    if (validTrees.length === 0) return
    const maxD = Math.max(...validTrees.map(depth), 1)
    const totalWidth = p.width * 0.92
    const sectionWidth = totalWidth / validTrees.length
    const naturalH = DIAMETER * Math.pow(2, Math.max(maxD - 2, 0)) * 0.5
    const hSpacing = Math.min(sectionWidth * 0.4, naturalH)
    const vSpacing = Math.max(DIAMETER * 1.0, Math.min(DIAMETER * 1.6, (p.height * 0.4) / Math.max(maxD, 1)))
    const startX = (p.width - totalWidth) / 2 + sectionWidth / 2
    validTrees.forEach((tree, i) => {
      const x = startX + i * sectionWidth
      drawTree(tree, x, baseY, hSpacing, vSpacing, null, null)
    })
  }

  // 最终阶段：单棵树 + 编码表
  if (data.phase === 'final' && data.tree) {
    const d = depth(data.tree)
    if (d > 0) {
      const naturalH = DIAMETER * Math.pow(2, Math.max(d - 2, 0)) * 0.5
      const hSpacing = Math.min(p.width * 0.35, naturalH)
      const vSpacing = Math.max(DIAMETER * 1.0, Math.min(DIAMETER * 1.6, (p.height - DIAMETER * 2) / Math.max(d, 1)))
      const treeCenterX = data.codes ? p.width / 2 + 80 : p.width / 2
      drawTree(data.tree, treeCenterX, DIAMETER, hSpacing, vSpacing, null, null)
    }
    if (data.codes) {
      const entries = Object.entries(data.codes)
      p.fill(COLORS.BLACK)
      p.noStroke()
      p.textSize(14)
      p.textAlign(p.LEFT)
      let y = DIAMETER + 6
      const x = 16
      p.text('Huffman 编码：', x, y)
      y += 22
      entries.forEach(([ch, code]) => {
        p.fill(COLORS.BLACK)
        p.text(ch + ' : ' + code, x, y)
        y += 18
      })
      p.textAlign(p.CENTER)
    }
    return
  }

  // 构建阶段：上方森林
  if (data.forest) {
    drawForest(data.forest, DIAMETER)
  }

  // 下方区域：poll 出的 a, b 或 parent
  const lowerY = Math.max(p.height * 0.5, DIAMETER * 6)
  if (data.phase === 'poll' && data.a && data.b) {
    const spacing = p.width / 4
    const aX = p.width / 2 - spacing / 2
    const bX = p.width / 2 + spacing / 2
    const aDepth = depth(data.a)
    const bDepth = depth(data.b)
    const maxD = Math.max(aDepth, bDepth, 1)
    const naturalH = DIAMETER * Math.pow(2, Math.max(maxD - 2, 0)) * 0.5
    const hSpacing = Math.min(spacing * 0.4, naturalH)
    const vSpacing = DIAMETER * 1.3
    drawTree(data.a, aX, lowerY, hSpacing, vSpacing, null, null)
    drawTree(data.b, bX, lowerY, hSpacing, vSpacing, null, null)
    p.fill(COLORS.HIGHLIGHT)
    p.noStroke()
    p.textSize(13)
    p.text('a', aX, lowerY - DIAMETER)
    p.text('b', bX, lowerY - DIAMETER)
  } else if (data.phase === 'merge' && data.parent) {
    const parentDepth = depth(data.parent)
    const naturalH = DIAMETER * Math.pow(2, Math.max(parentDepth - 2, 0)) * 0.5
    const hSpacing = Math.min(p.width * 0.2, naturalH)
    const vSpacing = DIAMETER * 1.3
    drawTree(data.parent, p.width / 2, lowerY, hSpacing, vSpacing, null, null)
    p.fill(COLORS.BLACK)
    p.noStroke()
    p.textSize(13)
    p.text('parent', p.width / 2, lowerY - DIAMETER)
  }
}
