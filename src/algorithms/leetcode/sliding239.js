/**
 * 算法可视化模块：sliding239
 *
 * @module algorithms/leetcode/sliding239.js
 * @category LeetCode
 * @description 生成「sliding239」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * maxSlidingWindow 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} nums - 输入数组
 * @param {*} k - 规模参数 k
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxSlidingWindow(d, nums, k, frameRenderer) {
  const n = nums.length
  if (n === 0 || k === 0) return
  const deque = [] // 单调递减队列，存索引
  const result = []
  const add = (extra) => d.add({ cloned: clone({ array: [...nums], deque: [...deque], result: [...result], k, ...extra }) }, frameRenderer)
  add({ i: 0, windowI: -1 })
  for (let i = 0; i < n; i++) {
    // 移除超出窗口的队首
    if (deque.length > 0 && deque[0] < i - k + 1) {
      deque.shift()
    }
    // 维护单调递减：移除比当前元素小的队尾
    while (deque.length > 0 && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop()
    }
    deque.push(i)
    // 形成窗口后记录结果
    if (i >= k - 1) {
      result.push(nums[deque[0]])
      add({ i, windowI: i, max: nums[deque[0]] })
    } else {
      add({ i, windowI: i })
    }
  }
  add({ i: n, windowI: n - 1, done: true })
}
