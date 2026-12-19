/**
 * 算法可视化模块：doublylinkedlist
 *
 * @module algorithms/ds/doublylinkedlist.js
 * @category 数据结构
 * @description 生成「doublylinkedlist」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

export class DoublyLinkedList {
  constructor() {
    this.head = { prev: null, value: '头', next: null }
    this.tail = { prev: null, value: '尾', next: null }
    this.head.next = this.tail
    this.tail.prev = this.head
  }

  init(d, frame) {
    d.add({ data: this }, frame)
  }

  addFirst(d, value, frame) {
    this.insert(d, 0, value, frame)
  }

  _addLast(value) {
    const [prev] = this.findLastNode()
    const added = { prev, value, next: this.tail }
    prev.next = added
    this.tail.prev = added
  }

  addLast(d, value, frame) {
    const [prev, idx] = this.findLastNode()
    d.add({ data: this, highlights: [idx, idx + 1] }, frame)
    const added = { prev, value, next: this.tail }
    d.add({ data: this, highlights: [idx, idx + 1], node: [value, null, null, idx + 1] }, frame)
    d.add({ data: this, highlights: [idx, idx + 1], node: [value, idx, null, idx + 1] }, frame)
    d.add({ data: this, highlights: [idx, idx + 1], node: [value, idx, idx + 1, idx + 1] }, frame)
    prev.next = added
    this.tail.prev = added
    d.add({ data: this }, frame)
  }

  findLastNode() {
    let curr
    let idx = -1
    for (curr = this.head; curr.next != this.tail; curr = curr.next, idx++) {
    }
    return [curr, idx]
  }

  findNode(index) {
    let i = -1
    for (let p = this.head; p != this.tail; p = p.next, i++) {
      if (i === index) {
        return p
      }
    }
    return null
  }

  insert(d, index, value, frame) {
    const prev = this.findNode(index - 1)
    if (prev != null) {
      d.add({ data: this, highlights: [index - 1, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, null, null, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, index - 1, null, index] }, frame)
      d.add({ data: this, highlights: [index - 1, index], node: [value, index - 1, index, index] }, frame)
      const next = prev.next
      const inserted = { prev, value, next }
      prev.next = inserted
      next.prev = inserted
      d.add({ data: this }, frame)
    }
  }

  remove(d, index, frame) {
    const prev = this.findNode(index - 1)
    if (prev != null) {
      const removed = prev.next
      if (removed != this.tail) {
        d.add({ data: this, highlights: [index - 1, index, index + 1] }, frame)
        const next = removed.next
        prev.next = next
        next.prev = prev
        d.add({ data: this, highlights: [index - 1, index], node: [removed.value, index - 1, index, index] }, frame)
        d.add({ data: this, highlights: [index - 1, index], node: [removed.value, null, index, index] }, frame)
        d.add({ data: this, highlights: [index - 1, index], node: [removed.value, null, null, index] }, frame)
      }
      d.add({ data: this }, frame)
    }
  }

  clone() {
    const list2 = new DoublyLinkedList()
    for (let curr1 = this.head; curr1 != this.tail; curr1 = curr1.next) {
      if (curr1 === this.head) {
        continue
      }
      list2._addLast(curr1.value)
    }
    return list2
  }

  toArray() {
    const result = []
    let cur = this.head.next
    while (cur !== this.tail) {
      result.push(cur.value)
      cur = cur.next
    }
    return result
  }

  get size() {
    let n = 0
    let cur = this.head.next
    while (cur !== this.tail) { n++; cur = cur.next }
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

// 双向链表帧渲染器（基于资料 frame 函数，增加垂直居中布局）
// 对齐资料 ds_doubly_linked_list(sentinal).html: PREV_WIDTH 和 NEXT_WIDTH 独立设置
/**
 * createDoublyLinkedListRenderer 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} NEXT_WIDTH - 输入参数
 * @param {*} PREV_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @param {*} title - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createDoublyLinkedListRenderer(drawInstance, P5, RECT_WIDTH, NEXT_WIDTH, PREV_WIDTH, RECT_HEIGHT, title = '') {
  return ({ data, highlights = [], node = [] }) => {
    const p = P5
    const UNIT = PREV_WIDTH + RECT_WIDTH + NEXT_WIDTH + RECT_WIDTH
    const BASE = UNIT + UNIT / 2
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

    p.noStroke()

    let i = 0
    let idx = -1
    let nextArrowX = null, nextArrowY = null, prevArrowX = null, prevArrowY = null, newX = null, newY = null
    if (nIndex >= 0) {
      // 画上方新增或删除的节点
      drawNodeRect(p, BASE + nIndex * UNIT - RECT_WIDTH - PREV_WIDTH, N_HEIGHT, nValue, true, RECT_WIDTH, PREV_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
      prevArrowX = BASE + nIndex * UNIT - RECT_WIDTH - PREV_WIDTH / 2
      prevArrowY = N_HEIGHT - RECT_HEIGHT / 2
      nextArrowX = BASE + nIndex * UNIT + NEXT_WIDTH / 2
      nextArrowY = N_HEIGHT
      newX = BASE + nIndex * UNIT - RECT_WIDTH / 2
      newY = N_HEIGHT
    }

    for (let curr = data.head; curr != null; curr = curr.next, i++, idx++) {
      const x = LEFT + i * UNIT
      const y = baseY

      if (nIndex >= 0 && nIndex === i) {
        // 当前位置与上方新节点重叠时，根据连接状态条件画箭头
        if (nPrev !== null && nPrev !== undefined) {
          drawArrow1(p, prevArrowX, prevArrowY, x + PREV_WIDTH + RECT_WIDTH / 2, y - RECT_HEIGHT, 'black')
        }
        if (nNext !== null && nNext !== undefined) {
          drawArrow1(p, nextArrowX, nextArrowY, x + UNIT + PREV_WIDTH + RECT_WIDTH / 2, y - RECT_HEIGHT, 'black')
        }
      }

      if (nNext === idx) {
        // 当前节点 prev 指向新节点（左上）
        drawArrow1(p, x + PREV_WIDTH / 2, y - RECT_HEIGHT, newX + 1, newY, 'black')
      } else {
        // prev 指向左（向后指）
        drawArrow2(p, x, y - RECT_HEIGHT / 2 - RECT_HEIGHT / 4, PREV_WIDTH + RECT_WIDTH, Math.PI, 'black')
      }
      if (nPrev === idx) {
        // 当前节点 next 指向新节点（右上）
        drawArrow1(p, x + PREV_WIDTH + RECT_WIDTH + NEXT_WIDTH / 2, y - RECT_HEIGHT / 2, newX - 1, newY, 'black')
      } else {
        // next 指向右（向前指）
        drawArrow2(p, x + PREV_WIDTH + RECT_WIDTH + NEXT_WIDTH, y - RECT_HEIGHT / 2 + RECT_HEIGHT / 4, RECT_WIDTH + NEXT_WIDTH, 0, 'black')
      }
      drawNodeRect(p, x, y, curr.value, highlights.includes(idx), RECT_WIDTH, PREV_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
    }
    // 基线
    p.stroke(0); p.strokeWeight(0.5); p.noFill()
    p.line(0, baseY + 1.5, p.width, baseY + 1.5)
    p.strokeWeight(1)
  }
}

// 画节点矩形（prev 矩形 + value 矩形 + next 矩形）
// 对齐资料 drawRect: prev 在下半部分，value 占整个高度，next 在下半部分
function drawNodeRect(p, x, y, txt, highlight, RECT_WIDTH, PREV_WIDTH, NEXT_WIDTH, RECT_HEIGHT) {
  // prev 矩形（下半部分，从 y - RECT_HEIGHT/2 往上画 -RECT_HEIGHT/2）
  p.fill('#1abc9c')
  p.rect(x, y - RECT_HEIGHT / 2, PREV_WIDTH, -RECT_HEIGHT / 2)

  // value 矩形（整个高度，从 y 往上画 -RECT_HEIGHT）
  if (highlight) {
    p.fill('#f08d49')
  } else {
    p.fill('#67cdcc')
  }
  p.rect(x + PREV_WIDTH, y, RECT_WIDTH, -RECT_HEIGHT)

  // 值文本（对齐资料: text(txt, x + PREV_WIDTH + RECT_WIDTH / 2, y - 6)，BASELINE 对齐）
  p.fill('#ffffff')
  p.text(txt, x + PREV_WIDTH + RECT_WIDTH / 2, y - 6)

  // next 矩形（下半部分，从 y 往上画 -RECT_HEIGHT/2）
  p.fill('#cc99cd')
  p.rect(x + PREV_WIDTH + RECT_WIDTH, y, NEXT_WIDTH, -RECT_HEIGHT / 2)
}
