/**
 * 算法可视化模块：lru
 *
 * @module algorithms/ds/lru.js
 * @category 数据结构
 * @description 生成「lru」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class DoublyNode {
  constructor(key, value, colorIndex = 0) {
    this.key = key
    this.value = value
    this.colorIndex = colorIndex
    this.prev = null
    this.next = null
  }
}

export class LRUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.map = new Map()
    this.head = new DoublyNode(0, 0)
    this.tail = new DoublyNode(0, 0)
    this.head.next = this.tail
    this.tail.prev = this.head
    this.colorCounter = 0
  }

  _remove(node) {
    node.prev.next = node.next
    node.next.prev = node.prev
  }

  _addToHead(node) {
    node.next = this.head.next
    node.prev = this.head
    this.head.next.prev = node
    this.head.next = node
  }

  _moveToHead(node) {
    this._remove(node)
    this._addToHead(node)
  }

  get(key) {
    if (!this.map.has(key)) return -1
    const node = this.map.get(key)
    this._moveToHead(node)
    return node.value
  }

  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key)
      node.value = value
      this._moveToHead(node)
    } else {
      const node = new DoublyNode(key, value, this.colorCounter++)
      this.map.set(key, node)
      this._addToHead(node)
      if (this.map.size > this.capacity) {
        const removed = this.tail.prev
        this._remove(removed)
        this.map.delete(removed.key)
      }
    }
  }

  getEntries() {
    const entries = []
    let cur = this.head.next
    while (cur !== this.tail) {
      entries.push({ key: cur.key, value: cur.value, colorIndex: cur.colorIndex })
      cur = cur.next
    }
    return entries
  }

  getMapEntries() {
    const entries = []
    for (const [key, node] of this.map) {
      entries.push({ key: node.key, value: node.value, colorIndex: node.colorIndex })
    }
    return entries
  }
}

// LRU 帧渲染器 - 对齐资料 leetcode_146.html drawTree 函数
// 渲染两个区域：下方 map 区域（key + {key,value} 双层，插入顺序）和上方 list 区域（单层 {key,value}，LRU 顺序）
/**
 * createLRUFrameRenderer 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} NEXT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createLRUFrameRenderer(drawInstance, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT) {
  const colors = ['#FFCF00', '#F2798F', '#AED4D4', '#A2D5F2', '#a7a7f2', '#a7f2a7', '#F2F2F2']
  return ({ node: entries, mapEntries, highlights, lineNumber }) => {
    const p = P5
    if (!entries) return
    const capacity = drawInstance._lruCapacity || 3
    // startX 基于容量计算（对齐资料）
    const startX = p.width / 2 - capacity / 2 * RECT_WIDTH
    // 下方 map 区域
    const mapY = p.height - 100
    // 上方 list 区域
    const listY = mapY - 100

    // 画 map 区域（双层：白色key + 彩色{key,value}，按插入顺序）
    const mapList = mapEntries || entries
    let mx = startX
    for (const e of mapList) {
      p.stroke(0)
      p.fill('#ffffff')
      p.rect(mx, mapY, RECT_WIDTH, RECT_HEIGHT)
      p.fill(colors[(e.colorIndex || 0) % colors.length])
      p.rect(mx, mapY + RECT_HEIGHT, RECT_WIDTH, RECT_HEIGHT)
      p.noStroke()
      p.fill('black')
      p.textSize(16)
      p.text(e.key, mx + RECT_WIDTH / 2, mapY + RECT_HEIGHT * 0.5 + 5)
      p.text(`{${e.key},${e.value}}`, mx + RECT_WIDTH / 2, mapY + RECT_HEIGHT * 1.5 + 5)
      mx += RECT_WIDTH
    }

    // 画 list 区域（单层彩色 {key,value}，LRU 顺序）
    let lx = startX
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i]
      p.stroke(0)
      p.fill(colors[(e.colorIndex || 0) % colors.length])
      p.rect(lx, listY, RECT_WIDTH, RECT_HEIGHT)
      p.noStroke()
      p.fill('black')
      p.textSize(16)
      p.text(`{${e.key},${e.value}}`, lx + RECT_WIDTH / 2, listY + RECT_HEIGHT * 0.5 + 5)
      lx += RECT_WIDTH
    }

    // 标签
    p.noStroke()
    p.fill('#ff371c')
    p.textSize(14)
    p.text('最新使用', startX - RECT_WIDTH / 2, listY + RECT_HEIGHT * 0.5 + 5)
    p.text('最久未用', startX + capacity * RECT_WIDTH + RECT_WIDTH / 2, listY + RECT_HEIGHT * 0.5 + 5)
    p.textSize(10)
  }
}
