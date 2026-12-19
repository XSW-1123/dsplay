/**
 * 算法可视化模块：mindepth111
 *
 * @module algorithms/leetcode/mindepth111.js
 * @category LeetCode
 * @description 生成「mindepth111」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone, buildTreeFromArray } from '@/core/helpers.js'

/**
 * minDepth 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} rootData - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function minDepth(d, rootData, frameRenderer) {
  const tree = buildTreeFromArray(Array.isArray(rootData) ? rootData : [3, 9, 20, null, null, 15, 7])
  let minD = Infinity
  d.add({ cloned: clone(tree), msg: '开始递归求最小深度', done: false, minDepth: '-' }, frameRenderer)

  function dfs(node, depth) {
    if (!node) return 0
    node.highlight = true
    node.status = 1
    d.add({ cloned: clone(tree), msg: `访问节点 ${node.key}，当前深度 ${depth}`, done: false, minDepth: minD === Infinity ? '-' : minD, currentDepth: depth }, frameRenderer)
    if (!node.left && !node.right) {
      node.status = 7
      if (depth < minD) minD = depth
      d.add({ cloned: clone(tree), msg: `叶子节点 ${node.key}，深度=${depth}，更新最小深度=${minD}`, done: false, minDepth: minD, currentDepth: depth }, frameRenderer)
      node.highlight = false
      return depth
    }
    let l = Infinity, r = Infinity
    if (node.left) {
      l = dfs(node.left, depth + 1)
      node.status = 2
      d.add({ cloned: clone(tree), msg: `${node.key} 左子树最小深度=${l === Infinity ? '∞' : l}`, done: false, minDepth: minD === Infinity ? '-' : minD, currentDepth: depth }, frameRenderer)
    }
    if (node.right) {
      r = dfs(node.right, depth + 1)
      node.status = 4
      d.add({ cloned: clone(tree), msg: `${node.key} 右子树最小深度=${r === Infinity ? '∞' : r}`, done: false, minDepth: minD === Infinity ? '-' : minD, currentDepth: depth }, frameRenderer)
    }
    const selfDepth = 1 + Math.min(l === Infinity ? Infinity : l, r === Infinity ? Infinity : r)
    node.status = 7
    node.highlight = false
    return selfDepth
  }

  const result = dfs(tree, 1)
  d.add({ cloned: clone(tree), msg: `最小深度 = ${result}`, done: true, minDepth: result }, frameRenderer)
  return result
}
