/**
 * 算法可视化模块：lfu460
 *
 * @module algorithms/leetcode/lfu460.js
 * @category LeetCode
 * @description 生成「lfu460」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
export class LFUCache {
  constructor(capacity) { this.capacity = capacity; this.size = 0; this.minFreq = 0; this.keyMap = new Map(); this.freqMap = new Map(); this.colorCounter = 0 }
  get(key) { if (!this.keyMap.has(key)) return -1; const entry = this.keyMap.get(key); this.touch(key); return entry.value }
  put(key, value) {
    if (this.capacity <= 0) return
    if (this.keyMap.has(key)) { this.keyMap.get(key).value = value; this.touch(key); return }
    if (this.size >= this.capacity) { const minList = this.freqMap.get(this.minFreq); const oldKey = minList.keys().next().value; minList.delete(oldKey); this.keyMap.delete(oldKey); this.size-- }
    this.keyMap.set(key, { value, freq: 1, colorIndex: this.colorCounter++ }); if (!this.freqMap.has(1)) this.freqMap.set(1, new Map()); this.freqMap.get(1).set(key, true); this.minFreq = 1; this.size++
  }
  touch(key) {
    const entry = this.keyMap.get(key); const freq = entry.freq
    this.freqMap.get(freq).delete(key)
    if (freq === this.minFreq && this.freqMap.get(freq).size === 0) this.minFreq++
    entry.freq++
    if (!this.freqMap.has(entry.freq)) this.freqMap.set(entry.freq, new Map())
    this.freqMap.get(entry.freq).set(key, true)
  }
  clone() {
    const kvmap = {}
    const freqmap = {}
    const keys = [...this.keyMap.keys()].sort((a, b) => Number(a) - Number(b))
    for (const key of keys) {
      const entry = this.keyMap.get(key)
      kvmap[key] = { key, value: entry.value, freq: entry.freq, colorIndex: entry.colorIndex }
    }
    const freqKeys = [...this.freqMap.keys()].sort((a, b) => a - b)
    for (const freq of freqKeys) {
      const keySet = this.freqMap.get(freq)
      const list = []
      for (const k of keySet.keys()) {
        const entry = this.keyMap.get(k)
        list.push({ key: k, value: entry.value, freq: entry.freq, colorIndex: entry.colorIndex })
      }
      freqmap[freq] = list
    }
    return { kvmap, freqmap, capacity: this.capacity, size: this.size, minFreq: this.minFreq }
  }
}
/**
 * lfuInit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} capacity - 容量
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function lfuInit(d, capacity, frameRenderer) {
  const lfu = new LFUCache(capacity || 2)
  d.add({ cloned: lfu.clone() }, frameRenderer)
  return lfu
}
/**
 * lfuOp 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} lfu - 输入参数
 * @param {*} op - 输入参数
 * @param {*} key - 键 key
 * @param {*} value - 值 value
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function lfuOp(d, lfu, op, key, value, frameRenderer) {
  if (op === 'put') lfu.put(key, value)
  else if (op === 'get') lfu.get(key)
  d.add({ cloned: lfu.clone() }, frameRenderer)
}
/**
 * createLFUFrameRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createLFUFrameRenderer(P5, RECT_WIDTH, RECT_HEIGHT) {
  // 对齐资料 leetcode_460.html colors 调色板
  const colors = ['#FFCF00', '#F2798F', '#AED4D4', '#A2D5F2', '#a7a7f2', '#a7f2a7', '#F2F2F2']
  return ({ cloned: { kvmap, freqmap, capacity, minFreq } }) => {
    const p = P5
    const W = RECT_WIDTH || 80
    const H = RECT_HEIGHT || 20
    // 对齐资料: startX = width / 2 - capacity / 2 * RECT_WIDTH, startY = height - 100
    const startX = p.width / 2 - capacity / 2 * W
    const startY = p.height - 100

    // 下方 kvmap 区域 —— 对齐资料: 白色key + 彩色{key,value,freq}
    let kx = startX
    const kvKeys = Object.keys(kvmap).sort((a, b) => Number(a) - Number(b))
    for (const k of kvKeys) {
      const node = kvmap[k]
      p.stroke('black')
      p.fill('white')
      p.rect(kx, startY, W, H)
      p.fill(colors[(node.colorIndex || 0) % colors.length])
      p.rect(kx, startY + H, W, H)
      p.noStroke(); p.fill('black'); p.textSize(16)
      p.text(node.key, kx + W / 2, startY + H * 0.5 + 5)
      p.text(`{${node.key},${node.value},${node.freq}}`, kx + W / 2, startY + H * 1.5 + 5)
      kx += W
    }

    // 上方 freqmap 区域 —— 对齐资料: y = startY - 100, 白色freq + 彩色{key,value,freq}
    let fx = startX
    const fy = startY - 100
    const freqKeys = Object.keys(freqmap).sort((a, b) => Number(a) - Number(b))
    for (const fk of freqKeys) {
      const list = freqmap[fk]
      p.stroke('black')
      p.fill('white')
      p.rect(fx, fy, W, H)
      p.noStroke(); p.fill('black'); p.textSize(16)
      p.text(fk, fx + W / 2, fy + H * 0.5 + 5)
      let ny = fy
      for (const node of list) {
        ny += H
        p.stroke('black')
        p.fill(colors[(node.colorIndex || 0) % colors.length])
        p.rect(fx, ny, W, H)
        p.noStroke(); p.fill('black'); p.textSize(16)
        p.text(`{${node.key},${node.value},${node.freq}}`, fx + W / 2, ny + H * 0.5 + 5)
      }
      fx += W
    }

    // minFreq 文本 —— 对齐资料: y = startY - 200, fill('red')
    p.noStroke(); p.fill('red'); p.textSize(16)
    p.text(`minFreq = ${minFreq}`, startX + W / 2, startY - 200 + H / 2 + 5)
  }
}
