// 数组类算法通用渲染器
// 从 VisualizerPage.vue 抽取，统一柱状图渲染逻辑
// 颜色/居中/文字绘制均委托给 helpers.js 公共工具

import { COLORS, centerStartX, calculateRectHeight, fitRectWidth } from './helpers.js'

// 数组类算法渲染器（支持 sorted/unsorted/sorts/gap 状态标记）
// onLineChange: (lineNumber) => void
// fixedHeight: 查找类算法使用固定高度柱（对齐资料 search_binary*.html），排序类按值比例
// title: 算法名称，绘制在画布顶部居中位置
// 帧数据字段：array/pointers/highlights/lineNumber/unsorted/sorted/gap/sorts/data
export function createSortArrayRenderer(P5, onLineChange, RECT_WIDTH, RECT_HEIGHT, fixedHeight = false, title = '') {
  // 希尔排序 gap 分组颜色（对齐资料 sort_shell.html）
  const GAP_COLORS = ['#FFA0A0', '#FF8080', '#FF6060', '#FF4040', '#FF2020', '#FF0000', '#E60000']
  function getGapColorArray(len, gap) {
    const arr = []
    for (let i = 0; i < len; i++) arr[i] = GAP_COLORS[i % gap]
    return arr
  }
  return ({ array, pointers, highlights, lineNumber, unsorted, sorted, gap, sorts, data: extra }) => {
    if (onLineChange) onLineChange(lineNumber)
    const p = P5
    const rw = fitRectWidth(p.width, array.length, RECT_WIDTH)
    const LEFT = centerStartX(p, array.length * rw)
    const hm = fixedHeight ? null : calculateRectHeight(array, 20, 100)
    const gapColors = gap ? getGapColorArray(array.length, gap) : null
    // 垂直居中：指针圆顶部在 baseY-165，需 ≥30（留给标题），故 baseY≥195
    const baseY = Math.max(195, (p.height + 180) / 2)
    // 顶部标题
    if (title) {
      p.fill(COLORS.TEXT_SECONDARY); p.noStroke()
      p.textSize(13); p.textAlign(p.CENTER)
      p.text(title, p.width / 2, 22)
      p.textSize(10)
    }
    for (let i = 0; i < array.length; i++) {
      const x = LEFT + i * rw
      const y = baseY - RECT_HEIGHT
      if (pointers && pointers.pointers) pointers.draw(p, i, x + rw / 2, RECT_HEIGHT, baseY)
      // 颜色优先级：highlights > sorts > sorted/unsorted边界 > gap > default
      let color = COLORS.DEFAULT
      if (highlights && highlights.includes(i)) color = COLORS.HIGHLIGHT
      else if (sorts && sorts.includes(i)) color = COLORS.SORTED
      else if (sorted !== undefined && i < sorted) color = COLORS.SORTED
      else if (unsorted !== undefined && i > unsorted) color = COLORS.SORTED
      else if (gapColors) color = gapColors[i] || COLORS.DEFAULT
      // 数据柱（向上生长）：查找用固定高度，排序按值比例
      const valueH = fixedHeight ? RECT_HEIGHT : hm.get(array[i])
      p.fill(color); p.stroke(COLORS.BORDER)
      p.rect(x, y, rw, -valueH)
      p.fill(COLORS.WHITE); p.noStroke()
      p.text(array[i], x + rw / 2, y - 6)
      // 索引条（居中后基线位置）
      p.fill(COLORS.INDEX); p.stroke(COLORS.BORDER)
      p.rect(x, baseY, rw, -RECT_HEIGHT)
      p.fill(COLORS.WHITE); p.noStroke()
      p.text(i, x + rw / 2, baseY - 6)
    }
    // 基线：索引条下方的分隔线，增强视觉层次
    p.stroke(COLORS.BORDER); p.strokeWeight(0.5); p.noFill()
    p.line(Math.max(10, LEFT - 12), baseY + 1.5, LEFT + array.length * rw + 12, baseY + 1.5)
    p.strokeWeight(1)
    // 顶部信息标签：gap 或自定义 label
    if (gap) { p.fill(COLORS.HIGHLIGHT); p.noStroke(); p.text(`gap = ${gap}`, 30, 42) }
    if (extra && extra.label) { p.fill(COLORS.HIGHLIGHT); p.noStroke(); p.text(extra.label, 30, 42) }
  }
}
