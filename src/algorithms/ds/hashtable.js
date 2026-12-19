/**
 * 算法可视化模块：hashtable
 *
 * @module algorithms/ds/hashtable.js
 * @category 数据结构
 * @description 生成「hashtable」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

export class Entry {
  constructor(key, value) {
    this.key = key
    this.value = value
    this.next = null
  }
}

export class HashTable {
  constructor(capacity = 8, loadFactor = 0.25) {
    this.capacity = capacity
    this.size = 0
    this.loadFactor = loadFactor
    this.table = new Array(capacity).fill(null)
    this.rehashEnabled = true
    this.updateEnabled = true
  }

  hashCode(key) {
    return key & (this.table.length - 1)
  }

  threshold() {
    return this.table.length * this.loadFactor
  }

  put(key, value, d, fr) {
    const i = this.hashCode(key)
    if (!this.table[i]) {
      this.table[i] = new Entry(key, value)
    } else {
      let p = this.table[i]
      while (true) {
        if (p.key === key) {
          // 更新已有 key 的 value（受 updateEnabled 标志控制，对齐资料 update checkbox）
          if (this.updateEnabled) p.value = value
          if (d && fr) d.add({ cloned: this.clone() }, fr)
          return
        }
        if (p.next == null) break
        p = p.next
      }
      p.next = new Entry(key, value)
    }
    this.size++
    if (d && fr) d.add({ cloned: this.clone() }, fr)
    // 负载因子超阈值时扩容重哈希（受 rehashEnabled 标志控制，对齐资料 resize checkbox）
    if (this.rehashEnabled && this.size > this.threshold()) {
      this.resize(d, fr)
    }
  }

  // resize 扩容：新 table 容量翻倍，旧 table 中每个桶按 (key & oldLength) 拆分
  // 动画：all 数组先加入新 table（dual-table 显示），逐桶迁移，最后移除旧 table
  resize(d, fr) {
    if (!d || !fr) {
      // 无动画时直接重哈希
      const newTable = new Array(this.table.length * 2).fill(null)
      for (let i = 0; i < this.table.length; i++) {
        let p = this.table[i]
        while (p) {
          const next = p.next
          const newIndex = p.key & (newTable.length - 1)
          p.next = newTable[newIndex]
          newTable[newIndex] = p
          p = next
        }
      }
      this.table = newTable
      return
    }
    // 有动画：对齐资料 resize，all 数组支持 dual-table 显示
    const oldLength = this.table.length
    const newTable = new Array(oldLength * 2).fill(null)
    // all 数组：[oldTable, newTable]，clone 返回 dual-table
    d.add({ cloned: this._cloneDual(newTable) }, fr)
    for (let i = 0; i < oldLength; i++) {
      const entry = this.table[i]
      if (entry) {
        let p = entry
        let ha, ta, hb, tb
        while (p) {
          if ((p.key & oldLength) == 0) {
            if (ta) ta.next = p; else ha = p
            ta = p
          } else {
            if (tb) tb.next = p; else hb = p
            tb = p
          }
          p = p.next
        }
        if (ta) {
          ta.next = null
          newTable[i] = ha
          d.add({ cloned: this._cloneDual(newTable) }, fr)
        }
        if (tb) {
          tb.next = null
          newTable[i + oldLength] = hb
          d.add({ cloned: this._cloneDual(newTable) }, fr)
        }
      }
    }
    this.table = newTable
    // 最终帧：只显示新 table
    d.add({ cloned: this.clone() }, fr)
  }

  // 用于 resize 期间的双表克隆：[oldTable, newTable]
  _cloneDual(newTable) {
    const oldClone = this.table.map(bucket => this._cloneBucket(bucket))
    const newClone = newTable.map(bucket => this._cloneBucket(bucket))
    return [oldClone, newClone]
  }

  _cloneBucket(bucket) {
    if (!bucket) return null
    const head = new Entry(bucket.key, bucket.value)
    let src = bucket.next
    let dst = head
    while (src) {
      dst.next = new Entry(src.key, src.value)
      dst = dst.next
      src = src.next
    }
    return head
  }

  get(key, d, fr) {
    const i = this.hashCode(key)
    let p = this.table[i]
    while (p) {
      if (p.key === key) {
        if (d && fr) d.add({ cloned: this.clone() }, fr)
        return p.value
      }
      p = p.next
    }
    if (d && fr) d.add({ cloned: this.clone() }, fr)
    return null
  }

  remove(key, d, fr) {
    const i = this.hashCode(key)
    let p = this.table[i]
    let prev = null
    while (p) {
      if (p.key === key) {
        if (prev) prev.next = p.next
        else this.table[i] = p.next
        this.size--
        if (d && fr) d.add({ cloned: this.clone() }, fr)
        return p.value
      }
      prev = p
      p = p.next
    }
    if (d && fr) d.add({ cloned: this.clone() }, fr)
    return null
  }

  clone() {
    const table = this.table.map(bucket => this._cloneBucket(bucket))
    return [table]
  }
}

// 哈希表渲染器 - 对齐资料 hashtable.html frame + drawTree 函数
// 垂直拉链法：每个桶是一列，索引在顶部，节点向下排列
// cloned 是 table 数组，支持多个 table（resize 时旧/新 table 同时显示，y 偏移 200）
/**
 * createHashTableRenderer 帧生成器
 * @param {*} drawInstance - 输入参数
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createHashTableRenderer(drawInstance, P5, RECT_WIDTH, RECT_HEIGHT) {
  return ({ cloned, highlights, lineNumber }) => {
    if (!cloned) return
    const p = P5
    if (lineNumber) { /* 外部处理行号 */ }
    const WIDTH = RECT_WIDTH || 60
    const HEIGHT = RECT_HEIGHT || 25
    const START_X = 40
    const START_Y = 30

    // 对齐资料 frame: for (let i = 0; i < cloned.length; i++) drawTree(table, 40, 30 + i * 200)
    for (let t = 0; t < cloned.length; t++) {
      const table = cloned[t]
      if (!table) continue
      const baseY = START_Y + t * 200

      for (let i = 0; i < table.length; i++) {
        const cx = START_X + i * WIDTH
        let cy = baseY

        // 索引矩形（顶部，对齐资料: fill('#aaa'), stroke('white')）
        p.fill('#aaa')
        p.stroke('white')
        p.rect(cx, cy - HEIGHT, WIDTH, HEIGHT)
        p.fill('white')
        p.noStroke()
        p.text(`${i}`, cx + WIDTH / 2, cy - HEIGHT / 2 + 4)

        // 链表节点（向下延伸，对齐资料: fill('black'), stroke('white')）
        let node = table[i]
        while (node) {
          p.fill('black')
          p.stroke('white')
          p.rect(cx, cy, WIDTH, HEIGHT)
          p.fill('white')
          p.noStroke()
          p.text(`${node.key} ${node.value}`, cx + WIDTH / 2, cy + HEIGHT / 2 + 4)
          node = node.next
          cy += HEIGHT
        }
      }
    }
  }
}
