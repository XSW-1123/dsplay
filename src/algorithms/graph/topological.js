/**
 * 算法可视化模块：topological
 *
 * @module algorithms/graph/topological.js
 * @category 图算法
 * @description 生成「topological」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runTopologicalSort 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} onStep - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runTopologicalSort(cy, onStep) {
  const nodes = cy.nodes()
  const ids = nodes.map(n => n.id())
  const inDegree = {}
  const adj = {}
  ids.forEach(id => { inDegree[id] = 0; adj[id] = [] })

  cy.edges().forEach(e => {
    const u = e.data('source'), v = e.data('target')
    if (u === v) return
    inDegree[v] = (inDegree[v] || 0) + 1
    adj[u].push({ v, edge: e })
  })

  const queue = []
  ids.forEach(id => { if (inDegree[id] === 0) queue.push(id) })

  const order = []
  let step = 0
  if (onStep) onStep(step++, 'init', null, order, [...queue], { ...inDegree })

  while (queue.length > 0) {
    const u = queue.shift()
    order.push(u)
    if (onStep) onStep(step++, 'visit', u, order, [...queue], { ...inDegree })
    for (const { v, edge } of adj[u]) {
      inDegree[v]--
      if (onStep) onStep(step++, 'decrement', u, order, [...queue], { ...inDegree }, { from: u, to: v, edge, toInDegree: inDegree[v] })
      if (inDegree[v] === 0) queue.push(v)
    }
  }

  const hasCycle = order.length < ids.length
  if (onStep) onStep(step++, 'done', null, order, [...queue], { ...inDegree }, null, hasCycle)
  return { order, hasCycle }
}
