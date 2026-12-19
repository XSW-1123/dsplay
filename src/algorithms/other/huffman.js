/**
 * 算法可视化模块：huffman
 *
 * @module algorithms/other/huffman.js
 * @category 其他
 * @description 生成「huffman」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class HuffmanNode {
  constructor(freq, char = null) {
    this.freq = freq
    this.char = char
    this.left = null
    this.right = null
  }
}

class MinHeap {
  constructor(data = []) {
    this.data = [...data]
    for (let i = (this.data.length >>> 1) - 1; i >= 0; i--) this.down(i)
  }
  size() { return this.data.length }
  swap(i, j) { const t = this.data[i]; this.data[i] = this.data[j]; this.data[j] = t }
  down(parent) {
    const size = this.data.length
    while (true) {
      const left = 2 * parent + 1
      const right = left + 1
      let min = parent
      if (left < size && this.data[left].freq < this.data[min].freq) min = left
      if (right < size && this.data[right].freq < this.data[min].freq) min = right
      if (min === parent) break
      this.swap(min, parent)
      parent = min
    }
  }
  poll() {
    if (this.data.length === 0) return null
    const last = this.data.length - 1
    this.swap(0, last)
    const result = this.data.pop()
    this.down(0)
    return result
  }
  offer(item) {
    this.data.push(item)
    let child = this.data.length - 1
    while (child > 0) {
      const parent = (child - 1) >> 1
      if (this.data[child].freq < this.data[parent].freq) {
        this.swap(child, parent)
        child = parent
      } else {
        break
      }
    }
  }
}

/**
 * huffmanSequence 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} freqs - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function huffmanSequence(d, freqs, frameRenderer) {
  const heap = new MinHeap(freqs.map(f => new HuffmanNode(f.freq, f.char)))

  // 帧0: 初始堆状态
  d.add({ cloned: { forest: heap.data.map(toSimpleTree), phase: 'init' } }, frameRenderer)

  while (heap.size() >= 2) {
    // 帧1: poll 出 a, b
    const a = heap.poll()
    const b = heap.poll()
    d.add({
      cloned: {
        forest: heap.data.map(toSimpleTree),
        a: toSimpleTree(a),
        b: toSimpleTree(b),
        phase: 'poll'
      }
    }, frameRenderer)

    // 帧2: 创建 parent 节点
    const parent = new HuffmanNode(a.freq + b.freq)
    parent.left = a
    parent.right = b
    d.add({
      cloned: {
        forest: heap.data.map(toSimpleTree),
        parent: toSimpleTree(parent),
        phase: 'merge'
      }
    }, frameRenderer)

    // 帧3: offer 回堆
    heap.offer(parent)
    d.add({ cloned: { forest: heap.data.map(toSimpleTree), phase: 'offer' } }, frameRenderer)
  }

  // 最终帧：单棵树 + 编码表
  const root = heap.size() > 0 ? heap.poll() : null
  const codes = {}
  if (root) generateCodes(root, '', codes)
  d.add({
    cloned: { tree: toSimpleTree(root), codes: codes, phase: 'final' },
    keyframe: true
  }, frameRenderer)
}

function generateCodes(node, code, codes) {
  if (!node) return
  if (!node.left && !node.right) {
    codes[node.char] = code || '0'
    return
  }
  generateCodes(node.left, code + '0', codes)
  generateCodes(node.right, code + '1', codes)
}

function toSimpleTree(node) {
  if (!node) return null
  const isLeaf = !node.left && !node.right
  const txt = isLeaf
    ? (node.char || '') + '_' + node.freq
    : String(node.freq)
  return {
    txt: txt,
    left: toSimpleTree(node.left),
    right: toSimpleTree(node.right)
  }
}
