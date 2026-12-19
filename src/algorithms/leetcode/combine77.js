/**
 * 算法可视化模块：combine77
 *
 * @module algorithms/leetcode/combine77.js
 * @category LeetCode
 * @description 生成「combine77」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * combine 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function combine(d, data, frameRenderer) {
  const n = (data && data.n) || 4
  const k = (data && data.k) || 2
  const tree = { nodes: [], txt: '' }
  const stack = []
  d.add({ cloned: clone(tree), curr: '', skipIdx: -1, n, k }, frameRenderer)
  backtrack(1, n, k, stack, tree)
  d.add({ cloned: clone(tree), curr: '', skipIdx: -1, n, k, done: true }, frameRenderer)

  function backtrack(start, n, k, stack, t) {
    if (stack.length === k) return
    for (let i = start; i <= n; i++) {
      if (k - stack.length > n - i + 1) {
        d.add({ cloned: clone(tree), curr: stack.join(' '), skipIdx: i, n, k }, frameRenderer)
        continue
      }
      stack.push(i)
      const node = { txt: stack.join(' '), nodes: [] }
      t.nodes.push(node)
      d.add({ cloned: clone(tree), curr: node.txt, skipIdx: -1, n, k }, frameRenderer)
      backtrack(i + 1, n, k, stack, node)
      stack.pop()
      d.add({ cloned: clone(tree), curr: stack.join(' '), skipIdx: -1, n, k }, frameRenderer)
    }
  }
}
