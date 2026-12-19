/**
 * 算法可视化模块：foursum18
 *
 * @module algorithms/leetcode/foursum18.js
 * @category LeetCode
 * @description 生成「foursum18」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * fourSum 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} nums - 输入数组
 * @param {*} target - 目标值
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function fourSum(d, nums, target, frameRenderer) {
  const a = [...nums].sort((x, y) => x - y)
  const stack = []
  d.add({ cloned: clone({ i: 0, j: a.length - 1, sum: a[0] + a[a.length - 1], target, stack, array: a, found: false }) }, frameRenderer)
  kSum(0, a.length - 1, target, 4)
  d.add({ cloned: clone({ i: -1, j: -1, sum: 0, target, stack: [], array: a, done: true }) }, frameRenderer)

  function kSum(left, right, target, n) {
    if (n <= 2) { twoSum(left, right, target); return }
    for (let i = left; i < right - (n - 2); i++) {
      if (i > left && a[i] === a[i - 1]) continue
      stack.push({ v: a[i], i })
      kSum(i + 1, right, target - a[i], n - 1)
      stack.pop()
    }
  }

  function twoSum(left, right, target) {
    let i = left, j = right
    d.add({ cloned: clone({ i, j, sum: a[i] + a[j], target, stack, array: a, found: false }) }, frameRenderer)
    while (i < j) {
      const sum = a[i] + a[j]
      if (sum === target) {
        d.add({ cloned: clone({ i, j, sum, target, stack, array: a, found: true }) }, frameRenderer)
        i++; j--
        while (i < j && a[i] === a[i - 1]) i++
        while (i < j && a[j] === a[j + 1]) j--
        if (i <= j) d.add({ cloned: clone({ i, j, sum: a[i] + a[j], target, stack, array: a, found: false }) }, frameRenderer)
        continue
      } else if (sum < target) {
        i++
        if (i <= j) d.add({ cloned: clone({ i, j, sum: a[i] + a[j], target, stack, array: a, found: false }) }, frameRenderer)
      } else {
        j--
        if (i <= j) d.add({ cloned: clone({ i, j, sum: a[i] + a[j], target, stack, array: a, found: false }) }, frameRenderer)
      }
    }
  }
}
