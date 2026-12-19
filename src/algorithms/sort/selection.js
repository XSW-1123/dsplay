/**
 * 算法可视化模块：selection
 *
 * @module algorithms/sort/selection.js
 * @category 排序
 * @description 生成「selection」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * selectionSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function selectionSort(d, a, frameRenderer) {
  const n = a.length - 1
  d.add({ array: a, unsorted: n }, frameRenderer)
  for (let right = a.length - 1; right > 0; right--) {
    let max = right
    d.add({ array: a, pointers: [{ index: right, text: 'right' }, { index: max, text: 'max' }], unsorted: right, lineNumber: 2 }, frameRenderer)
    for (let i = 0; i < right; i++) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: right, text: 'right' }, { index: max, text: 'max' }], highlights: [i, max], unsorted: right, lineNumber: 5 }, frameRenderer)
      if (a[i] > a[max]) {
        max = i
        d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: right, text: 'right' }, { index: max, text: 'max' }], highlights: [max], unsorted: right, lineNumber: 6 }, frameRenderer)
      }
    }
    swap(a, max, right)
    d.add({ array: a, pointers: [{ index: right, text: 'right' }, { index: max, text: 'max' }], highlights: [max, right], unsorted: right - 1, lineNumber: 10, keyframe: true }, frameRenderer)
  }
  d.add({ array: a, unsorted: -1 }, frameRenderer)
}

function swap(a, i, j) {
  const t = a[i]
  a[i] = a[j]
  a[j] = t
}
