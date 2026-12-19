/**
 * 算法可视化模块：longestcommonprefix14
 *
 * @module algorithms/leetcode/longestcommonprefix14.js
 * @category LeetCode
 * @description 生成「longestcommonprefix14」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * longestCommonPrefix 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} strs - 字符串列表
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function longestCommonPrefix(d, strs, frameRenderer) {
  if (!strs || strs.length === 0) { d.add({ cloned: clone({ strs: [], prefix: '', idx: 0, charIdx: 0 }) }, frameRenderer); return }
  const first = strs[0]
  let prefix = ''
  for (let i = 0; i < first.length; i++) {
    const ch = first[i]
    d.add({ cloned: clone({ strs: [...strs], prefix, idx: 0, charIdx: i, ch, comparing: false }) }, frameRenderer)
    for (let j = 1; j < strs.length; j++) {
      if (i == strs[j].length || ch != strs[j][i]) {
        return
      }
      d.add({ cloned: clone({ strs: [...strs], prefix, idx: j, charIdx: i, ch, comparing: true }) }, frameRenderer)
    }
    prefix += ch
  }
}
