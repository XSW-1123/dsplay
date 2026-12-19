/**
 * 算法可视化模块：floyd
 *
 * @module algorithms/graph/floyd.js
 * @category 图算法
 * @description 生成「floyd」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runFloyd 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} onStep - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runFloyd(cy, onStep) {
  const nodes = cy.nodes()
  const edges = cy.edges()
  const n = nodes.length
  const nodeIds = nodes.map(n => n.id())

  const dist = {}
  const next = {}

  nodeIds.forEach(i => {
    dist[i] = {}
    next[i] = {}
    nodeIds.forEach(j => {
      dist[i][j] = i === j ? 0 : Infinity
      next[i][j] = null
    })
  })

  edges.forEach(e => {
    const u = e.data('source')
    const v = e.data('target')
    const w = Number(e.data('weight') || 1)
    dist[u][v] = w
    next[u][v] = v
  })

  let step = 0
  for (let k = 0; k < n; k++) {
    const kId = nodeIds[k]
    for (let i = 0; i < n; i++) {
      const iId = nodeIds[i]
      for (let j = 0; j < n; j++) {
        const jId = nodeIds[j]
        if (dist[iId][kId] + dist[kId][jId] < dist[iId][jId]) {
          dist[iId][jId] = dist[iId][kId] + dist[kId][jId]
          next[iId][jId] = next[iId][kId]
          if (onStep) {
            const distSnapshot = {}
            Object.keys(dist).forEach(a => {
              distSnapshot[a] = { ...dist[a] }
            })
            onStep(step++, kId, iId, jId, distSnapshot)
          }
        }
      }
    }
  }

  return { dist, next }
}