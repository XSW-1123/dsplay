/**
 * 算法可视化模块：cacheline
 *
 * @module algorithms/other/cacheline.js
 * @category 其他
 * @description 生成「cacheline」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class Cache {
  array = []

  // 直接映射缓存：8 个缓存行，每行 16 字节（4 个 int × 4 字节）
  // 行号 i 映射到缓存行 i % 8
  // 缓存行格式：rowIndex_exists_val0_val1_..._val13（共 16 段，下划线分隔）
  add(i) {
    const exists = this.array.map((c) => Number(c.split('_')[0])).includes(i)
    const line = [i, exists]
    for (let j = 0; j < 14; j++) {
      line.push(`[${i},${j}]`)
    }
    this.array[i % 8] = line.join('_')
    return this
  }
}

export { Cache }

// 缓存行渲染器：绘制 8 行 × 16 列的缓存矩阵
// onLineChange: (lineNumber) => void
/**
 * createCacheLineRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} onLineChange - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createCacheLineRenderer(P5, onLineChange) {
  return ({ cache, highlights, lineNumber }) => {
    if (onLineChange) onLineChange(lineNumber)
    const p = P5
    const unitW = 36, unitH = 20
    const cacheW = 16 * unitW, cacheH = unitH * 8
    const LEFT = (p.width - cacheW) / 2, TOP = (p.height - cacheH) / 2
    p.stroke(0)
    for (let i = 0; i < 8; i++) {
      p.fill('rgb(251,255,226)')
      p.rect(LEFT, TOP + unitH * i, cacheW, unitH)
    }
    if (highlights && cache) {
      const [hi, hj] = highlights
      for (let i = 0; i < cache.length; i++) {
        const ts = cache[i].split('_')
        for (let j = 0; j < 16; j++) {
          p.stroke(0)
          p.fill('#ccc')
          if (hi % 8 === i) {
            if (j === hj + 2) p.fill('#f08d49')
            else if (ts[1] === 'false') p.fill('#67cdcc')
          }
          p.rect(LEFT + unitW * j, TOP + unitH * i, unitW, unitH)
          p.noStroke()
          p.fill(0)
          p.text(ts[j], LEFT + unitW * j + unitW / 2, TOP + unitH * i + unitH / 2 + 3)
          p.stroke(0)
        }
      }
    }
  }
}

// 列优先遍历（反例）：缓存未命中率高
// 等效代码：
// for (int j = 0; j < 14; j++) {
//   for (int i = 0; i < count; i++) {
//       a[i][j];
//   }
// }
/**
 * cacheLineBad 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} count - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function cacheLineBad(drawInstance, count, frameRenderer) {
  const cache = new Cache()
  drawInstance.add({}, frameRenderer)
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < count; i++) {
      drawInstance.add(
        { cache: cache.add(i).array, lineNumber: 4, highlights: [i, j] },
        frameRenderer
      )
    }
  }
}

// 行优先遍历（正例）：缓存命中率高
// 等效代码：
// for (int i = 0; i < count; i++) {
//   for (int j = 0; j < 14; j++) {
//       a[i][j];
//   }
// }
/**
 * cacheLineGood 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} count - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function cacheLineGood(drawInstance, count, frameRenderer) {
  const cache = new Cache()
  drawInstance.add({}, frameRenderer)
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 14; j++) {
      drawInstance.add(
        { cache: cache.add(i).array, lineNumber: 4, highlights: [i, j] },
        frameRenderer
      )
    }
  }
}