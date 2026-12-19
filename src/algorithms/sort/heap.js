/**
 * 算法可视化模块：heap
 *
 * @module algorithms/sort/heap.js
 * @category 排序
 * @description 生成「heap」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * heapSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function heapSort(d, a, frameRenderer) {
  const arr = [...a]
  d.add({ array: arr }, frameRenderer)
  heapify(d, arr, arr.length, frameRenderer)
  const n = arr.length - 1
  d.add({ array: arr, unsorted: n }, frameRenderer)
  for (let right = arr.length - 1; right > 0; right--) {
    d.add({ array: arr, pointers: [{ index: 0, text: '顶' }, { index: right, text: 'right' }], highlights: [0, right], unsorted: right, lineNumber: 4 }, frameRenderer)
    swap(arr, 0, right)
    d.add({ array: arr, pointers: [{ index: 0, text: '顶' }, { index: right, text: 'right' }], highlights: [0, right], unsorted: right - 1, lineNumber: 4, keyframe: true }, frameRenderer)
    down(d, arr, 0, right, frameRenderer)
  }
  d.add({ array: arr, unsorted: -1 }, frameRenderer)
}

function heapify(d, array, size, frameRenderer) {
  for (let i = (size >>> 1) - 1; i >= 0; i--) {
    down(d, array, i, size, frameRenderer)
  }
}

function down(d, array, parent, size, frameRenderer) {
  const left = parent * 2 + 1
  const right = left + 1
  let max = parent
  const ptrs = [{ index: parent, text: 'parent' }]
  if (left < size) ptrs.push({ index: left, text: 'left' })
  if (right < size) ptrs.push({ index: right, text: 'right' })
  d.add({ array, pointers: [...ptrs, { index: max, text: 'max' }], highlights: [parent, left, right].filter(i => i < size), lineNumber: 5 }, frameRenderer)
  if (left < size && array[left] > array[max]) {
    max = left
  }
  if (right < size && array[right] > array[max]) {
    max = right
  }
  if (max != parent) {
    d.add({ array, pointers: [{ index: parent, text: 'parent' }, { index: max, text: 'max' }], highlights: [parent, max], lineNumber: 5 }, frameRenderer)
    swap(array, max, parent)
    d.add({ array, pointers: [{ index: max, text: 'parent' }], highlights: [max, parent], lineNumber: 5, keyframe: true }, frameRenderer)
    down(d, array, max, size, frameRenderer)
  }
}

function swap(a, i, j) {
  const k = a[i]
  a[i] = a[j]
  a[j] = k
}
