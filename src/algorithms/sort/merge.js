/**
 * 算法可视化模块：merge
 *
 * @module algorithms/sort/merge.js
 * @category 排序
 * @description 生成「merge」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * mergeSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function mergeSort(d, a, frameRenderer) {
  d.add({ array: a }, frameRenderer)
  ssplit(d, a, 0, a.length - 1, [], frameRenderer)
}

function ssplit(d, a1, i, j, a2, frameRenderer) {
  if (i == j) {
    return
  }
  const m = (i + j) >>> 1
  ssplit(d, a1, i, m, a2, frameRenderer)
  ssplit(d, a1, m + 1, j, a2, frameRenderer)
  merge(d, a1, i, m, m + 1, j, a2, frameRenderer)
  for (let k = i; k <= j; k++) {
    a1[k] = a2[k]
  }
  d.add({ array: a1, highlights: Array.from({ length: j - i + 1 }, (v, idx) => idx + i), pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], lineNumber: 2, keyframe: true }, frameRenderer)
}

function merge(d, a1, i, iEnd, j, jEnd, a2, frameRenderer) {
  const range = Array.from({ length: jEnd - i + 1 }, (v, idx) => idx + i)
  let k
  for (k = i; i <= iEnd && j <= jEnd; k++) {
    d.add({ array: a1, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [i, j, ...range], lineNumber: 5 }, frameRenderer)
    if (a1[i] < a1[j]) {
      a2[k] = a1[i]
      a1[k] = a1[i]
      i++
    } else {
      a2[k] = a1[j]
      a1[k] = a1[j]
      j++
    }
    d.add({ array: a1, highlights: [k, ...range], pointers: [{ index: k, text: 'k' }], lineNumber: 5 }, frameRenderer)
  }
  if (i > iEnd) {
    for (let x = j; x <= jEnd; x++, k++) {
      d.add({ array: a1, pointers: [{ index: x, text: 'j' }], highlights: [x, ...range], lineNumber: 5 }, frameRenderer)
      a2[k] = a1[x]
      a1[k] = a1[x]
    }
  }
  if (j > jEnd) {
    for (let x = i; x <= iEnd; x++, k++) {
      d.add({ array: a1, pointers: [{ index: x, text: 'i' }], highlights: [x, ...range], lineNumber: 5 }, frameRenderer)
      a2[k] = a1[x]
      a1[k] = a1[x]
    }
  }
}
