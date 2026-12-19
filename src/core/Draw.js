/**
 * 帧动画引擎 —— 预计算所有帧 + 按帧播放
 *
 * 设计要点：算法执行阶段把每一步状态封装为一个「渲染闭包」存入 `frames` 数组
 * （即「预计算帧序列」）；播放阶段按 `idx` 顺序触发对应闭包，由渲染器把该帧
 * 画到 p5/Canvas 上。这样算法逻辑与动画渲染彻底解耦：算法只负责 `add()` 帧，
 * 引擎负责调度与回放。
 *
 * @module core/Draw.js
 */

/**
 * 动画任务调度器：依据「剩余帧数」动态调整播放速度。
 * 帧数越多播放越快（避免长动画拖沓），帧数越少越慢（便于观察细节）。
 */
export class AnimationScheduler {
  /**
   * @param {number} [baseSpeed=300] 基础速度（毫秒/帧），由外部速度参数注入
   */
  constructor(baseSpeed = 300) {
    this.baseSpeed = baseSpeed
  }

  /**
   * 根据剩余帧数返回本帧应使用的速度（4 档变速）。
   * @param {number} remainingFrames 剩余未播放的帧数
   * @returns {number} 单帧延时（毫秒）
   */
  getSpeed(remainingFrames) {
    if (remainingFrames >= 50) return Math.max(50, this.baseSpeed / 6)
    if (remainingFrames >= 20) return Math.max(100, this.baseSpeed / 3)
    if (remainingFrames >= 10) return Math.max(200, this.baseSpeed / 1.5)
    if (remainingFrames >= 4) return this.baseSpeed
    return this.baseSpeed
  }
}

/**
 * 指针集合：在数组/链表渲染时，于数据上方（纵向）或左侧（横向）绘制指向特定索引的指针标记。
 * 支持「同一索引多个指针」的纵向/横向堆叠。
 */
export class Pointers {
  static WIDTH = 30        // 指针圆直径
  static BASE_HEIGHT = 150 // 指针基础高度（距数据底部的偏移）

  /**
   * @param {Array<{index:number, text:string}>} pointers 指针描述数组
   */
  constructor(pointers) {
    this.pointers = pointers
  }

  /**
   * 纵向指针：在数据上方绘制指针圆 + 连接线（对齐资料 util.js Pointers.draw）。
   * 仅渲染与 `currentIndex` 匹配的指针；同索引多指针按堆叠高度递增（越靠后越高）。
   * @param {object} p5 p5 实例
   * @param {number} currentIndex 当前渲染的数组索引
   * @param {number} x 当前列的水平坐标
   * @param {number} lineStartHeight 连接线起始高度
   * @param {number} height 画布总高度
   */
  draw(p5, currentIndex, x, lineStartHeight, height) {
    const results = []
    for (let i = 0; i < this.pointers.length; i++) {
      results[i] = 0
      for (let j = i + 1; j < this.pointers.length; j++) {
        if (this.pointers[i].index === this.pointers[j].index) {
          results[i]++
        }
      }
    }
    for (let i = 0; i < this.pointers.length; i++) {
      this.pointers[i].height = Pointers.BASE_HEIGHT + results[i] * Pointers.WIDTH
    }
    for (const p of this.pointers) {
      if (currentIndex === p.index) {
        p5.stroke(0)
        p5.fill(255)
        p5.line(x, height - lineStartHeight, x, height - p.height)
      }
    }
    for (const p of this.pointers) {
      if (currentIndex === p.index) {
        p5.stroke('black')
        p5.fill(255)
        p5.circle(x, height - p.height, Pointers.WIDTH)
        p5.fill(0)
        p5.noStroke()
        p5.text(p.text, x, height - p.height + 4)
      }
    }
  }

  /**
   * 横向指针：在数据左侧绘制指针圆 + 水平连接线（堆专用，对齐资料 util.js Pointers.draw2）。
   * @param {object} p5 p5 实例
   * @param {number} currentIndex 当前渲染的索引
   * @param {number} y 当前行的垂直坐标
   * @param {number} lineStartWidth 连接线起始水平位置
   */
  draw2(p5, currentIndex, y, lineStartWidth) {
    const results = []
    for (let i = 0; i < this.pointers.length; i++) {
      results[i] = 0
      for (let j = i + 1; j < this.pointers.length; j++) {
        if (this.pointers[i].index === this.pointers[j].index) {
          results[i]++
        }
      }
    }
    for (let i = 0; i < this.pointers.length; i++) {
      this.pointers[i].width = results[i] * Pointers.WIDTH
    }
    for (const p of this.pointers) {
      if (currentIndex === p.index) {
        p5.stroke(0)
        p5.fill(255)
        p5.line(lineStartWidth, y + Pointers.WIDTH / 2, lineStartWidth + Pointers.BASE_HEIGHT, y + Pointers.WIDTH / 2)
      }
    }
    for (const p of this.pointers) {
      if (currentIndex === p.index) {
        p5.stroke('black')
        p5.fill(255)
        p5.circle(lineStartWidth + Pointers.BASE_HEIGHT + p.width, y + Pointers.WIDTH / 2, Pointers.WIDTH)
        p5.fill(0)
        p5.noStroke()
        p5.text(p.text, lineStartWidth + Pointers.BASE_HEIGHT + p.width, y + Pointers.WIDTH / 2 + 4)
      }
    }
  }
}

/**
 * 帧动画播放器：管理帧列表、当前帧索引与播放控制。
 * 算法执行时调用 `add()` 追加帧，UI 通过 `play/pause/next/prev/goTo` 控制回放。
 */
export class Draw {
  /**
   * @param {number} speed 单帧基础速度（毫秒），注入 AnimationScheduler
   */
  constructor(speed) {
    this.speed = speed
    this.frames = []        // 帧渲染闭包数组
    this.keyframes = []     // 关键帧标记（用于快进时跳过非关键帧）
    this.idx = 0            // 当前帧索引
    this.lastIdx = -1       // 上次渲染的帧索引（避免重复渲染）
    this.onFrameChange = null
    this.isPlaying = false
    this._playTimer = null
    this.scheduler = new AnimationScheduler(speed)
  }

  /**
   * 追加一帧：深拷贝所有状态字段，包装成渲染闭包存入 `frames`，并同步压入关键帧标记。
   * @param {Object} options 帧状态字段（array/data/pointers/highlights/lineNumber/
   *   unsorted/sorted/cache/node/code/cloned/curr/left/right/pop/
   *   ancestorFromLeft/ancestorFromRight/gap/sorts/highlightVisited/keyframe 等）
   * @param {Function} frame 渲染函数，接收上述状态字段并绘制当前帧
   */
  add(options, frame) {
    const array = options.array ? [...options.array] : []
    const data = options.data ? (typeof options.data.clone === 'function' ? options.data.clone() : { ...options.data }) : {}
    const pointers = new Pointers(options.pointers ? [...options.pointers] : [])
    const highlights = options.highlights ? [...options.highlights] : []
    const lineNumber = options.lineNumber ?? 1000
    const unsorted = options.unsorted
    const sorted = options.sorted
    const cache = options.cache ? [...options.cache] : []
    const node = options.node !== undefined && options.node !== null
      ? (Array.isArray(options.node) ? [...options.node] : options.node)
      : []
    const code = options.code ?? ''
    const keyframe = options.keyframe ?? false
    const cloned = options.cloned ?? {}
    const cloned2 = options.cloned2 ?? null
    const merged = options.merged ?? null
    const msg = options.msg ?? ''
    const rows = options.rows ? options.rows.map(r => ({ ...r })) : []
    const curr = options.curr ?? ''
    const left = options.left ?? ''
    const right = options.right ?? ''
    const pop = options.pop ?? ''
    const ancestorFromLeft = options.ancestorFromLeft ?? ''
    const ancestorFromRight = options.ancestorFromRight ?? ''
    const gap = options.gap ?? 1
    const sorts = options.sorts ?? []
    const highlightVisited = options.highlightVisited ?? -1
    const knownKeys = new Set(['array','data','pointers','highlights','lineNumber','unsorted','sorted','cache','node','code','keyframe','cloned','cloned2','merged','msg','rows','curr','left','right','pop','ancestorFromLeft','ancestorFromRight','gap','sorts','highlightVisited'])
    const extra = {}
    for (const k of Object.keys(options)) {
      if (!knownKeys.has(k)) {
        const v = options[k]
        extra[k] = (v && typeof v === 'object' && typeof v.clone === 'function') ? v.clone() : v
      }
    }

    this.frames.push(() =>
      frame({
        array, data, pointers, highlights, lineNumber, unsorted,
        sorted, cache, node, code, cloned, cloned2, merged, msg, rows,
        curr, left, right, pop,
        ancestorFromLeft, ancestorFromRight, gap, sorts, highlightVisited,
        ...extra
      })
    )
    this.keyframes.push(keyframe)
  }

  /**
   * 渲染当前帧：仅在 `idx` 变化或 `force()` 返回 true 时重绘，避免无谓重画。
   * @param {Function} [beforeDraw] 绘制前回调（通常用于清空画布）
   * @param {Function} [force] 强制重绘判定函数
   */
  draw(beforeDraw, force) {
    if (this.frames.length === 0) {
      beforeDraw && beforeDraw()
      return
    }
    if ((force && force()) || this.idx !== this.lastIdx) {
      beforeDraw && beforeDraw()
      this.frames[this.idx]()
      this.lastIdx = this.idx
      if (this.onFrameChange) {
        this.onFrameChange(this.idx, this.frames.length, this.keyframes)
      }
    }
  }

  /**
   * 从当前/起始位置开始连续播放，到末尾自动停止；已到末尾则先回到开头。
   * @returns {void}
   */
  play() {
    if (this.isPlaying) return
    if (this.idx >= this.frames.length - 1) {
      this.idx = 0
      this.lastIdx = -1
    }
    this.isPlaying = true
    this._stepPlay()
  }

  /**
   * 单步播放：推进一帧，并按调度器依据剩余帧数动态计算的延时安排下一帧。
   * @private
   */
  _stepPlay() {
    if (!this.isPlaying) return
    if (this.idx >= this.frames.length - 1) {
      this.isPlaying = false
      return
    }
    this.idx++
    const remaining = this.frames.length - this.idx
    const dynamicSpeed = this.scheduler.getSpeed(remaining)
    this._playTimer = setTimeout(() => this._stepPlay(), dynamicSpeed)
  }

  /** 暂停播放（保留当前帧位置）。@returns {void} */
  pause() {
    this.isPlaying = false
    if (this._playTimer) {
      clearTimeout(this._playTimer)
      this._playTimer = null
    }
  }

  /** 停止播放并回到起始帧。@returns {void} */
  stop() {
    this.pause()
    this.idx = 0
    this.lastIdx = -1
  }

  /**
   * 跳转到指定帧（带边界保护，钳制在 [0, total-1]）。
   * @param {number} index 目标帧索引
   */
  goTo(index) {
    this.idx = Math.max(0, Math.min(index, this.frames.length - 1))
  }

  /** 上一帧（不到边界不移动）。@returns {void} */
  prev() {
    if (this.idx > 0) this.idx--
  }

  /** 下一帧（不到边界不移动）。@returns {void} */
  next() {
    if (this.idx < this.frames.length - 1) this.idx++
  }

  /** @returns {number} 总帧数 */
  get totalFrames() {
    return this.frames.length
  }

  /** @returns {number} 当前帧索引 */
  get currentFrame() {
    return this.idx
  }

  /** 重置到起始帧（不改变播放状态）。@returns {void} */
  reset() {
    this.pause()
    this.idx = 0
    this.lastIdx = -1
  }
}
