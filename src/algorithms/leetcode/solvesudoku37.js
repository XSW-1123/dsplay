/**
 * 算法可视化模块：solvesudoku37
 *
 * @module algorithms/leetcode/solvesudoku37.js
 * @category LeetCode
 * @description 生成「solvesudoku37」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * solveSudoku 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function solveSudoku(d, data, frameRenderer) {
  const board = Array.isArray(data) ? data.map(r => [...r]) : [
    [5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],
    [8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],
    [0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]
  ]
  function isValid(r, c, num) {
    for (let i = 0; i < 9; i++) { if (board[r][i] === num || board[i][c] === num) return false }
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (board[br + i][bc + j] === num) return false
    return true
  }
  function solve() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          for (let num = 1; num <= 9; num++) {
            const valid = isValid(r, c, num)
            board[r][c] = num
            d.add({ cloned: clone({ board: board.map(r => [...r]), row: r, col: c, num, msg: valid ? '填入 ' + num : num + ' 冲突' }) }, frameRenderer)
            if (!valid) {
              board[r][c] = 0
              continue
            }
            if (solve()) return true
            board[r][c] = 0
            d.add({ cloned: clone({ board: board.map(r => [...r]), row: r, col: c, num: 0, msg: '回溯' }) }, frameRenderer)
          }
          return false
        }
      }
    }
    d.add({ cloned: clone({ board: board.map(r => [...r]), row: -1, col: -1, num: 0, msg: '完成', done: true }) }, frameRenderer)
    return true
  }
  d.add({ cloned: clone({ board: board.map(r => [...r]), row: -1, col: -1, num: 0, msg: '开始' }) }, frameRenderer)
  solve()
}
