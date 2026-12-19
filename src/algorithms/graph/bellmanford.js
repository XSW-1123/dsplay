/**
 * 算法可视化模块：bellmanford
 *
 * @module algorithms/graph/bellmanford.js
 * @category 图算法
 * @description 生成「bellmanford」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runBellmanFord 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} startNodeId - 输入参数
 * @param {*} onStep - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runBellmanFord(cy, startNodeId, onStep) {
  const nodes = cy.nodes()
  const edges = cy.edges()
  const dist = {}
  const prev = {}

  nodes.forEach(n => {
    dist[n.id()] = Infinity
    prev[n.id()] = null
  })
  dist[startNodeId] = 0

  let step = 0
  const V = nodes.length
  // 松弛 V-1 轮
  for (let i = 0; i < V - 1; i++) {
    let updated = false
    edges.forEach(e => {
      const u = e.data('source')
      const v = e.data('target')
      const w = Number(e.data('weight') || 1)
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w
        prev[v] = u
        updated = true
        if (onStep) onStep(step++, i, u, v, { ...dist })
      }
      if (dist[v] !== Infinity && dist[v] + w < dist[u]) {
        dist[u] = dist[v] + w
        prev[u] = v
        updated = true
        if (onStep) onStep(step++, i, v, u, { ...dist })
      }
    })
    if (!updated) break
  }

  // 负环检测
  let hasNegativeCycle = false
  edges.forEach(e => {
    const u = e.data('source')
    const v = e.data('target')
    const w = Number(e.data('weight') || 1)
    if ((dist[u] !== Infinity && dist[u] + w < dist[v]) || (dist[v] !== Infinity && dist[v] + w < dist[u])) {
      hasNegativeCycle = true
      if (onStep) onStep(step++, -1, u, v, { ...dist }, true)
    }
  })

  return { dist, prev, hasNegativeCycle }
}