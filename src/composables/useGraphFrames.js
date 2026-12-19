/**
 * 图算法帧序列管理 —— 为图类算法生成统一的关键帧序列
 * @module composables/useGraphFrames.js
 */

import { ref } from 'vue'

/**
 * 图算法帧序列管理器 composable
 * 从 useAlgorithmOps 中提取，负责图算法的帧捕获、应用与播放控制
 * 图算法使用帧序列模式（与 p5.js 算法一致），支持播放/暂停/上一步/下一步
 * @param {Object} ctx - 共享上下文
 * @param {Ref|Function} ctx.graphCy - cytoscape 实例的 ref 或 getter 函数
 * @param {Ref} ctx.currentLine - 当前行号 ref，用于同步代码行号
 * @param {Ref} ctx.currentStepDesc - 当前步骤描述 ref，用于同步步骤描述
 * @param {Function} ctx.getAnimSpeed - 返回当前动画速度（毫秒）
 * @returns {Object} 图帧管理相关的 ref 与函数
 */
export function useGraphFrames(ctx) {
  const { currentLine, currentStepDesc, getAnimSpeed } = ctx

  // 兼容 ref 与 getter 两种形式获取 cytoscape 实例
  function getCy() {
    const cy = typeof ctx.graphCy === 'function' ? ctx.graphCy() : ctx.graphCy?.value
    return cy || null
  }

  // 图算法状态信息浮层：显示 dist/prev/visited/queue 等状态变量
  const graphStateInfo = ref(null)
  // 帧数组：每帧 { snapshot, info, line, desc }
  const graphFrames = ref([])
  // 当前帧索引
  const graphFrameIdx = ref(0)
  // 播放状态
  const graphPlaying = ref(false)
  let graphPlayTimer = null

  /** 捕获当前 cytoscape 图状态快照（所有节点和边的样式） */
  function captureGraphSnapshot() {
    const graphCy = getCy()
    if (!graphCy) return null
    const nodes = graphCy.nodes().map(n => ({
      id: n.id(),
      bg: n.style('background-color'),
    }))
    const edges = graphCy.edges().map(e => ({
      id: e.id(),
      line: e.style('line-color'),
    }))
    return { nodes, edges }
  }

  /** 还原图状态快照到 cytoscape */
  function applyGraphSnapshot(snapshot) {
    const graphCy = getCy()
    if (!graphCy || !snapshot) return
    snapshot.nodes.forEach(({ id, bg }) => {
      const n = graphCy.getElementById(id)
      if (n.length) n.style('background-color', bg)
    })
    snapshot.edges.forEach(({ id, line }) => {
      const e = graphCy.getElementById(id)
      if (e.length) e.style('line-color', line)
    })
  }

  /** 添加一帧到图帧序列 */
  function addGraphFrame(info, line, desc) {
    graphFrames.value.push({
      snapshot: captureGraphSnapshot(),
      info, line, desc,
    })
  }

  /** 应用指定帧 */
  function applyGraphFrame(idx) {
    const frame = graphFrames.value[idx]
    if (!frame) return
    applyGraphSnapshot(frame.snapshot)
    graphStateInfo.value = frame.info
    if (currentLine) currentLine.value = frame.line || 0
    if (currentStepDesc) currentStepDesc.value = frame.desc || ''
    graphFrameIdx.value = idx
  }

  /** 图帧播放 */
  function graphPlay() {
    if (graphPlaying.value) return
    if (graphFrameIdx.value >= graphFrames.value.length - 1) {
      applyGraphFrame(0)
    }
    graphPlaying.value = true
    graphStepPlay()
  }
  function graphStepPlay() {
    if (!graphPlaying.value) return
    if (graphFrameIdx.value >= graphFrames.value.length - 1) {
      graphPlaying.value = false
      return
    }
    applyGraphFrame(graphFrameIdx.value + 1)
    const speed = getAnimSpeed()
    graphPlayTimer = setTimeout(graphStepPlay, Math.max(200, speed))
  }
  function graphPause() {
    graphPlaying.value = false
    if (graphPlayTimer) { clearTimeout(graphPlayTimer); graphPlayTimer = null }
  }
  function graphStop() {
    graphPause()
    if (graphFrames.value.length > 0) applyGraphFrame(0)
  }
  function graphPrev() {
    graphPause()
    if (graphFrameIdx.value > 0) applyGraphFrame(graphFrameIdx.value - 1)
  }
  function graphNext() {
    graphPause()
    if (graphFrameIdx.value < graphFrames.value.length - 1) applyGraphFrame(graphFrameIdx.value + 1)
  }
  function graphGoTo(idx) {
    graphPause()
    if (idx >= 0 && idx < graphFrames.value.length) applyGraphFrame(idx)
  }
  /** 重置图帧序列 */
  function graphResetFrames() {
    graphPause()
    graphFrames.value = []
    graphFrameIdx.value = 0
    graphStateInfo.value = null
  }

  return {
    graphStateInfo,
    graphFrames,
    graphFrameIdx,
    graphPlaying,
    captureGraphSnapshot,
    applyGraphSnapshot,
    addGraphFrame,
    applyGraphFrame,
    graphPlay,
    graphStepPlay,
    graphPause,
    graphStop,
    graphPrev,
    graphNext,
    graphGoTo,
    graphResetFrames,
  }
}
