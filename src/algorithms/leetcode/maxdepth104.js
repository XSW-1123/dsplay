/**
 * 算法可视化模块：maxdepth104
 *
 * @module algorithms/leetcode/maxdepth104.js
 * @category LeetCode
 * @description 生成「maxdepth104」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone, buildTreeFromArray } from '@/core/helpers.js'

/**
 * maxDepth 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxDepth(d, root, frameRenderer) {
  const tree = buildTreeFromArray(Array.isArray(root) ? root : [3, 9, 20, null, null, 15, 7])
  let maxD = 0
  d.add({ cloned: clone(tree), msg: '开始递归求最大深度', done: false, maxDepth: 0 }, frameRenderer)

  function dfs(node, depth, path) {
    if (!node) return 0
    node.highlight = true
    node.status = 1
    d.add({ cloned: clone(tree), msg: `访问节点 ${node.key}，当前深度 ${depth}`, done: false, maxDepth: maxD, currentDepth: depth }, frameRenderer)
    const l = dfs(node.left, depth + 1, path + 'L')
    node.status = 2
    d.add({ cloned: clone(tree), msg: `${node.key} 左子树深度=${l}`, done: false, maxDepth: maxD, currentDepth: depth }, frameRenderer)
    const r = dfs(node.right, depth + 1, path + 'R')
    node.status = 4
    const selfDepth = 1 + Math.max(l, r)
    if (selfDepth > maxD) maxD = selfDepth
    d.add({ cloned: clone(tree), msg: `${node.key} 右子树深度=${r}，自身深度=${selfDepth}`, done: false, maxDepth: maxD, currentDepth: depth }, frameRenderer)
    node.highlight = false
    return selfDepth
  }

  const result = dfs(tree, 1, '')
  d.add({ cloned: clone(tree), msg: `最大深度 = ${result}`, done: true, maxDepth: result }, frameRenderer)
  return result
}
