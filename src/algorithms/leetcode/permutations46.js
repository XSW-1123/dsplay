/**
 * 算法可视化模块：permutations46
 *
 * @module algorithms/leetcode/permutations46.js
 * @category LeetCode
 * @description 生成「permutations46」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * permute 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} nums - 输入数组
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function permute(d, nums, frameRenderer) {
  const tree = { nodes: [], txt: '' }
  const visited = new Array(nums.length).fill(false)
  const stack = []
  d.add({ cloned: clone(tree), visited: [...visited], curr: '', array: nums }, frameRenderer)
  backtrack(nums, visited, stack, tree)
  d.add({ cloned: clone(tree), visited: new Array(nums.length).fill(false), curr: '', array: nums, done: true }, frameRenderer)

  function backtrack(list, visited, stack, t) {
    if (stack.length === list.length) return
    for (let i = 0; i < list.length; i++) {
      if (visited[i]) continue
      stack.push(list[i])
      visited[i] = true
      const node = { txt: stack.join(' '), nodes: [] }
      t.nodes.push(node)
      d.add({ cloned: clone(tree), visited: [...visited], curr: node.txt, array: list }, frameRenderer)
      backtrack(list, visited, stack, node)
      stack.pop()
      visited[i] = false
      d.add({ cloned: clone(tree), visited: [...visited], curr: stack.join(' '), array: list }, frameRenderer)
    }
  }
}
