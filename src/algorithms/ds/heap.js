/**
 * 算法可视化模块：heap
 *
 * @module algorithms/ds/heap.js
 * @category 数据结构
 * @description 生成「heap」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class Heap {
  constructor(compare) {
    this.array = []
    this._compare = compare
  }

  peek() { return this.array.length > 0 ? this.array[0] : null }
  size() { return this.array.length }

  _swap(i, j) {
    const t = this.array[i]
    this.array[i] = this.array[j]
    this.array[j] = t
  }

  // 下沉操作 - 严格按资料实现，每一步都添加帧
  down(d, parent, size, sorted, frameRenderer) {
    const left = 2 * parent + 1
    const right = left + 1
    let target = parent
    d.add({
      array: [...this.array],
      highlights: [parent],
      pointers: [
        { index: left, text: 'L' },
        { index: right, text: 'R' },
        { index: parent, text: 'P' }
      ],
      sorted
    }, frameRenderer)
    if (left < size && this._compare(this.array[left], this.array[target])) target = left
    if (right < size && this._compare(this.array[right], this.array[target])) target = right
    if (target !== parent) {
      d.add({
        array: [...this.array],
        highlights: [parent, target],
        pointers: [
          { index: left, text: 'L' },
          { index: right, text: 'R' },
          { index: parent, text: 'P' }
        ],
        sorted
      }, frameRenderer)
      this._swap(target, parent)
      d.add({
        array: [...this.array],
        highlights: [parent, target],
        pointers: [
          { index: left, text: 'L' },
          { index: right, text: 'R' },
          { index: parent, text: 'P' }
        ],
        sorted
      }, frameRenderer)
      this.down(d, target, size, sorted, frameRenderer)
    }
  }

  // 建堆
  heapify(d, frameRenderer) {
    for (let i = (this.array.length >>> 1) - 1; i >= 0; i--) {
      this.down(d, i, this.array.length, this.array.length, frameRenderer)
    }
    d.add({ array: [...this.array], keyframe: true }, frameRenderer)
  }

  // 堆排序
  heapsort(d, frameRenderer) {
    let size = this.array.length
    while (size > 1) {
      this._swap(0, size - 1)
      size--
      this.down(d, 0, size, size, frameRenderer)
      d.add({ array: [...this.array], keyframe: true, sorted: size }, frameRenderer)
    }
    d.add({ array: [...this.array], sorted: 0 }, frameRenderer)
  }

  // 插入（上浮） - 严格按资料实现
  insert(d, inserted, frameRenderer) {
    let child = this.array.length
    let parent = -1
    while (child > 0) {
      parent = (child - 1) >> 1
      if (this._compare(inserted, this.array[parent])) {
        d.add({
          array: child === this.array.length ? [...this.array, ''] : [...this.array],
          highlights: [parent],
          pointers: [
            { index: child, text: 'C' },
            { index: parent, text: 'P' }
          ]
        }, frameRenderer)
        this.array[child] = this.array[parent]
        d.add({
          array: [...this.array],
          highlights: [parent, child],
          pointers: [
            { index: child, text: 'C' },
            { index: parent, text: 'P' }
          ]
        }, frameRenderer)
      } else {
        break
      }
      child = parent
    }
    if (parent >= 0) {
      d.add({
        array: [...this.array],
        highlights: [parent],
        pointers: [
          { index: child, text: 'C' },
          { index: parent, text: 'P' }
        ]
      }, frameRenderer)
    }
    this.array[child] = inserted
    d.add({
      array: [...this.array],
      highlights: [child],
      pointers: [{ index: child, text: 'C' }]
    }, frameRenderer)
    d.add({ array: [...this.array] }, frameRenderer)
  }

  // 删除指定位置
  removed(d, removed, frameRenderer) {
    d.add({
      array: [...this.array],
      highlights: [removed, this.array.length - 1]
    }, frameRenderer)
    this._swap(removed, this.array.length - 1)
    d.add({
      array: [...this.array],
      highlights: [removed, this.array.length - 1]
    }, frameRenderer)
    this.array.pop()
    d.add({ array: [...this.array] }, frameRenderer)
    this.down(d, removed, this.array.length, this.array.length, frameRenderer)
    d.add({ array: [...this.array] }, frameRenderer)
  }

  // 替换堆顶
  replaced(d, replaced, frameRenderer) {
    this.array[0] = replaced
    this.down(d, 0, this.array.length, this.array.length, frameRenderer)
    d.add({ array: [...this.array] }, frameRenderer)
  }

  // 兼容旧接口
  offer(d, value, frameRenderer) {
    this.insert(d, value, frameRenderer)
  }

  poll(d, frameRenderer) {
    if (this.array.length === 0) return null
    const result = this.array[0]
    this.removed(d, 0, frameRenderer)
    return result
  }
}

// 大顶堆：父节点 >= 子节点
export class MaxHeap extends Heap {
  constructor() { super((a, b) => a > b) }
}

// 小顶堆：父节点 <= 子节点
export class MinHeap extends Heap {
  constructor() { super((a, b) => a < b) }
}
