/**
 * 算法可视化模块：lock
 *
 * @module algorithms/other/lock.js
 * @category 其他
 * @description 生成「lock」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * lockDemo 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function lockDemo(d, frameRenderer) {
  // 帧1: 初始状态 - 对象无锁，两个线程都处于运行状态
  d.add({
    cloned: {
      step: 1,
      markword: '01',
      monitor: null,
      t1status: 'running',
      t2status: 'running',
      description: '初始状态：对象无锁 (markword=01)',
      owner: null,
      entryList: []
    },
    lineNumber: 1
  }, frameRenderer)

  // 帧2: 线程1 CAS 成功，获取轻量级锁
  d.add({
    cloned: {
      step: 2,
      markword: '00',
      monitor: null,
      t1status: 'locked',
      t2status: 'running',
      description: '线程1 CAS 成功，轻量级锁 (markword=00)',
      owner: 't1',
      entryList: []
    },
    lineNumber: 2
  }, frameRenderer)

  // 帧3: 线程2 竞争失败，锁膨胀为重量级锁，Monitor 创建
  d.add({
    cloned: {
      step: 3,
      markword: '10',
      monitor: { owner: 't1', cxq: ['t2'] },
      t1status: 'locked',
      t2status: 'waiting',
      description: '线程2 CAS 失败，锁膨胀为重量级锁 (markword=10)',
      owner: 't1',
      entryList: ['t2']
    },
    lineNumber: 3
  }, frameRenderer)

  // 帧4: 线程1 释放锁，线程2 从 EntryList(cxq) 中唤醒并获取锁
  d.add({
    cloned: {
      step: 4,
      markword: '10',
      monitor: { owner: 't2', cxq: [] },
      t1status: 'running',
      t2status: 'locked',
      description: '线程1 释放锁，线程2 从 cxq 唤醒获取锁',
      owner: 't2',
      entryList: []
    },
    lineNumber: 4
  }, frameRenderer)
}

// 创建锁机制帧渲染器
/**
 * createLockFrameRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} onLineChange - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createLockFrameRenderer(P5, onLineChange) {
  return ({ cloned, lineNumber }) => {
    if (!cloned) return
    if (onLineChange) onLineChange(lineNumber || 0)
    const p = P5
    const w = p.width
    const h = p.height

    const cx = w / 2
    const objY = h * 0.5
    const monitorY = h * 0.12
    const t1x = w * 0.18
    const t2x = w * 0.82
    const threadY = h * 0.78

    const BOX_W = Math.min(120, w * 0.2)
    const BOX_H = 30

    const markword = cloned.markword || '01'
    const t1status = cloned.t1status || 'running'
    const t2status = cloned.t2status || 'running'
    const owner = cloned.owner || null
    const entryList = cloned.entryList || []
    const monitor = cloned.monitor || null
    const description = cloned.description || ''
    const step = cloned.step || 0

    // ---- 绘制连接线 ----
    p.strokeWeight(1.5)

    if (cloned.monitor) {
      const mx = cx
      const my = monitorY + 70

      // Monitor 到 owner 线程
      const ownerThread = cloned.owner === 't1' ? t1x : t2x
      p.stroke('#f08d49')
      p.line(cx - 30, my, ownerThread, threadY - BOX_H / 2 - 5)
      drawArrowHead(p, cx - 30, my, ownerThread, threadY - BOX_H / 2 - 5, '#f08d49')

      // Monitor 到 cxq 等待线程
      if (cloned.entryList.length > 0) {
        const waitThread = cloned.entryList.includes('t1') ? t1x : t2x
        p.stroke('#ff371c')
        p.line(cx + 30, my, waitThread, threadY - BOX_H / 2 - 5)
        drawArrowHead(p, cx + 30, my, waitThread, threadY - BOX_H / 2 - 5, '#ff371c')
      }

      // owner / cxq 标签
      p.fill('#f08d49')
      p.noStroke()
      p.textSize(11)
      p.text('owner', cx - 30, my + 14)
      if (cloned.entryList.length > 0) {
        p.fill('#ff371c')
        p.text('cxq', cx + 30, my + 14)
      }
    }

    // 轻量级锁时：线程1 到 锁对象 的指针
    if (cloned.step === 2) {
      p.stroke('#f08d49')
      p.line(t1x, threadY - BOX_H / 2 - 5, cx, objY + BOX_H / 2 + 5)
      drawArrowHead(p, t1x, threadY - BOX_H / 2 - 5, cx, objY + BOX_H / 2 + 5, '#f08d49')
      p.fill('#f08d49')
      p.noStroke()
      p.textSize(11)
      p.text('指针', (t1x + cx) / 2, (threadY + objY) / 2)
    }

    p.strokeWeight(1)

    // ---- 绘制锁对象 ----
    drawBox(p, cx - BOX_W / 2, objY - BOX_H / 2, BOX_W, BOX_H, '#67cdcc', '#ffffff', '锁对象')
    // markword 标签
    const markColor = markword === '01' ? '#444' : (markword === '00' ? '#f08d49' : '#ff371c')
    drawBox(p, cx - 25, objY - BOX_H / 2 - 18, 50, 14, markColor, '#ffffff', 'mark[' + markword + ']', 10)

    // ---- 绘制线程1 ----
    const t1Color = t1status === 'locked' ? '#f08d49' : (t1status === 'waiting' ? '#ff371c' : '#67cdcc')
    drawBox(p, t1x - BOX_W / 2, threadY - BOX_H / 2, BOX_W, BOX_H, t1Color, '#ffffff', '线程1')
    p.fill('#666')
    p.noStroke()
    p.textSize(11)
    const t1Label = t1status === 'locked' ? '[持有锁]' : (t1status === 'waiting' ? '[等待中]' : '[运行中]')
    p.text(t1Label, t1x, threadY + BOX_H / 2 + 12)

    // ---- 绘制线程2 ----
    const t2Color = t2status === 'locked' ? '#f08d49' : (t2status === 'waiting' ? '#ff371c' : '#67cdcc')
    drawBox(p, t2x - BOX_W / 2, threadY - BOX_H / 2, BOX_W, BOX_H, t2Color, '#ffffff', '线程2')
    p.fill('#666')
    p.noStroke()
    p.textSize(11)
    const t2Label = t2status === 'locked' ? '[持有锁]' : (t2status === 'waiting' ? '[等待中]' : '[运行中]')
    p.text(t2Label, t2x, threadY + BOX_H / 2 + 12)

    // ---- 绘制 Monitor（重量级锁时） ----
    if (cloned.monitor) {
      const mw = BOX_W + 40
      const mh = 60

      p.stroke('#cc99cd')
      p.strokeWeight(2)
      p.fill('rgba(204, 153, 205, 0.1)')
      p.rect(cx - mw / 2, monitorY, mw, mh, 6)

      p.fill('#cc99cd')
      p.noStroke()
      p.textSize(13)
      p.text('Monitor', cx, monitorY - 8)

      p.textSize(11)
      p.fill('#f08d49')
      p.textAlign(p.LEFT, p.CENTER)
      p.text('owner: ' + (cloned.monitor.owner || 'null'), cx - mw / 2 + 12, monitorY + 22)
      p.fill('#ff371c')
      p.text('cxq: [' + (cloned.monitor.cxq.length ? cloned.monitor.cxq.join(', ') : '') + ']', cx - mw / 2 + 12, monitorY + 42)
      p.textAlign(p.CENTER, p.CENTER)
    }

    // ---- 步骤标记 ----
    p.fill('#666')
    p.noStroke()
    p.textSize(11)
    p.textAlign(p.LEFT, p.TOP)
    p.text(`步骤 ${step}/4`, 10, 10)
    p.textAlign(p.CENTER, p.CENTER)

    // ---- 描述文字 ----
    p.fill('black')
    p.noStroke()
    p.textSize(12)
    p.text(description, cx, h - 15)
  }
}

function drawBox(p, x, y, w, h, bg, fc, txt, r) {
  p.stroke(0)
  p.strokeWeight(1)
  p.fill(bg)
  if (r) p.rect(x, y, w, h, r)
  else p.rect(x, y, w, h)
  p.fill(fc)
  p.noStroke()
  p.textSize(12)
  p.textAlign(p.CENTER, p.CENTER)
  p.text(txt, x + w / 2, y + h / 2)
}

function drawArrowHead(p, x1, y1, x2, y2, color) {
  p.push()
  p.stroke(color)
  p.fill(color)
  const angle = p.atan2(y2 - y1, x2 - x1)
  const arrowSize = 6
  p.translate(x2, y2)
  p.rotate(angle - p.HALF_PI)
  p.triangle(-arrowSize / 2, arrowSize, 0, 0, arrowSize / 2, arrowSize)
  p.pop()
}
