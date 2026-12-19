/**
 * 算法可视化模块：unionfind
 *
 * @module algorithms/graph/unionfind.js
 * @category 图算法
 * @description 生成「unionfind」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

export class UnionFind {
  constructor(n) {
    this.n = n
    this.parent = Array.from({ length: n }, (_, i) => i)
    this.rank = new Array(n).fill(0)
    this.size = new Array(n).fill(1)
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x])
    }
    return this.parent[x]
  }

  union(x, y) {
    const rx = this.find(x), ry = this.find(y)
    if (rx === ry) return false
    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry
      this.size[ry] += this.size[rx]
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx
      this.size[rx] += this.size[ry]
    } else {
      this.parent[ry] = rx
      this.size[rx] += this.size[ry]
      this.rank[rx]++
    }
    return true
  }

  connected(x, y) {
    return this.find(x) === this.find(y)
  }

  clone() {
    const c = new UnionFind(this.n)
    c.parent = [...this.parent]
    c.rank = [...this.rank]
    c.size = [...this.size]
    return c
  }
}

/**
 * unionFindInit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} n - 规模参数 n
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function unionFindInit(d, n, frameRenderer) {
  const uf = new UnionFind(n)
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n }, op: 'init', x: -1, y: -1, msg: `初始化 ${n} 个独立集合` }) }, frameRenderer)
  return uf
}

/**
 * unionFindUnion 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} uf - 输入参数
 * @param {*} x - 输入参数
 * @param {*} y - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function unionFindUnion(d, uf, x, y, frameRenderer) {
  const before = uf.connected(x, y)
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n: uf.n }, op: 'union-start', x, y, msg: `union(${x}, ${y}): root(${x})=${uf.find(x)}, root(${y})=${uf.find(y)}` }) }, frameRenderer)
  if (!before) {
    uf.union(x, y)
  }
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n: uf.n }, op: 'union-end', x, y, msg: before ? `union(${x}, ${y}): 已同集合` : `union(${x}, ${y}): 合并完成 root=${uf.find(x)}` }) }, frameRenderer)
  return !before
}

/**
 * unionFindFind 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} uf - 输入参数
 * @param {*} x - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function unionFindFind(d, uf, x, frameRenderer) {
  const path = []
  let cur = x
  while (uf.parent[cur] !== cur) {
    path.push(cur)
    cur = uf.parent[cur]
  }
  path.push(cur)
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n: uf.n }, op: 'find', x, y: -1, path, msg: `find(${x}): 路径 ${path.join('→')} 根=${cur}` }) }, frameRenderer)
  const root = uf.find(x)
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n: uf.n }, op: 'find-compressed', x, y: -1, path, msg: `路径压缩后 root(${x})=${root}` }) }, frameRenderer)
  return root
}

/**
 * unionFindConnected 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} uf - 输入参数
 * @param {*} x - 输入参数
 * @param {*} y - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function unionFindConnected(d, uf, x, y, frameRenderer) {
  const rx = uf.find(x), ry = uf.find(y)
  const result = rx === ry
  d.add({ cloned: clone({ uf: { parent: [...uf.parent], rank: [...uf.rank], size: [...uf.size], n: uf.n }, op: 'connected', x, y, msg: `connected(${x}, ${y}): root(${x})=${rx}, root(${y})=${ry} → ${result ? '是' : '否'}` }) }, frameRenderer)
  return result
}
