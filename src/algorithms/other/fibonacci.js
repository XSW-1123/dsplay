/**
 * 算法可视化模块：fibonacci
 *
 * @module algorithms/other/fibonacci.js
 * @category 其他
 * @description 生成「fibonacci」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
// 斐波那契数列 - 递归树可视化
// 对照资料/recursion_fibonacci.html 实现
// 支持记忆化缓存显示


// 构建递归树并产生动画帧
// d: Draw 实例, n: 斐波那契 n 值, frameRenderer: 帧渲染器, enableCache: 是否启用记忆化
/**
 * fibonacciSequence 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} n - 规模参数 n
 * @param {*} frameRenderer - 输入参数
 * @param {*} enableCache - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function fibonacciSequence(d, n, frameRenderer, enableCache = false) {
  const tree = { done: false }
  const cache = []
  cache[0] = 0
  cache[1] = 1

  // 初始空帧
  d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)

  function fib(val, t) {
    t.txt = `f(${val})`
    d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)

    // 记忆化命中
    if (enableCache && cache[val] !== undefined) {
      t.done = true
      d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)
      return cache[val]
    }

    if (val === 0) {
      t.done = true
      d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)
      return 0
    }
    if (val === 1) {
      t.done = true
      d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)
      return 1
    }

    t.left = { done: false }
    t.right = { done: false }
    const l = fib(val - 1, t.left)
    const r = fib(val - 2, t.right)
    const m = l + r
    t.done = true
    if (enableCache) {
      cache[val] = m
    }
    d.add({ cloned: clone(tree), array: [...cache] }, frameRenderer)
    return m
  }

  fib(n, tree)
}

// 构建完整斐波那契递归树（不产生中间帧，用于"显示重复"功能）
/**
 * buildFullFibTree 帧生成器
 * @param {*} n - 规模参数 n
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function buildFullFibTree(n) {
  const tree = { done: true }
  function build(val, t) {
    t.txt = `f(${val})`
    t.done = true
    if (val === 0) return 0
    if (val === 1) return 1
    t.left = { done: true }
    t.right = { done: true }
    const l = build(val - 1, t.left)
    const r = build(val - 2, t.right)
    return l + r
  }
  build(n, tree)
  return tree
}

// "显示重复"渲染器：相同 txt 的节点用相同颜色标识
/**
 * createDuplicateRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} params - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createDuplicateRenderer(P5, params) {
  const DIAMETER = params.DIAMETER || 35
  const n = params.n || 5
  const colorArray = ['#1abc9c', '#e67e22', '#3498db', '#f1c40f', '#9b59b6', '#e74c3c', '#67cdcc', '#f08d49', '#cc99cd', '#00FF99']
  const colorMap = new Map()
  let colorIndex = 0

  const totalHeight = (DIAMETER / 4) * (Math.pow(2, n + 1) - 2)
  const totalWidth = (DIAMETER / 4) * (Math.pow(2, n) - 1)
  const availHeight = P5.height - DIAMETER * 2
  const availWidth = P5.width * 0.92
  const heightScale = Math.min(1, availHeight / Math.max(totalHeight, 1))
  const widthScale = Math.min(1, (availWidth / 2) / Math.max(totalWidth, 1))
  const scale = Math.min(heightScale, widthScale)

  return ({ cloned }) => {
    const p = P5
    drawDupTree(p, cloned, p.width / 2, DIAMETER, n - 1, 0, 0, DIAMETER, n, scale, colorArray, colorMap, () => {
      if (colorIndex < colorArray.length) return colorArray[colorIndex++]
      return colorArray[colorIndex % colorArray.length]
    })
  }
}

function drawDupTree(p, node, x, y, deep, px, py, DIAMETER, n, scale, colorArray, colorMap, nextColor) {
  if (!node) return
  if (node.txt) {
    if (px && py) {
      p.stroke(0)
      p.line(x, y, px, py)
      p.noStroke()
    }
  }
  const hOffset = (Math.pow(2, deep) * DIAMETER / 4) * scale
  const vOffset = (Math.pow(2, n - deep) * DIAMETER / 4) * scale
  if (node.left) drawDupTree(p, node.left, x - hOffset, y + vOffset, deep - 1, x, y, DIAMETER, n, scale, colorArray, colorMap, nextColor)
  if (node.right) drawDupTree(p, node.right, x + hOffset, y + vOffset, deep - 1, x, y, DIAMETER, n, scale, colorArray, colorMap, nextColor)
  if (node.txt) {
    if (!colorMap.has(node.txt)) colorMap.set(node.txt, nextColor())
    p.fill(colorMap.get(node.txt))
    p.stroke(0)
    p.circle(x, y, DIAMETER)
    p.noStroke()
    p.fill('black')
    p.textSize(Math.max(10, DIAMETER * 0.3))
    p.text(node.txt, x, y + 4)
    p.textSize(10)
  }
}

// 创建斐波那契递归树渲染器
// 布局对照资料: 水平偏移 = 2^deep * DIAMETER/4, 垂直偏移 = 2^(n-deep) * DIAMETER/4
// 添加自适应缩放确保树完全在画布内
/**
 * createFibonacciRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} onLineChange - 输入参数
 * @param {*} params - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createFibonacciRenderer(P5, onLineChange, params) {
  const DIAMETER = params.DIAMETER || 35
  const RECT_WIDTH = params.RECT_WIDTH || 35
  const RECT_HEIGHT = params.RECT_HEIGHT || 25
  const n = params.n || 5
  const enableCache = params.enable_cache || false

  // 预计算自适应缩放因子
  const totalHeight = (DIAMETER / 4) * (Math.pow(2, n + 1) - 2)
  const totalWidth = (DIAMETER / 4) * (Math.pow(2, n) - 1)

  return ({ cloned, array: cache }) => {
    if (onLineChange) onLineChange(0)
    const p = P5

    // 计算自适应缩放
    const cacheHeight = enableCache ? 50 : 0
    const availHeight = p.height - DIAMETER * 2 - cacheHeight
    const availWidth = p.width * 0.92
    const heightScale = Math.min(1, availHeight / Math.max(totalHeight, 1))
    const widthScale = Math.min(1, (availWidth / 2) / Math.max(totalWidth, 1))
    const scale = Math.min(heightScale, widthScale)

    // 绘制递归树
    drawFibTree(p, cloned, p.width / 2, DIAMETER, n - 1, 0, 0, DIAMETER, n, scale)

    // 绘制缓存数组
    if (enableCache && cache && cache.length > 0) {
      const SPACING = 1
      const INDEX_RECT_HEIGHT = 20
      const LEFT = (p.width - cache.length * (RECT_WIDTH + SPACING)) / 2
      for (let i = 0; i < cache.length; i++) {
        const x = LEFT + i * (RECT_WIDTH + SPACING)
        const y = p.height - (SPACING + INDEX_RECT_HEIGHT)
        p.noStroke()
        p.fill('#67cdcc')
        p.rect(x, y, RECT_WIDTH, -RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(cache[i] !== undefined ? cache[i] : '', x + RECT_WIDTH / 2, y - 6)
        p.fill('#cc99cd')
        p.rect(x, p.height, RECT_WIDTH, -INDEX_RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(`f(${i})`, x + RECT_WIDTH / 2, p.height - 6)
      }
    }
  }
}

// 递归绘制斐波那契树
function drawFibTree(p, node, x, y, deep, px, py, DIAMETER, n, scale) {
  if (!node) return
  if (node.txt) {
    if (px && py) {
      p.stroke(0)
      p.line(x, y, px, py)
      p.noStroke()
    }
  }
  const hOffset = (Math.pow(2, deep) * DIAMETER / 4) * scale
  const vOffset = (Math.pow(2, n - deep) * DIAMETER / 4) * scale
  if (node.left) drawFibTree(p, node.left, x - hOffset, y + vOffset, deep - 1, x, y, DIAMETER, n, scale)
  if (node.right) drawFibTree(p, node.right, x + hOffset, y + vOffset, deep - 1, x, y, DIAMETER, n, scale)
  if (node.txt) {
    p.fill(node.done ? '#ccc' : '#00FF99')
    p.stroke(0)
    p.circle(x, y, DIAMETER)
    p.noStroke()
    p.fill('black')
    p.textSize(Math.max(10, DIAMETER * 0.3))
    p.text(node.txt, x, y + 4)
    p.textSize(10)
  }
}
