/**
 * 算法可视化模块：activityselection
 *
 * @module algorithms/greedy/activityselection.js
 * @category 贪心
 * @description 生成「activityselection」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * activityselection 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function activityselection(d, data, frameRenderer) {
  const { starts, ends } = data
  const n = starts.length
  const activities = []
  for (let i = 0; i < n; i++) {
    activities.push({ index: i, start: starts[i], end: ends[i] })
  }
  activities.sort((a, b) => a.end - b.end)

  const selected = []
  d.add({ cloned: clone({ activities, selected, current: -1, lastEnd: -Infinity, msg: '按结束时间排序后' }) }, frameRenderer)

  let lastEnd = -Infinity
  for (let i = 0; i < activities.length; i++) {
    const act = activities[i]
    d.add({ cloned: clone({ activities, selected, current: i, lastEnd, msg: `考察活动${act.index}(start=${act.start},end=${act.end}), lastEnd=${lastEnd}` }) }, frameRenderer)
    if (act.start >= lastEnd) {
      selected.push(act)
      lastEnd = act.end
      d.add({ cloned: clone({ activities, selected, current: i, lastEnd, msg: `选中活动${act.index}, 更新 lastEnd=${lastEnd}` }) }, frameRenderer)
    } else {
      d.add({ cloned: clone({ activities, selected, current: i, lastEnd, msg: `活动${act.index}冲突，跳过` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ activities, selected, current: -1, lastEnd, done: true, msg: `共选中 ${selected.length} 个活动` }) }, frameRenderer)
  return selected.length
}
