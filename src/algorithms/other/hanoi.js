/**
 * 算法可视化模块：hanoi
 *
 * @module algorithms/other/hanoi.js
 * @category 其他
 * @description 生成「hanoi」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * hanoi 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} n - 规模参数 n
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function hanoi(d, n, frameRenderer) {
  const towers = [[], [], []]
  for (let i = n; i >= 1; i--) towers[0].push(i)

  d.add({ cloned: clone({ towers, n, from: -1, to: -1, disk: -1, msg: `初始：${n} 个圆盘在 A 柱`, done: false, moveCount: 0 }) }, frameRenderer)

  let moveCount = 0
  function move(k, from, to, via) {
    if (k === 0) return
    move(k - 1, from, via, to)
    const disk = towers[from].pop()
    towers[to].push(disk)
    moveCount++
    d.add({ cloned: clone({ towers, n, from, to, disk, msg: `第 ${moveCount} 步：移动圆盘 ${disk} ${name(from)}→${name(to)}`, done: false, moveCount }) }, frameRenderer)
    move(k - 1, via, to, from)
  }
  move(n, 0, 2, 1)

  d.add({ cloned: clone({ towers, n, from: -1, to: -1, disk: -1, msg: `完成！共 ${moveCount} 步 (2^${n}-1)`, done: true, moveCount }) }, frameRenderer)
  return moveCount
}

function name(i) {
  return ['A', 'B', 'C'][i]
}
