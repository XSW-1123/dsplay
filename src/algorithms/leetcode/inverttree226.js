/**
 * 算法可视化模块：inverttree226
 *
 * @module algorithms/leetcode/inverttree226.js
 * @category LeetCode
 * @description 生成「inverttree226」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone, buildTreeFromArray } from '@/core/helpers.js'
/**
 * invertTree 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function invertTree(d, root, frameRenderer) {
  const tree = buildTreeFromArray(Array.isArray(root) ? root : [4,2,7,1,3,6,9])
  function invert(node) {
    if (!node) return
    node.highlight = true
    d.add({ cloned: clone(tree), msg: '访问 ' + node.key }, frameRenderer)
    const tmp = node.left
    node.left = node.right
    node.right = tmp
    node.status = 1
    d.add({ cloned: clone(tree), msg: '翻转 ' + node.key + ' 的子节点' }, frameRenderer)
    invert(node.left)
    invert(node.right)
  }
  d.add({ cloned: clone(tree), msg: '开始翻转' }, frameRenderer)
  invert(tree)
  d.add({ cloned: clone(tree), msg: '翻转完成', done: true }, frameRenderer)
}
