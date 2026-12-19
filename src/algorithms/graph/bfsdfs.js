/**
 * 算法可视化模块：bfsdfs
 *
 * @module algorithms/graph/bfsdfs.js
 * @category 图算法
 * @description 生成「bfsdfs」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * runBFS 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} startNodeId - 输入参数
 * @param {*} callback - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runBFS(cy, startNodeId, callback) {
  const visited = new Set()
  const queue = [startNodeId]
  visited.add(startNodeId)
  const order = []

  const startNode = cy.getElementById(startNodeId)
  if (startNode.length) startNode.style('background-color', '#f08d49')

  let step = 0
  while (queue.length > 0) {
    const current = queue.shift()
    order.push(current)

    const node = cy.getElementById(current)
    if (node.length) {
      node.style('background-color', '#00FF99')
      if (callback) callback({ type: 'visit', nodeId: current, step: step++ })
    }

    const neighbors = node.connectedEdges().map(e => {
      const src = e.source().id()
      const tgt = e.target().id()
      return src === current ? tgt : src
    })

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
        const nNode = cy.getElementById(neighbor)
        if (nNode.length) {
          nNode.style('background-color', '#f08d49')
          if (callback) callback({ type: 'discover', nodeId: neighbor, step: step++ })
        }
      }
    }
  }

  return { order, visited }
}

/**
 * runDFS 帧生成器
 * @param {*} cy - Cytoscape 实例
 * @param {*} startNodeId - 输入参数
 * @param {*} callback - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function runDFS(cy, startNodeId, callback) {
  const visited = new Set()
  const order = []

  let step = 0
  function dfs(current) {
    visited.add(current)
    order.push(current)

    const node = cy.getElementById(current)
    if (node.length) {
      node.style('background-color', '#00FF99')
      if (callback) callback({ type: 'visit', nodeId: current, step: step++ })
    }

    const neighbors = node.connectedEdges().map(e => {
      const src = e.source().id()
      const tgt = e.target().id()
      return src === current ? tgt : src
    })

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        const nNode = cy.getElementById(neighbor)
        if (nNode.length) {
          nNode.style('background-color', '#f08d49')
          if (callback) callback({ type: 'discover', nodeId: neighbor, step: step++ })
        }
        dfs(neighbor)
      }
    }
  }

  dfs(startNodeId)
  return { order, visited }
}