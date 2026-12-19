/**
 * 算法可视化模块：binaryop
 *
 * @module algorithms/other/binaryop.js
 * @category 其他
 * @description 生成「binaryop」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * binaryOperation 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} b - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function binaryOperation(d, a, b, frameRenderer) {
  const aBin = a.toString(2).padStart(8, '0').split('').map(Number)
  const bBin = b.toString(2).padStart(8, '0').split('').map(Number)
  const andBin = (a & b).toString(2).padStart(8, '0').split('').map(Number)
  const orBin = (a | b).toString(2).padStart(8, '0').split('').map(Number)
  const xorBin = (a ^ b).toString(2).padStart(8, '0').split('').map(Number)
  const shlBin = (a << 1).toString(2).padStart(8, '0').split('').map(Number)
  const shrBin = (a >> 1).toString(2).padStart(8, '0').split('').map(Number)

  d.add({ array: aBin, lineNumber: 1 }, frameRenderer)
  d.add({ array: aBin, sorts: [0], data: { label: `a = ${a}` }, lineNumber: 1 }, frameRenderer)
  d.add({ array: bBin, data: { label: `b = ${b}` }, lineNumber: 2 }, frameRenderer)
  d.add({ array: andBin, data: { label: `a & b = ${a & b}` }, keyframe: true, lineNumber: 3 }, frameRenderer)
  d.add({ array: orBin, data: { label: `a | b = ${a | b}` }, keyframe: true, lineNumber: 4 }, frameRenderer)
  d.add({ array: xorBin, data: { label: `a ^ b = ${a ^ b}` }, keyframe: true, lineNumber: 5 }, frameRenderer)
  d.add({ array: shlBin, data: { label: `a << 1 = ${a << 1}` }, keyframe: true, lineNumber: 6 }, frameRenderer)
  d.add({ array: shrBin, data: { label: `a >> 1 = ${a >> 1}` }, keyframe: true, lineNumber: 7 }, frameRenderer)
}