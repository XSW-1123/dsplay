/**
 * 算法可视化模块：linkedlist
 *
 * @module algorithms/ds/linkedlist.js
 * @category 数据结构
 * @description 生成「linkedlist」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

export class SinglyLinkedList {
  constructor() {
    this.head = null
  }

  static createNode(value) {
    return { value, next: null }
  }

  init(d, frame) {
    d.add({ data: this }, frame)
  }

  _addLast(value) {
    const [last] = this.findLastNode()
    if (last == null) {
      this.head = { value, next: null }
      return
    }
    last.next = { value, next: null }
  }

  addFirst(d, value, frame) {
    if (this.head == null) {
      // 空链表：帧1 显示新节点，帧2 head 指向新节点，帧3 完成
      d.add({ data: this, node: [value, null, null, 0] }, frame)
      d.add({ data: this, node: [value, -1, null, 0] }, frame)
      this.head = { value, next: this.head }
      d.add({ data: this }, frame)
      return
    }
    // 非空链表：帧1 显示新节点并高亮第0个，帧2 新节点指向原head，帧3 head 指向新节点，帧4 完成
    d.add({ data: this, highlights: [0], node: [value, null, null, 0] }, frame)
    d.add({ data: this, highlights: [0], node: [value, null, 0, 0] }, frame)
    d.add({ data: this, highlights: [0], node: [value, -1, 0, 0] }, frame)
    this.head = { value, next: this.head }
    d.add({ data: this }, frame)
  }

  addLast(d, value, frame) {
    const [last, idx] = this.findLastNode()
    if (last == null) {
      this.head = { value, next: null }
      d.add({ data: this }, frame)
      return
    }
    // 找到帧 + 完成帧
    d.add({ data: this, highlights: [idx] }, frame)
    last.next = { value, next: null }
    d.add({ data: this }, frame)
  }

  findLastNode() {
    if (this.head == null) {
      return [null, 0]
    }
    let curr
    let idx = 0
    for (curr = this.head; curr.next != null; curr = curr.next, idx++) {
    }
    return [curr, idx]
  }

  findNode(index) {
    let i = 0
    for (let curr = this.head; curr != null; curr = curr.next, i++) {
      if (i === index) {
        return curr
      }
    }
    return null
  }

  insert(d, index, value, frame) {
    if (index === 0) {
      this.addFirst(d, value, frame)
      return
    }
    const prev = this.findNode(index - 1)
    if (prev != null) {
      // 找到帧 + 显示新节点 + 新节点指向原next + prev指向新节点 + 完成
      d.add({ data: this, highlights: [index - 1, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, null, null, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, null, prev.next ? index : null, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, index - 1, prev.next ? index : null, index] }, frame)
      prev.next = { value, next: prev.next }
      d.add({ data: this }, frame)
    }
  }

  remove(d, index, frame) {
    if (index === 0) {
      if (this.head != null) {
        // 找到帧 + head 指向 curr.next + 断开 curr + 完成
        d.add({ data: this, highlights: [index, index + 1] }, frame)
        const curr = this.head
        this.head = this.head.next
        d.add({ data: this, highlights: [index - 1, index], node: [curr.value, -1, 0, index] }, frame)
        d.add({ data: this, highlights: [index - 1, index], node: [curr.value, null, 0, index] }, frame)
        d.add({ data: this }, frame)
      }
      return
    }

    const prev = this.findNode(index - 1)
    if (prev != null) {
      const curr = prev.next
      d.add({ data: this, highlights: [index - 1, index, index + 1] }, frame)
      if (curr != null) {
        prev.next = curr.next
        d.add({ data: this, highlights: [index - 1, index], node: [curr.value, index - 1, prev.next ? index : null, index] }, frame)
        d.add({ data: this, highlights: [index - 1, index], node: [curr.value, null, prev.next ? index : null, index] }, frame)
      }
      d.add({ data: this }, frame)
    }
  }

  clone() {
    const list2 = new SinglyLinkedList()
    for (let curr1 = this.head; curr1 != null; curr1 = curr1.next) {
      list2._addLast(curr1.value)
    }
    return list2
  }

  toArray() {
    const result = []
    let cur = this.head
    while (cur) { result.push(cur.value); cur = cur.next }
    return result
  }

  get size() {
    let n = 0
    let cur = this.head
    while (cur) { n++; cur = cur.next }
    return n
  }
}

// 画两点之间的箭头（对应资料 arrow1）
function drawArrow1(p, x1, y1, x2, y2, color) {
  p.push()
  p.stroke(color)
  p.fill(color)
  p.line(x1, y1, x2, y2)
  const angle = Math.atan2(y1 - y2, x1 - x2)
  p.translate(x2, y2)
  p.rotate(angle - p.HALF_PI)
  p.triangle(-1, 3, 0, 0, 1, 3)
  p.pop()
}

// 按起点+长度+角度画箭头（对应资料 arrow2）
function drawArrow2(p, x, y, length, angle, color) {
  p.push()
  p.stroke(color)
  p.fill(color)
  const x2 = x + Math.cos(angle) * length
  const y2 = y + Math.sin(angle) * length
  p.line(x, y, x2, y2)
  p.translate(x2, y2)
  p.rotate(angle + p.HALF_PI)
  p.triangle(-1, 3, 0, 0, 1, 3)
  p.pop()
}

// 链表帧渲染器（基于资料 frame 函数，增加垂直居中布局）
/**
 * createLinkedListFrameRenderer 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} NEXT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @param {*} title - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createLinkedListFrameRenderer(drawInstance, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT, title = '') {
  return ({ data, highlights = [], node = [], lineNumber }) => {
    if (lineNumber > 0 && lineNumber !== 1000) {
      // 行号留给外部代码同步处理
    }
    const p = P5
    const UNIT = RECT_WIDTH + NEXT_WIDTH + RECT_WIDTH
    const BASE = UNIT / 2
    const LEFT = UNIT / 2

    const [nValue, nPrev, nNext, nIndex] = [...node]
    // 垂直居中：新节点在 baseY-80，需 ≥30（留给标题），故 baseY≥110
    const baseY = Math.max(110, (p.height + 100) / 2)
    const N_HEIGHT = baseY - 80

    // 顶部标题
    if (title) {
      p.fill('#666'); p.noStroke()
      p.textSize(13); p.textAlign(p.CENTER)
      p.text(title, p.width / 2, 22)
      p.textSize(10)
    }

    // head 指针矩形（对齐资料: rect(0, height, NEXT_WIDTH, -RECT_HEIGHT)）
    p.noStroke()
    p.fill('#dd7777')
    p.rect(0, baseY, NEXT_WIDTH, -RECT_HEIGHT)
    // 对齐资料: nPrev !== -1 时画 head 水平箭头（undefined 也画）
    if (nPrev !== -1) {
      drawArrow2(p, NEXT_WIDTH, baseY - RECT_HEIGHT / 2, RECT_WIDTH - 6, 0, 'black')
    } else {
      // head 指向新节点（从 head 顶部到新节点）
      drawArrow1(p, NEXT_WIDTH / 2, baseY - RECT_HEIGHT, BASE + nIndex * UNIT - RECT_WIDTH / 2, N_HEIGHT, 'black')
    }

    let i = 0
    let idx = -1

    // 先画新节点（如果存在）
    if (nIndex >= 0) {
      drawNodeRect(p, BASE + nIndex * UNIT - RECT_WIDTH, N_HEIGHT, nValue, true, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
      if (nNext == null) {
        // 新节点指向 null（水平箭头）
        drawArrow2(p, BASE + nIndex * UNIT + NEXT_WIDTH, N_HEIGHT - RECT_HEIGHT / 2, RECT_WIDTH, 0, 'black')
      }
    }

    // 遍历链表节点
    for (let curr = data.head; curr != null; curr = curr.next, i++, idx++) {
      const x = LEFT + i * UNIT
      const y = baseY

      if (nNext === idx + 1) {
        // 新节点指向当前节点（从新节点 next 中点到当前节点顶部）
        drawArrow1(p, BASE + nIndex * UNIT + NEXT_WIDTH / 2, N_HEIGHT, x + RECT_WIDTH / 2, y - RECT_HEIGHT, 'black')
      }
      if (nPrev === idx + 1) {
        // 当前节点指向新节点（从当前节点 next 中点到新节点顶部）
        drawArrow1(p, x + RECT_WIDTH + NEXT_WIDTH / 2, y - RECT_HEIGHT, BASE + nIndex * UNIT - RECT_WIDTH / 2, N_HEIGHT, 'black')
      } else {
        // 正常箭头连接下一个节点（水平）
        drawArrow2(p, x + RECT_WIDTH + NEXT_WIDTH, y - RECT_HEIGHT / 2, RECT_WIDTH, 0, 'black')
      }

      drawNodeRect(p, x, y, curr.value, highlights.includes(idx + 1), RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
    }
    // 基线
    p.stroke(0); p.strokeWeight(0.5); p.noFill()
    p.line(0, baseY + 1.5, p.width, baseY + 1.5)
    p.strokeWeight(1)
  }
}

// 画节点矩形（value 矩形 + next 指针矩形）
// 对齐资料 drawRect: rect(x, y, RECT_WIDTH, -RECT_HEIGHT), text(txt, x + RECT_WIDTH / 2, y - 6)
function drawNodeRect(p, x, y, txt, highlight, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT) {
  // value 矩形（从 y 往上画 -RECT_HEIGHT）
  if (highlight) {
    p.fill('#f08d49')
  } else {
    p.fill('#67cdcc')
  }
  p.rect(x, y, RECT_WIDTH, -RECT_HEIGHT)

  // 值文本（对齐资料: text(txt, x + RECT_WIDTH / 2, y - 6)，使用 BASELINE 对齐）
  p.fill('#ffffff')
  p.text(txt, x + RECT_WIDTH / 2, y - 6)

  // next 指针矩形
  p.fill('#cc99cd')
  p.rect(x + RECT_WIDTH, y, NEXT_WIDTH, -RECT_HEIGHT)
}
