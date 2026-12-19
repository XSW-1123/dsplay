/**
 * 算法可视化模块：prim
 *
 * @module algorithms/graph/prim.js
 * @category 图算法
 * @description 生成「prim」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runPrim 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} startNodeId - 输入参数
 * @param {*} onStep - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runPrim(cy, startNodeId, onStep) {
  const nodes = cy.nodes()
  const edges = cy.edges()
  const visited = new Set()
  const mstEdges = []

  visited.add(startNodeId || nodes[0].id())

  if (onStep) {
    onStep(0, startNodeId || nodes[0].id(), [...visited], [...mstEdges])
  }

  let step = 1
  while (visited.size < nodes.length) {
    let minEdge = null
    let minWeight = Infinity
    let nextNode = null

    edges.forEach(e => {
      const u = e.data('source')
      const v = e.data('target')
      const w = Number(e.data('weight') || 1)
      if (visited.has(u) && !visited.has(v) && w < minWeight) {
        minWeight = w
        minEdge = e
        nextNode = v
      }
      if (visited.has(v) && !visited.has(u) && w < minWeight) {
        minWeight = w
        minEdge = e
        nextNode = u
      }
    })

    if (!minEdge) break

    visited.add(nextNode)
    mstEdges.push(minEdge)

    if (onStep) {
      onStep(step++, nextNode, [...visited], [...mstEdges])
    }
  }

  return { visited, mstEdges }
}