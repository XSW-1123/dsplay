/**
 * 核心层公共工具函数（算法与渲染层共享的纯函数）。
 * @module core/helpers.js
 */

/** 统一配色常量（对齐资料 sort_bubble1.html / heap_max.html 等默认色系）。 */
export const COLORS = {
  DEFAULT: '#67cdcc',     // 默认青绿
  HIGHLIGHT: '#f08d49',   // 高亮/比较/交换橙
  INDEX: '#cc99cd',       // 索引紫
  SORTED: '#ccc',         // 已排序浅灰
  SORTED_DARK: '#444',    // 已排序深（堆排序用）
  FOUND: '#00FF99',       // 找到/通过绿
  GREEN: '#00FF99',       // 绿
  RED: '#ff371c',         // 红/违规
  YELLOW: '#f0ff1c',      // 黄/标记
  BLUE: '#64b5f6',        // 蓝
  WHITE: '#ffffff',       // 白文字
  BLACK: 'black',         // 黑文字
  BORDER: '#000000',      // 边框黑
  TEXT_SECONDARY: '#666', // 次要文字
  BG: '#eee'              // 背景灰
}

/**
 * 计算整体水平居中的起始 x 坐标（带 20px 最小左边距保护）。
 * @param {object} p p5 实例（取其 width）
 * @param {number} totalWidth 内容总宽度
 * @returns {number} 居中起始 x
 */
export function centerStartX(p, totalWidth) {
  return Math.max(20, (p.width - totalWidth) / 2)
}

/**
 * 返回数组的最小值与最大值。
 * @param {number[]} array 数值数组
 * @returns {[number, number]} [最小值, 最大值]
 */
export function minAndMax(array) {
  return [Math.min(...array), Math.max(...array)]
}

/**
 * 根据画布宽度与元素数量动态计算矩形宽度，防止溢出。
 * @param {number} canvasWidth 画布宽度
 * @param {number} count 元素数量
 * @param {number} preferred 期望宽度
 * @param {number} [minW=12] 最小宽度下限
 * @returns {number} 最终采用的矩形宽度
 */
export function fitRectWidth(canvasWidth, count, preferred, minW = 12) {
  if (!count || count <= 0) return preferred
  const maxAllowed = Math.floor((canvasWidth - 40) / count) - 2
  return Math.max(minW, Math.min(preferred, maxAllowed))
}

/**
 * 按值比例计算每个元素对应的矩形高度（用于柱状可视化）。
 * @param {number[]} array 数值数组
 * @param {number} minHeight 最小高度
 * @param {number} maxHeight 最大高度
 * @returns {Map<number, number>} 值 → 高度 的映射
 */
export function calculateRectHeight(array, minHeight, maxHeight) {
  const [min, max] = minAndMax(array)
  const map = new Map()
  if (min === max) {
    for (let i = 0; i < array.length; i++) {
      map.set(array[i], minHeight)
    }
    return map
  }
  for (let i = 0; i < array.length; i++) {
    map.set(
      array[i],
      minHeight + ((array[i] - min) / (max - min)) * (maxHeight - minHeight)
    )
  }
  return map
}

/**
 * 深拷贝（基于 JSON 序列化，适用于纯数据对象/数组）。
 * @template T
 * @param {T} obj 待拷贝对象
 * @returns {T} 深拷贝结果
 */
export function clone(obj) {
  return JSON.parse(JSON.stringify(obj, (k, v) => {
    if (v === Infinity) return '__Infinity__'
    if (v === -Infinity) return '__-Infinity__'
    return v
  }), (k, v) => {
    if (v === '__Infinity__') return Infinity
    if (v === '__-Infinity__') return -Infinity
    return v
  })
}

/**
 * 从层序遍历数组构建二叉树（LeetCode 风格，null 表示空节点）。
 * @param {(number|null)[]} arr 层序数组
 * @returns {Object|null} 根节点（含 left/right 引用），空输入返回 null
 */
export function buildTreeFromArray(arr) {
  if (!arr || arr.length === 0) return null
  const nodes = arr.map(v => v === null ? null : { txt: String(v), key: v, left: null, right: null, highlight: false })
  for (let i = 0; i < nodes.length; i++) {
    if (!nodes[i]) continue
    const li = 2 * i + 1, ri = 2 * i + 2
    if (li < nodes.length) nodes[i].left = nodes[li]
    if (ri < nodes.length) nodes[i].right = nodes[ri]
  }
  return nodes[0]
}
