/**
 * 算法可视化模块：binary
 *
 * @module algorithms/search/binary.js
 * @category 查找
 * @description 生成「binary」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * binarySearch 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} target - 目标值
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function binarySearch(d, a, target, frameRenderer) {
  d.add({ array: a }, frameRenderer)
  let i = 0, j = a.length - 1
  while (i <= j) {
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], lineNumber: 3 }, frameRenderer)
    const m = (i + j) >>> 1
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], lineNumber: 5 }, frameRenderer)
    if (target < a[m]) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], lineNumber: 6 }, frameRenderer)
      j = m - 1
    } else if (a[m] < target) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], lineNumber: 8 }, frameRenderer)
      i = m + 1
    } else {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [m], lineNumber: 10 }, frameRenderer)
      return m
    }
  }
  d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], lineNumber: 13 }, frameRenderer)
  return -1
}

// 二分查找 Leftmost (candidate 版本) - 严格遵循 资料/search_binary_left1.html 实现
/**
 * binarySearchLeftmost 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} target - 目标值
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function binarySearchLeftmost(d, a, target, frameRenderer) {
  d.add({ array: a }, frameRenderer)
  let i = 0, j = a.length - 1
  let ans = -1
  while (i <= j) {
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [ans], lineNumber: 4 }, frameRenderer)
    const m = (i + j) >>> 1
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 6 }, frameRenderer)
    if (target < a[m]) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 7 }, frameRenderer)
      j = m - 1
    } else if (a[m] < target) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 9 }, frameRenderer)
      i = m + 1
    } else {
      ans = m
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 12 }, frameRenderer)
      j = m - 1
    }
  }
  d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [ans], lineNumber: 15 }, frameRenderer)
  return ans
}

// 二分查找 Rightmost (candidate 版本) - 严格遵循 资料/search_binary_right1.html 实现
/**
 * binarySearchRightmost 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} target - 目标值
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function binarySearchRightmost(d, a, target, frameRenderer) {
  d.add({ array: a }, frameRenderer)
  let i = 0, j = a.length - 1
  let ans = -1
  while (i <= j) {
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [ans], lineNumber: 4 }, frameRenderer)
    const m = (i + j) >>> 1
    d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 6 }, frameRenderer)
    if (target < a[m]) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 7 }, frameRenderer)
      j = m - 1
    } else if (a[m] < target) {
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 9 }, frameRenderer)
      i = m + 1
    } else {
      ans = m
      d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }, { index: m, text: 'm' }], highlights: [ans], lineNumber: 12 }, frameRenderer)
      i = m + 1
    }
  }
  d.add({ array: a, pointers: [{ index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [ans], lineNumber: 15 }, frameRenderer)
  return ans
}
