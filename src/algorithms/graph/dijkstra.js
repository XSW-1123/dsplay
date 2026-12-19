/**
 * 算法可视化模块：dijkstra
 *
 * @module algorithms/graph/dijkstra.js
 * @category 图算法
 * @description 生成「dijkstra」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runDijkstra 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} startNodeId - 输入参数
 * @param {*} onStep - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runDijkstra(cy, startNodeId, onStep) {
  const nodes = cy.nodes()
  const edges = cy.edges()

  const dist = {}
  const prev = {}
  const visited = new Set()

  nodes.forEach(n => {
    dist[n.id()] = Infinity
    prev[n.id()] = null
  })
  dist[startNodeId] = 0

  let step = 0
  while (visited.size < nodes.length) {
    let u = null
    let minDist = Infinity
    nodes.forEach(n => {
      if (!visited.has(n.id()) && dist[n.id()] < minDist) {
        minDist = dist[n.id()]
        u = n.id()
      }
    })

    if (u === null || dist[u] === Infinity) break

    visited.add(u)

    if (onStep) {
      onStep(step++, u, { ...dist }, [...visited], { ...prev })
    }

    edges.forEach(e => {
      const s = e.data('source'), t = e.data('target')
      const w = Number(e.data('weight') || 1)
      let v = null
      if (s === u) v = t
      else if (t === u) v = s
      if (v !== null && !visited.has(v) && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w
        prev[v] = u
      }
    })
  }

  return { dist, prev, visited }
}