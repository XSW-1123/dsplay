/**
 * 算法可视化模块：floydcycle
 *
 * @module algorithms/ds/floydcycle.js
 * @category 数据结构
 * @description 生成「floydcycle」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class ListNode {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

/**
 * createCycleList 帧生成器
 * @param {*} values - 输入参数
 * @param {*} cycleEntry - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createCycleList(values, cycleEntry) {
  if (!values || values.length === 0) return null
  const nodes = values.map(v => new ListNode(v))
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1]
  }
  if (cycleEntry >= 0 && cycleEntry < nodes.length) {
    nodes[nodes.length - 1].next = nodes[cycleEntry]
  }
  return nodes[0]
}

/**
 * floydCycleDetection 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} head - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function floydCycleDetection(d, head, frameRenderer) {
  if (!head || !head.next) return null

  let slow = head
  let fast = head
  let step = 0

  // 阶段1：检测是否有环
  d.add({ node: head, turtle: slow, hare: fast, lineNumber: 1 }, frameRenderer)
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    step++
    d.add({ node: head, turtle: slow, hare: fast, lineNumber: 3, highlights: [step] }, frameRenderer)
    if (slow === fast) {
      d.add({ node: head, turtle: slow, hare: fast, lineNumber: 4, keyframe: true }, frameRenderer)
      break
    }
  }

  if (!fast || !fast.next) {
    d.add({ node: head, turtle: null, hare: null, lineNumber: 5, data: { label: '无环' }, keyframe: true }, frameRenderer)
    return null
  }

  // 阶段2：找到环的入口
  slow = head
  d.add({ node: head, turtle: slow, hare: fast, lineNumber: 6 }, frameRenderer)
  while (slow !== fast) {
    slow = slow.next
    fast = fast.next
    d.add({ node: head, turtle: slow, hare: fast, lineNumber: 7 }, frameRenderer)
  }
  d.add({ node: head, turtle: slow, hare: fast, data: { label: `环入口: ${slow.value}` }, lineNumber: 8, keyframe: true }, frameRenderer)

  return slow
}

// Floyd 判圈帧渲染器
/**
 * createFloydCycleRenderer 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} NEXT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createFloydCycleRenderer(drawInstance, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT) {
  return ({ node: head, turtle, hare, highlights, lineNumber, data: extra }) => {
    const p = P5
    // 收集所有节点
    const nodes = []
    const visited = new Set()
    let cur = head
    while (cur && !visited.has(cur)) {
      visited.add(cur)
      nodes.push(cur)
      cur = cur.next
    }

    if (nodes.length === 0) return

    const y = p.height / 2
    const totalW = nodes.length * (RECT_WIDTH + NEXT_WIDTH) + NEXT_WIDTH
    const startX = (p.width - totalW) / 2

    for (let i = 0; i < nodes.length; i++) {
      const x = startX + i * (RECT_WIDTH + NEXT_WIDTH)
      const valX = x + RECT_WIDTH / 2

      // 节点矩形
      p.stroke(0)
      const isHighlight = highlights && highlights.includes(i)
      p.fill(isHighlight ? '#f08d49' : '#67cdcc')
      p.rect(x, y - RECT_HEIGHT / 2, RECT_WIDTH, RECT_HEIGHT)
      p.fill('#ffffff')
      p.noStroke()
      p.text(nodes[i].value, valX, y + 4)

      // 箭头
      if (i < nodes.length - 1) {
        const nx = x + RECT_WIDTH
        p.stroke(0)
        p.fill('#cc99cd')
        p.rect(nx, y - RECT_HEIGHT / 2, NEXT_WIDTH, RECT_HEIGHT)
        const nextX = nx + NEXT_WIDTH + RECT_WIDTH / 2
        p.stroke(0)
        p.line(nx + NEXT_WIDTH / 2, y, nextX, y)
        p.fill(0)
        p.triangle(nextX - 5, y - 3, nextX, y, nextX - 5, y + 3)
      }

      // 龟标记
      if (turtle === nodes[i]) {
        p.fill('#00FF99')
        p.noStroke()
        p.circle(valX, y - RECT_HEIGHT / 2 - 12, 6)
        p.fill('#ffffff')
        p.text('T', valX, y - RECT_HEIGHT / 2 - 10)
      }

      // 兔标记
      if (hare === nodes[i]) {
        p.fill('#ff371c')
        p.noStroke()
        p.circle(valX + 10, y - RECT_HEIGHT / 2 - 12, 8)
        p.fill('#ffffff')
        p.text('H', valX + 10, y - RECT_HEIGHT / 2 - 10)
      }
    }

    if (extra && extra.label) {
      p.fill('#f08d49')
      p.noStroke()
      p.text(extra.label, 30, 20)
    }
  }
}