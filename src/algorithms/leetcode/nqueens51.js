/**
 * 算法可视化模块：nqueens51
 *
 * @module algorithms/leetcode/nqueens51.js
 * @category LeetCode
 * @description 生成「nqueens51」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * solveNQueens 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} n - 规模参数 n
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function solveNQueens(d, n, frameRenderer) {
  const board = Array.from({ length: n }, () => Array.from({ length: n }, () => '.'))
  const cols = new Set()
  const diag1 = new Set() // 主对角线 (r - c)
  const diag2 = new Set() // 副对角线 (r + c)
  const result = []

  function backtrack(row) {
    if (row === n) {
      result.push(board.map(r => r.join('')))
      d.add({
        data: {
          board: board.map(r => [...r]),
          result: [...result],
          n
        },
        lineNumber: 1
      }, frameRenderer)
      return
    }

    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue

      board[row][col] = 'Q'
      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)

      d.add({
        data: {
          board: board.map(r => [...r]),
          result: [...result],
          n,
          currentRow: row,
          currentCol: col
        },
        lineNumber: 2
      }, frameRenderer)

      backtrack(row + 1)

      board[row][col] = '.'
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)

      d.add({
        data: {
          board: board.map(r => [...r]),
          result: [...result],
          n,
          currentRow: row,
          currentCol: col,
          backtrack: true
        },
        lineNumber: 3
      }, frameRenderer)
    }
  }

  backtrack(0)
}