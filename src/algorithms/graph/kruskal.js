/**
 * 算法可视化模块：kruskal
 *
 * @module algorithms/graph/kruskal.js
 * @category 图算法
 * @description 生成「kruskal」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runKruskal 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} callback - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runKruskal(cy, callback) {
  const edges = cy.edges().map(e => ({
    id: e.id(),
    source: e.source().id(),
    target: e.target().id(),
    weight: parseFloat(e.data('weight')) || 0,
    edge: e
  }))

  edges.sort((a, b) => a.weight - b.weight)

  const parent = {}
  const rank = {}
  cy.nodes().forEach(n => {
    parent[n.id()] = n.id()
    rank[n.id()] = 0
  })

  function find(x) {
    if (parent[x] !== x) parent[x] = find(parent[x])
    return parent[x]
  }

  function union(x, y) {
    const rx = find(x)
    const ry = find(y)
    if (rx === ry) return false
    if (rank[rx] < rank[ry]) parent[rx] = ry
    else if (rank[rx] > rank[ry]) parent[ry] = rx
    else { parent[ry] = rx; rank[rx]++ }
    return true
  }

  const mstEdges = []
  let step = 0

  for (const e of edges) {
    e.edge.style('line-color', '#f08d49')
    if (callback) callback({ type: 'consider', edge: e, step: step++ })

    if (union(e.source, e.target)) {
      e.edge.style('line-color', '#00FF99')
      mstEdges.push(e.edge)
      if (callback) callback({ type: 'accept', edge: e, step: step++ })
    } else {
      e.edge.style('line-color', '#444')
      if (callback) callback({ type: 'reject', edge: e, step: step++ })
    }
  }

  return { mstEdges }
}