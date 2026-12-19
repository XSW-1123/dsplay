/**
 * 算法可视化模块：quickselect
 *
 * @module algorithms/dc/quickselect.js
 * @category 分治
 * @description 生成「quickselect」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * quickselect 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function quickselect(d, data, frameRenderer) {
  const { array, k } = data
  const arr = [...array]

  function partition(left, right) {
    const pivot = arr[right]
    let i = left
    for (let j = left; j < right; j++) {
      d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: right, i, j, msg: `pivot=${pivot}, 比较 arr[${j}]=${arr[j]}` }) }, frameRenderer)
      if (arr[j] < pivot) {
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
        i++
        d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: right, i, j, msg: `交换 arr[${i - 1}]↔arr[${j}]` }) }, frameRenderer)
      }
    }
    const tmp = arr[i]; arr[i] = arr[right]; arr[right] = tmp
    d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: i, i, j: -1, msg: `pivot归位到 ${i}, arr[${i}]=${arr[i]}` }) }, frameRenderer)
    return i
  }

  function select(left, right) {
    if (left === right) {
      d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: left, i: left, j: -1, done: left === k - 1, msg: `第${k}小 = ${arr[left]}` }) }, frameRenderer)
      return arr[left]
    }
    const p = partition(left, right)
    d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: p, i: -1, j: -1, msg: `pivot位置=${p}, 与 k-1=${k - 1} 比较` }) }, frameRenderer)
    if (p === k - 1) {
      d.add({ cloned: clone({ array: arr, k, left, right, pivotIndex: p, i: -1, j: -1, done: true, msg: `第${k}小 = ${arr[p]}` }) }, frameRenderer)
      return arr[p]
    } else if (p < k - 1) {
      return select(p + 1, right)
    } else {
      return select(left, p - 1)
    }
  }

  d.add({ cloned: clone({ array: arr, k, left: 0, right: arr.length - 1, pivotIndex: -1, i: -1, j: -1, msg: `在数组中找第${k}小的元素` }) }, frameRenderer)
  const result = select(0, arr.length - 1)
  return result
}
