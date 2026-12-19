/**
 * 算法可视化模块：shell
 *
 * @module algorithms/sort/shell.js
 * @category 排序
 * @description 生成「shell」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * shellSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function shellSort(d, a, frameRenderer) {
  const n = a.length
  for (let gap = n >>> 1; gap > 0; gap = gap >>> 1) {
    d.add({ array: a, gap, lineNumber: 2 }, frameRenderer)
    for (let low = gap; low < n; low++) {
      let i = low - gap
      let t = a[low]
      d.add({ array: a, gap, pointers: [{ index: low, text: 'low' }, { index: i, text: 'i' }], highlights: [low], lineNumber: 4 }, frameRenderer)
      while (i >= 0 && t < a[i]) {
        d.add({ array: a, gap, pointers: [{ index: low, text: 'low' }, { index: i, text: 'i' }], highlights: [i, low], lineNumber: 6 }, frameRenderer)
        a[i + gap] = a[i]
        d.add({ array: a, gap, pointers: [{ index: low, text: 'low' }, { index: i, text: 'i' }], highlights: [i + gap], lineNumber: 6 }, frameRenderer)
        i -= gap
      }
      if (i + gap != low) {
        a[i + gap] = t
        d.add({ array: a, gap, pointers: [{ index: low, text: 'low' }, { index: i + gap, text: 'i' }], highlights: [i + gap], lineNumber: 9, keyframe: true }, frameRenderer)
      }
    }
  }
}
