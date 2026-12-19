/**
 * 算法可视化模块：quick
 *
 * @module algorithms/sort/quick.js
 * @category 排序
 * @description 生成「quick」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * quickSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function quickSort(d, a, frameRenderer) {
  const set = []
  _quick(d, a, 0, a.length - 1, set, frameRenderer)
  d.add({ array: a, sorts: [...set] }, frameRenderer)
}

function _quick(d, a, left, right, set, frameRenderer) {
  if (left >= right) {
    return
  }
  d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }], sorts: [...set] }, frameRenderer)
  const p = _partition(d, a, left, right, set, frameRenderer)
  _quick(d, a, left, p - 1, set, frameRenderer)
  _quick(d, a, p + 1, right, set, frameRenderer)
}

function _partition(d, a, left, right, set, frameRenderer) {
  let pv = a[right]
  let i = left
  let j = left
  d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: j, text: 'j' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
  while (j < right) {
    if (a[j] < pv) {
      if (i != j) {
        swap(a, i, j)
        d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: j, text: 'j' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
      }
      i++
      j++
      d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: j, text: 'j' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
    } else {
      j++
      d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: j, text: 'j' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
    }
  }
  if (i != right) {
    d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
    swap(a, i, right)
    d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
  }
  set.push(i)
  d.add({ array: a, pointers: [{ index: left, text: 'left' }, { index: right, text: 'right' }, { index: i, text: 'i' }], sorts: [...set] }, frameRenderer)
  return i
}

function swap(a, i, j) {
  const t = a[i]; a[i] = a[j]; a[j] = t
}
