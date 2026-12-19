/**
 * 算法可视化模块：insertion
 *
 * @module algorithms/sort/insertion.js
 * @category 排序
 * @description 生成「insertion」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * insertionSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function insertionSort(d, a, frameRenderer) {
  d.add({ array: a }, frameRenderer)
  for (let j = 1; j < a.length; j++) {
    let i = j - 1
    let t = a[j]
    d.add({ array: a, sorted: j, pointers: [{ index: i, text: 'i' }, { index: j, text: `t=${t}` }, { index: j, text: 'low' }], keyframe: true }, frameRenderer)
    while (i >= 0 && t < a[i]) {
      a[i + 1] = a[i]
      d.add({ array: a, sorted: j, highlights: [i, i + 1], pointers: [{ index: i, text: 'i' }, { index: j, text: `t=${t}` }, { index: j, text: 'low' }] }, frameRenderer)
      i--
    }
    if (i + 1 != j) {
      a[i + 1] = t
    }
  }
  d.add({ array: a, sorted: a.length }, frameRenderer)
}
