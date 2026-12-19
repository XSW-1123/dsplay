/**
 * 算法可视化模块：dynamicarray
 *
 * @module algorithms/ds/dynamicarray.js
 * @category 数据结构
 * @description 生成「dynamicarray」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

export class DynamicArray {
  constructor(capacity = 8) {
    this.size = 0
    this.capacity = capacity
    this.array = new Array(capacity).fill(0)
  }

  _grow(d, frameRenderer) {
    const newCapacity = this.capacity + (this.capacity >> 1)
    const newArray = new Array(newCapacity).fill(0)
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity, newArray: [...newArray] },
      pointers: [{ index: this.size, text: 'size' }],
      lineNumber: 9,
      keyframe: true
    }, frameRenderer)
    const highlights = []
    for (let i = 0; i < this.size; i++) {
      newArray[i] = this.array[i]
      highlights.push(i)
    }
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity, newArray: [...newArray] },
      pointers: [{ index: this.size, text: 'size' }],
      highlights,
      lineNumber: 10
    }, frameRenderer)
    this.array = newArray
    this.capacity = newCapacity
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity },
      pointers: [{ index: this.size, text: 'size' }],
      lineNumber: 11
    }, frameRenderer)
  }

  addLast(value, d, frameRenderer) {
    this.add(this.size, value, d, frameRenderer)
  }

  add(index, value, d, frameRenderer) {
    if (this.size === this.capacity) {
      this._grow(d, frameRenderer)
    }
    if (index < this.size) {
      let highlights = []
      for (let j = index; j < this.size; j++) {
        highlights.push(j)
      }
      d.add({
        array: this.array,
        data: { size: this.size, capacity: this.capacity },
        pointers: [{ index: this.size, text: 'size' }],
        highlights,
        lineNumber: 4
      }, frameRenderer)
      highlights = []
      for (let j = this.size; j > index; j--) {
        highlights.push(j)
        this.array[j] = this.array[j - 1]
      }
      d.add({
        array: this.array,
        data: { size: this.size, capacity: this.capacity },
        pointers: [{ index: this.size, text: 'size' }],
        highlights,
        lineNumber: 4
      }, frameRenderer)
    }
    this.array[index] = value
    this.size++
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity },
      pointers: [{ index: this.size, text: 'size' }],
      lineNumber: 5
    }, frameRenderer)
  }

  remove(index, d, frameRenderer) {
    const removed = this.array[index]
    let highlights = []
    for (let j = index + 1; j < this.size; j++) {
      highlights.push(j)
    }
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity },
      pointers: [{ index: this.size, text: 'size' }],
      highlights,
      lineNumber: 14
    }, frameRenderer)
    highlights = []
    for (let j = index; j < this.size - 1; j++) {
      this.array[j] = this.array[j + 1]
      highlights.push(j)
    }
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity },
      pointers: [{ index: this.size, text: 'size' }],
      highlights,
      lineNumber: 15
    }, frameRenderer)
    this.size--
    d.add({
      array: this.array,
      data: { size: this.size, capacity: this.capacity },
      pointers: [{ index: this.size, text: 'size' }],
      lineNumber: 16
    }, frameRenderer)
    return removed
  }

  get(index) {
    return this.array[index]
  }

  clone() {
    return {
      array: this.array ? [...this.array] : null,
      size: this.size,
      capacity: this.capacity
    }
  }
}

// 动态数组专用渲染器
// 基于 资料 ds_dynamic_array.html frame 函数，增加垂直居中布局
// 主数组 y = baseY - RECT_HEIGHT，索引条 y = baseY，newArray y = baseY - RECT_HEIGHT * 4
/**
 * createDynamicArrayRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} onLineChange - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @param {*} title - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createDynamicArrayRenderer(P5, onLineChange, RECT_WIDTH, RECT_HEIGHT, title = '') {
  return ({ array, data, pointers, highlights, lineNumber }) => {
    if (onLineChange) onLineChange(lineNumber)
    const p = P5
    const size = data ? data.size : 0
    const capacity = data ? data.capacity : array.length
    const newArray = data ? data.newArray : null
    const hl = highlights || []
    const LEFT = RECT_WIDTH / 2
    // 垂直居中：指针圆顶部在 baseY-165，需 ≥30（留给标题），故 baseY≥195
    const baseY = Math.max(195, (p.height + 180) / 2)
    const y = baseY - RECT_HEIGHT
    // 顶部标题
    if (title) {
      p.fill('#666'); p.noStroke()
      p.textSize(13); p.textAlign(p.CENTER)
      p.text(title, p.width / 2, 22)
      p.textSize(10)
    }

    for (let i = 0; i < capacity + 1; i++) {
      const x = LEFT + i * RECT_WIDTH
      p.stroke(0)
      if (pointers && pointers.pointers) pointers.draw(p, i, x, RECT_HEIGHT, baseY)
      p.noStroke()

      if (i < capacity) {
        let color = '#ccc'
        if (i < size) color = '#67cdcc'
        if (hl.includes(i)) color = '#f08d49'
        p.fill(color)
        p.rect(x, y, RECT_WIDTH, -RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(array[i] != null ? array[i] : 0, x + RECT_WIDTH / 2, y - 6)
        p.fill('#cc99cd')
        p.rect(x, baseY, RECT_WIDTH, -RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(i, x + RECT_WIDTH / 2, baseY - 6)
      }
    }

    if (newArray) {
      const newY = baseY - RECT_HEIGHT * 4
      for (let i = 0; i < newArray.length; i++) {
        const x = LEFT + i * RECT_WIDTH
        let color = '#ccc'
        if (hl.includes(i)) color = '#f08d49'
        p.fill(color)
        p.rect(x, newY, RECT_WIDTH, -RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(newArray[i] != null ? newArray[i] : 0, x + RECT_WIDTH / 2, newY - 6)
        p.fill('#cc99cd')
        p.rect(x, baseY - RECT_HEIGHT * 3, RECT_WIDTH, -RECT_HEIGHT)
        p.fill('#ffffff')
        p.text(i, x + RECT_WIDTH / 2, baseY - RECT_HEIGHT * 3 - 6)
      }
    }
    // 基线
    p.stroke(0); p.strokeWeight(0.5); p.noFill()
    p.line(Math.max(10, LEFT - 12), baseY + 1.5, LEFT + capacity * RECT_WIDTH + 12, baseY + 1.5)
    p.strokeWeight(1)
  }
}
