/**
 * 算法操作组合式函数（核心业务逻辑） —— 按算法 key 分发并驱动各算法的初始化、单步操作与帧生成
 * @module composables/useAlgorithmOps.js
 */

import { ref } from 'vue'
import { clone } from '@/core/helpers.js'
import { createSortArrayRenderer } from '@/core/arrayRenderers.js'
import {
  drawStandardTree,
  drawAVLTree,
  drawRBTree,
  drawTwoThreeTree,
  drawBTree,
  drawHuffmanForest
} from '@/core/treeRenderers.js'
import { useGraphFrames } from '@/composables/useGraphFrames.js'

/**
 * 算法操作 composable
 * 提取 VisualizerPage 中所有算法 Op 函数，按分层架构组织
 * @param {Object} ctx - 共享上下文
 * @param {Ref} ctx.drawInstance - Draw 实例
 * @param {Ref} ctx.currentParams - 当前参数
 * @param {Ref} ctx.algorithmKey - 算法 key
 * @param {Ref} ctx.config - 算法配置
 * @param {Ref} ctx.currentFrame - 当前帧
 * @param {Ref} ctx.isPlaying - 播放状态
 * @param {Ref} ctx.currentLine - 当前行号
 * @param {Ref} ctx.localCode - 当前代码内容（用于动态切换代码面板）
 * @param {Function} ctx.prepareDraw - 重置 Draw 并绑定回调
 * @param {Function} ctx.playFromStart - 从头播放
 */
export function useAlgorithmOps(ctx) {
  const { drawInstance, currentParams, algorithmKey, config, currentLine, currentStepDesc, prepareDraw, playFromStart, localCode } = ctx

  // 二叉树遍历代码映射：不同操作对应不同代码（对齐资料 数据结构与算法.md）
  const TREE_TRAVERSAL_CODES = {
    preorder: `static void preOrder(TreeNode node) {
    if (node == null) {
        return;
    }
    System.out.print(node.val + "\\t"); // 值
    preOrder(node.left); // 左
    preOrder(node.right); // 右
}`,
    inorder: `static void inOrder(TreeNode node) {
    if (node == null) {
        return;
    }
    inOrder(node.left); // 左
    System.out.print(node.val + "\\t"); // 值
    inOrder(node.right); // 右
}`,
    postorder: `static void postOrder(TreeNode node) {
    if (node == null) {
        return;
    }
    postOrder(node.left); // 左
    postOrder(node.right); // 右
    System.out.print(node.val + "\\t"); // 值
}`,
    preorder_nonrec: `LinkedListStack<TreeNode> stack = new LinkedListStack<>();
TreeNode curr = root;
while (!stack.isEmpty() || curr != null) {
    if (curr != null) {
        stack.push(curr);
        System.out.println(curr);
        curr = curr.left;
    } else {
        TreeNode pop = stack.pop();
        curr = pop.right;
    }
}`,
    inorder_nonrec: `LinkedListStack<TreeNode> stack = new LinkedListStack<>();
TreeNode curr = root;
while (!stack.isEmpty() || curr != null) {
    if (curr != null) {
        stack.push(curr);
        curr = curr.left;
    } else {
        TreeNode pop = stack.pop();
        System.out.println(pop);
        curr = pop.right;
    }
}`,
    postorder_nonrec: `LinkedListStack<TreeNode> stack = new LinkedListStack<>();
TreeNode curr = root;
TreeNode pop = null;
while (!stack.isEmpty() || curr != null) {
    if (curr != null) {
        stack.push(curr);
        curr = curr.left;
    } else {
        TreeNode peek = stack.peek();
        if (peek.right == null || peek.right == pop) {
            pop = stack.pop();
            System.out.println(pop);
        } else {
            curr = peek.right;
        }
    }
}`,
  }

  // p5 / cytoscape 实例（非响应式）
  let P5 = null
  let graphCy = null

  // 算法实例（非响应式）
  let linkedList = null
  let lruCache = null
  let dynArray = null
  let heapInstance = null
  let bstInstance = null
  let avlInstance = null
  let rbInstance = null
  let dllInstance = null
  let floydHead = null
  let ttInstance = null
  let btreeInstance = null
  let htInstance = null
  let lfuInstance = null
  let minStackInstance = null
  let skipListInstance = null
  let twitterInstance = null
  let treeRoot = null
  let ufInstance = null

  // 算法输入参数（响应式，供模板绑定）
  const listInputVal = ref('')
  const listInsertIdx = ref(0)
  const listRemoveIdx = ref(0)
  const lruKey = ref('')
  const lruValue = ref('')
  const dynArrayVal = ref('')
  const dynArrayIdx = ref(0)
  const heapVal = ref('')
  const bstVal = ref('')
  const avlVal = ref('')
  const rbVal = ref('')
  const dllInputVal = ref('')
  const dllInsertIdx = ref(0)
  const dllRemoveIdx = ref(0)
  const ttVal = ref('')
  const btreeVal = ref('')
  const htKey = ref('')
  const htValue = ref('')
  const htData = ref('')
  const htConflictBegin = ref(1)
  const lfuKey = ref('')
  const lfuValue = ref('')
  const minStackVal = ref('')
  const skipListVal = ref('')
  const twUserId = ref('')
  const twTweetId = ref('')
  const twFollower = ref('')
  const twFollowee = ref('')
  const ufX = ref('')
  const ufY = ref('')

  // ========== 图算法帧序列管理器（提取到 useGraphFrames） ==========
  const {
    graphStateInfo,
    graphFrames,
    graphFrameIdx,
    graphPlaying,
    addGraphFrame,
    applyGraphFrame,
    graphPlay,
    graphPause,
    graphStop,
    graphPrev,
    graphNext,
    graphGoTo,
    graphResetFrames,
  } = useGraphFrames({
    graphCy: () => graphCy,
    currentLine,
    currentStepDesc,
    getAnimSpeed: () => currentParams.value?.animate_speed || 600,
  })

  function setP5(p) { P5 = p }

  /** 重置所有算法实例（路由切换时调用） */
  function resetAllInstances() {
    P5 = null; linkedList = null; lruCache = null; treeRoot = null; graphCy = null
    dynArray = null; heapInstance = null; bstInstance = null; avlInstance = null
    rbInstance = null; htInstance = null; btreeInstance = null; dllInstance = null; ttInstance = null
    floydHead = null
    lfuInstance = null; minStackInstance = null; skipListInstance = null; twitterInstance = null
    ufInstance = null
    graphStateInfo.value = null
  }

  // ========== 数组类算法（排序/查找/LeetCode 数组） ==========
  // 初始化数组类算法：创建排序渲染器并按 algorithmKey 动态导入算法模块运行
  function initArrayAlgorithm() {
    if (!config.value || !P5) return
    const params = currentParams.value
    const ak = algorithmKey.value
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30
    const RECT_HEIGHT = params.RECT_HEIGHT || 20
    // 查找类算法柱状图使用固定高度（对齐资料 search_binary*.html），排序类按值比例
    const fixedHeight = ak.startsWith('search_')
    const frameRenderer = createSortArrayRenderer(P5, (ln) => { currentLine.value = ln }, RECT_WIDTH, RECT_HEIGHT, fixedHeight, config.value.title)
    const data = [...params.data]
    importAlgoAndRun(ak, data, frameRenderer)
  }

  // 算法注册表：按 key 动态 import 对应算法模块，避免一次性加载全部算法
  async function importAlgoAndRun(algoKey, data, frameRenderer) {
    const algoRegistry = {
      sort_bubble: { path: () => import('@/algorithms/sort/bubble.js'), fn: 'bubbleSort' },
      sort_selection: { path: () => import('@/algorithms/sort/selection.js'), fn: 'selectionSort' },
      sort_insertion: { path: () => import('@/algorithms/sort/insertion.js'), fn: 'insertionSort' },
      sort_shell: { path: () => import('@/algorithms/sort/shell.js'), fn: 'shellSort' },
      sort_merge: { path: () => import('@/algorithms/sort/merge.js'), fn: 'mergeSort' },
      sort_quick: { path: () => import('@/algorithms/sort/quick.js'), fn: 'quickSort' },
      sort_heap: { path: () => import('@/algorithms/sort/heap.js'), fn: 'heapSort' },
      search_binary: { path: () => import('@/algorithms/search/binary.js'), fn: 'binarySearch' },
      search_binary_left: { path: () => import('@/algorithms/search/binary.js'), fn: 'binarySearchLeftmost' },
      search_binary_right: { path: () => import('@/algorithms/search/binary.js'), fn: 'binarySearchRightmost' },
      leetcode_28: { path: () => import('@/algorithms/leetcode/kmp28.js'), fn: 'kmpSearch' },
    }
    const entry = algoRegistry[algoKey]
    if (!entry) return
    const mod = await entry.path()
    const fn = mod[entry.fn]
    if (!fn) return
    if (algoKey.startsWith('search_')) {
      fn(drawInstance.value, [...data], currentParams.value.target || 5, frameRenderer)
    } else if (algoKey === 'leetcode_28') {
      const text = Array.isArray(currentParams.value.data) ? currentParams.value.data.join('') : 'abababca'
      const pattern = currentParams.value.pattern || 'ababc'
      fn(drawInstance.value, text, pattern, frameRenderer)
    } else {
      fn(drawInstance.value, [...data], frameRenderer)
    }
  }

  // ========== 哈希表 ==========
  // 初始化哈希表：创建指定容量的 HashTable 实例并渲染初始空桶
  async function initHashTableAlgorithm() {
    if (!P5) return
    const { HashTable, createHashTableRenderer } = await import('@/algorithms/ds/hashtable.js')
    const params = currentParams.value
    const capacity = params.capacity || 8
    const loadFactor = Number(params.loadFactor) || 0.25
    const WIDTH = Number(params.WIDTH) || 60
    const HEIGHT = Number(params.HEIGHT) || 25
    htInstance = new HashTable(capacity, loadFactor)
    htInstance.rehashEnabled = params.rehash !== false
    htInstance.updateEnabled = params.updated !== false
    prepareDraw()
    const fr = createHashTableRenderer(drawInstance.value, P5, WIDTH, HEIGHT)
    drawInstance.value.add({ cloned: htInstance.clone() }, fr)
  }

  // 哈希表操作分发：put/get/remove/putBatch/conflict/reset
  async function hashtableOp(op) {
    if (!htInstance || !P5) return
    const { HashTable, createHashTableRenderer } = await import('@/algorithms/ds/hashtable.js')
    const params = currentParams.value
    const WIDTH = Number(params.WIDTH) || 60
    const HEIGHT = Number(params.HEIGHT) || 25
    prepareDraw()
    const fr = createHashTableRenderer(drawInstance.value, P5, WIDTH, HEIGHT)
    const key = Number(htKey.value) || 0
    const value = Number(htValue.value) || 0
    if (op === 'reset') {
      const capacity = params.capacity || 8
      const loadFactor = Number(params.loadFactor) || 0.25
      htInstance = new HashTable(capacity, loadFactor)
      htInstance.rehashEnabled = params.rehash !== false
      htInstance.updateEnabled = params.updated !== false
      drawInstance.value.add({ cloned: htInstance.clone() }, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    if (op === 'putBatch') {
      // 批量插入：按资料 doPut2 实现，从 htData 输入框读取逗号分隔数据
      const surnames = ['张', '王', '李', '赵', '陈', '刘', '周', '吴', '孙', '朱', '何', '罗', '高', '林', '郑', '谢', '郭', '梁', '宋', '唐', '许', '韩', '冯', '邓', '曹', '彭', '曾', '萧', '田', '董', '潘', '袁']
      const vals = String(htData.value || '').split(',').map(v => Number(v.trim())).filter(v => !isNaN(v))
      let i = 0
      for (const v of vals) {
        htInstance.put(v, surnames[i % surnames.length], drawInstance.value, fr)
        i++
      }
    }
    else if (op === 'conflict') {
      // 冲突 key 生成：按资料 doConflict 实现，生成 7 个同桶 key
      const begin = Number(htConflictBegin.value) || 1
      const result = []
      let cur = begin
      for (let i = 0; i < 7; i++) {
        result.push(cur)
        cur += htInstance.table.length
      }
      htData.value = result.join(',')
      return
    }
    else if (op === 'put') htInstance.put(key, value, drawInstance.value, fr)
    else if (op === 'get') htInstance.get(key, drawInstance.value, fr)
    else if (op === 'remove') htInstance.remove(key, drawInstance.value, fr)
    playFromStart()
  }

  // ========== 链表类 ==========
  // 初始化单向链表：用 params.data 构建初始链表并渲染
  async function initLinkedListAlgorithm() {
    if (!P5) return
    const params = currentParams.value
    const RECT_WIDTH = params.RECT_WIDTH || 30, NEXT_WIDTH = params.NEXT_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const { SinglyLinkedList, createLinkedListFrameRenderer } = await import('@/algorithms/ds/linkedlist.js')
    linkedList = new SinglyLinkedList()
    prepareDraw()
    const fr = createLinkedListFrameRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT, config.value.title)
    const data = Array.isArray(params.data) ? params.data : [1, 2, 3]
    for (const v of data) linkedList._addLast(v)
    linkedList.init(drawInstance.value, fr)
  }

  // 链表操作分发：addLast(支持多值)/addFirst/insert/remove/reset
  async function linkedListOp(op) {
    if (!linkedList || !P5) return
    const params = currentParams.value
    const RECT_WIDTH = params.RECT_WIDTH || 30, NEXT_WIDTH = params.NEXT_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const { SinglyLinkedList, createLinkedListFrameRenderer } = await import('@/algorithms/ds/linkedlist.js')
    prepareDraw()
    const fr = createLinkedListFrameRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT, config.value.title)
    if (op === 'reset') {
      linkedList = new SinglyLinkedList()
      const data = Array.isArray(params.data) ? params.data : [1, 2, 3]
      for (const v of data) linkedList._addLast(v)
      linkedList.init(drawInstance.value, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    const val = listInputVal.value ? Number(listInputVal.value) : 0
    if (op === 'addLast') {
      // 支持逗号分隔的多值输入
      const vals = String(listInputVal.value).split(',').map(v => Number(v.trim())).filter(v => !isNaN(v))
      for (const v of vals) linkedList.addLast(drawInstance.value, v, fr)
    }
    else if (op === 'addFirst') { linkedList.addFirst(drawInstance.value, val, fr) }
    else if (op === 'insert') { const idx = Number(listInsertIdx.value) || 0; linkedList.insert(drawInstance.value, idx, val, fr) }
    else if (op === 'remove') { linkedList.remove(drawInstance.value, Number(listRemoveIdx.value) || 0, fr) }
    playFromStart()
  }

  // ========== LRU ==========
  async function initLRUAlgorithm() {
    if (!P5) return
    const params = currentParams.value
    const capacity = params.capacity || 3
    const RECT_WIDTH = params.RECT_WIDTH || 40, NEXT_WIDTH = params.NEXT_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const { LRUCache, createLRUFrameRenderer } = await import('@/algorithms/ds/lru.js')
    lruCache = new LRUCache(capacity)
    drawInstance.value._lruCapacity = capacity
    prepareDraw()
    drawInstance.value.add({ node: lruCache.getEntries(), mapEntries: lruCache.getMapEntries() }, createLRUFrameRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT))
  }

  // LRU 操作分发：get/put/reset
  async function lruOp(op) {
    if (!lruCache || !P5) return
    const params = currentParams.value
    const RECT_WIDTH = params.RECT_WIDTH || 40, NEXT_WIDTH = params.NEXT_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const { LRUCache, createLRUFrameRenderer } = await import('@/algorithms/ds/lru.js')
    prepareDraw()
    const fr = createLRUFrameRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
    if (op === 'reset') { lruCache = new LRUCache(params.capacity || 3); drawInstance.value._lruCapacity = params.capacity || 3; drawInstance.value.add({ node: lruCache.getEntries(), mapEntries: lruCache.getMapEntries() }, fr); drawInstance.value.goTo(drawInstance.value.totalFrames - 1); return }
    if (op === 'get') { lruCache.get(Number(lruKey.value) || 0); drawInstance.value.add({ node: lruCache.getEntries(), mapEntries: lruCache.getMapEntries() }, fr) }
    else if (op === 'put') { lruCache.put(Number(lruKey.value) || 0, Number(lruValue.value) || 0); drawInstance.value.add({ node: lruCache.getEntries(), mapEntries: lruCache.getMapEntries() }, fr) }
    playFromStart()
  }

  // ========== 动态数组 ==========
  // 动态数组操作：add/addLast/remove/reset（含自动扩容 1.5 倍）
  async function dynArrayOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/ds/dynamicarray.js')
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = mod.createDynamicArrayRenderer(P5, (ln) => { currentLine.value = ln }, RECT_WIDTH, RECT_HEIGHT, config.value.title)
    if (!dynArray || op === 'reset') {
      dynArray = new mod.DynamicArray(8)
      const data = Array.isArray(params.data) ? params.data : [1, 2, 3]
      for (const v of data) {
        if (dynArray.size >= dynArray.capacity) {
          const nc = dynArray.capacity + (dynArray.capacity >> 1)
          const na = new Array(nc).fill(0)
          for (let i = 0; i < dynArray.size; i++) na[i] = dynArray.array[i]
          dynArray.array = na
          dynArray.capacity = nc
        }
        dynArray.array[dynArray.size] = v
        dynArray.size++
      }
      prepareDraw()
      drawInstance.value.add({
        array: dynArray.array,
        data: { size: dynArray.size, capacity: dynArray.capacity },
        pointers: [{ index: dynArray.size, text: 'size' }]
      }, frameRenderer)
      return
    }
    prepareDraw()
    if (op === 'add') {
      const idx = Number(dynArrayIdx.value) || 0
      const val = Number(dynArrayVal.value) || 0
      dynArray.add(idx, val, drawInstance.value, frameRenderer)
      playFromStart()
    } else if (op === 'addLast') {
      const val = Number(dynArrayVal.value) || 0
      dynArray.addLast(val, drawInstance.value, frameRenderer)
      playFromStart()
    } else if (op === 'remove') {
      const idx = Number(dynArrayIdx.value) || 0
      dynArray.remove(idx, drawInstance.value, frameRenderer)
      playFromStart()
    }
  }

  // ========== 堆 ==========
  // 堆操作：heapify/heapsort/insert/removed/replaced/reset（左侧数组+右侧树双视图）
  async function heapOp(op) {
    if (!P5) return
    const params = currentParams.value
    const data = params.data || [100, 19, 36, 17, 3, 25, 1, 2, 7]
    const isMinHeap = algorithmKey.value === 'ds_heap_min'
    const mod = await import('@/algorithms/ds/heap.js')
    if (!heapInstance || op === 'reset') {
      heapInstance = isMinHeap ? new mod.MinHeap() : new mod.MaxHeap()
      heapInstance.array = [...data]
    }
    prepareDraw()
    const DIAMETER = params.DIAMETER || 30
    // 对齐资料 heap_max.html 常量
    const NODE_LEFT_PAD = 250
    const LEFT_PAD = 20
    const TOP_PAD = 40
    const frameRenderer = ({ array, pointers, highlights, sorted, lineNumber }) => {
      if (lineNumber) currentLine.value = lineNumber
      const p = P5
      p.textSize(10)
      p.textAlign(p.CENTER)
      const hl = highlights || []
      const s = sorted !== undefined ? sorted : array.length
      const ptrList = pointers && pointers.pointers ? pointers.pointers : []
      // ===== 左侧：数组垂直列表（对齐资料 heap_max.html frame 函数）=====
      let x = LEFT_PAD, y = TOP_PAD - DIAMETER / 2
      for (let i = 0; i < array.length; i++) {
        // 横向指针（对齐资料 pointers.draw2）
        if (pointers) {
          pointers.draw2(p, i, y, x + 400 - DIAMETER)
        }
        // 数据方块（对齐资料: highlight #f08d49, default #67cdcc, i>=sorted 用 #444）
        p.stroke(0)
        if (hl.includes(i)) p.fill('#f08d49')
        else if (i >= s) p.fill('#444')
        else p.fill('#67cdcc')
        p.rect(x + DIAMETER, y, DIAMETER, DIAMETER)
        p.fill('#ffffff')
        p.noStroke()
        p.text(array[i], x + DIAMETER + DIAMETER / 2, y + DIAMETER / 2 + 4)
        // 索引方块（对齐资料: #cc99cd）
        p.fill('#cc99cd')
        p.stroke(0)
        p.rect(x, y, DIAMETER, DIAMETER)
        p.fill('#ffffff')
        p.noStroke()
        p.text(i, x + DIAMETER / 2, y + DIAMETER / 2 + 4)
        // 行顶部分隔线
        p.stroke(0)
        p.line(x, y, x + 400, y)
        y += DIAMETER
      }
      // 底部分隔线
      p.stroke(0)
      p.line(x, y, x + 400, y)

      // ===== 右侧：树视图（对齐资料 createNodes + drawNodes）=====
      // 关键：节点按数组索引垂直排列，y = i * DIAMETER + TOP_PAD
      // 节点 x = NODE_LEFT_PAD + DIAMETER/2 * position（直接用 position，无自适应缩放）
      const maxLevel = array.length > 0 ? Math.floor(Math.log2(array.length)) : 0
      const nodes = []
      for (let i = 0; i < array.length; i++) {
        const lvl = Math.floor(Math.log2(i + 1))
        let position
        if (i === 0) {
          position = lvl
        } else {
          const parentIdx = Math.floor((i - 1) / 2)
          if (i % 2 === 1) {
            position = nodes[parentIdx].position - Math.pow(2, maxLevel - lvl)
          } else {
            position = nodes[parentIdx].position + Math.pow(2, maxLevel - lvl)
          }
        }
        // 对齐资料 createNodes: 树节点只用 #f08d49(高亮) / #67cdcc(默认)，不用 #444
        const nodeColor = hl.includes(i) ? '#f08d49' : '#67cdcc'
        nodes.push({
          position,
          level: i,
          data: array[i],
          parentIdx: i > 0 ? Math.floor((i - 1) / 2) : -1,
          color: nodeColor
        })
      }
      // 先画连线（对齐资料 drawNodes: stroke(node.color)）
      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i]
        const parent = nodes[n.parentIdx]
        const cx = NODE_LEFT_PAD + DIAMETER / 2 * n.position
        const cy = n.level * DIAMETER + TOP_PAD
        const px = NODE_LEFT_PAD + DIAMETER / 2 * parent.position
        const py = parent.level * DIAMETER + TOP_PAD
        p.stroke(n.color)
        p.line(px, py + DIAMETER / 2, cx, cy - DIAMETER / 2)
      }
      // 再画节点（对齐资料 drawNodes: noStroke circle + fill(255) text）
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const cx = NODE_LEFT_PAD + DIAMETER / 2 * n.position
        const cy = n.level * DIAMETER + TOP_PAD
        p.fill(n.color)
        p.noStroke()
        p.circle(cx, cy, DIAMETER)
        p.fill(255)
        p.noStroke()
        p.text(n.data, cx, cy + 4)
      }
    }
    if (op === 'reset') {
      drawInstance.value.add({ array: [...heapInstance.array] }, frameRenderer)
    } else if (op === 'heapify') {
      heapInstance.heapify(drawInstance.value, frameRenderer)
      playFromStart()
    } else if (op === 'heapsort') {
      heapInstance.heapsort(drawInstance.value, frameRenderer)
      playFromStart()
    } else if (op === 'insert') {
      const val = Number(heapVal.value) || 0
      heapInstance.insert(drawInstance.value, val, frameRenderer)
      playFromStart()
    } else if (op === 'removed') {
      const idx = Number(heapVal.value) || 0
      heapInstance.removed(drawInstance.value, idx, frameRenderer)
      playFromStart()
    } else if (op === 'replaced') {
      const val = Number(heapVal.value) || 0
      heapInstance.replaced(drawInstance.value, val, frameRenderer)
      playFromStart()
    }
  }

  // ========== BST ==========
  // BST 操作：insert/search/delete/min/max/predecessor/successor/reset
  // 例1/例2/删1-删4：对齐资料 tree_binary_search.html 中的 e1/e2/e3-e6
  async function bstOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/tree/bst.js')
    // 示例按钮：更新 data 并重建树（对齐资料 e1-e6 实现）
    const examples = {
      example1: [4, 2, 7, 1, 3, 6, 8, 5],
      example2: [5, 2, 7, 1, 3, 6, 8, 4],
      delete1: [3, 4, 7, 6],
      delete2: [6, 4, 2, 1, 3],
      delete3: [7, 4, 2, 5, 1, 3, 6],
      delete4: [4, 2, 8, 7, 9, 5, 6],
    }
    if (examples[op]) {
      params.data = examples[op]
      bstInstance = new mod.BST()
      for (const v of examples[op]) bstInstance.insert(v)
      // 删1-删4：自动设置删除值为对应 key
      if (op === 'delete1' || op === 'delete2' || op === 'delete3' || op === 'delete4') {
        bstVal.value = 4
      }
      prepareDraw()
      const bstDiameter = params.DIAMETER || 25
      const frameRenderer = ({ cloned, ancestorFromLeft, ancestorFromRight }) => { drawStandardTree(P5, cloned, currentParams.value, { ancestorFromLeft, ancestorFromRight, textYOffset: 4, startY: bstDiameter / 2 + 4 }) }
      drawInstance.value.add({ cloned: bstInstance.clone() }, frameRenderer)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    if (!bstInstance || op === 'reset') {
      bstInstance = new mod.BST()
      const data = params.data || [5, 3, 7, 2, 4, 6, 8]
      for (const v of data) bstInstance.insert(v)
    }
    prepareDraw()
    // 严格对齐资料 tree_binary_search.html: drawTree(cloned, width/2, DIAMETER/2 + 4, n-1, 0, 0)
    const bstDiameter = params.DIAMETER || 25
    const frameRenderer = ({ cloned, ancestorFromLeft, ancestorFromRight }) => { drawStandardTree(P5, cloned, currentParams.value, { ancestorFromLeft, ancestorFromRight, textYOffset: 4, startY: bstDiameter / 2 + 4 }) }
    if (op === 'insert') {
      bstInstance.putAnimated(drawInstance.value, frameRenderer, Number(bstVal.value) || 0)
    } else if (op === 'search') {
      bstInstance.getAnimated(drawInstance.value, frameRenderer, Number(bstVal.value) || 0)
    } else if (op === 'delete') {
      bstInstance.removeAnimated(drawInstance.value, frameRenderer, Number(bstVal.value) || 0)
    } else if (op === 'min') {
      bstInstance.minAnimated(drawInstance.value, frameRenderer)
    } else if (op === 'max') {
      bstInstance.maxAnimated(drawInstance.value, frameRenderer)
    } else if (op === 'predecessor') {
      bstInstance.predecessorAnimated(drawInstance.value, frameRenderer, Number(bstVal.value) || 0)
    } else if (op === 'successor') {
      bstInstance.successorAnimated(drawInstance.value, frameRenderer, Number(bstVal.value) || 0)
    } else if (op === 'reset') {
      drawInstance.value.add({ cloned: bstInstance.clone() }, frameRenderer)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    playFromStart()
  }

  // ========== AVL ==========
  // AVL 操作：insert/delete/reset（含旋转平衡）
  async function avlOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/tree/avl.js')
    if (!avlInstance || op === 'reset') {
      avlInstance = new mod.AVLTree()
      const data = params.data || [5, 3, 7, 2, 4, 6, 8]
      for (const v of data) avlInstance.insert(v)
    }
    prepareDraw()
    const frameRenderer = ({ cloned }) => { drawAVLTree(P5, cloned, currentParams.value) }
    avlInstance.setDraw(drawInstance.value, frameRenderer)
    if (op === 'insert') {
      avlInstance.insertAnimated(Number(avlVal.value) || 0)
    } else if (op === 'delete') {
      avlInstance.removeAnimated(Number(avlVal.value) || 0)
    } else if (op === 'reset') {
      drawInstance.value.add({ cloned: avlInstance.clone() }, frameRenderer)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'example_ll1') {
      // LL 1: 树={8,6}, 插入3 → LL旋转（对齐资料 e2）
      avlInstance = new mod.AVLTree(); [8, 6].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlInstance.insertAnimated(3)
    } else if (op === 'example_ll2') {
      // LL 2: 树={8,6,9,5,7}, 插入2 → LL旋转（对齐资料 e1）
      avlInstance = new mod.AVLTree(); [8, 6, 9, 5, 7].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlInstance.insertAnimated(2)
    } else if (op === 'example_lr') {
      // LR: 树={8,9,3,1,4}, 插入5 → LR旋转（对齐资料 e4）
      avlInstance = new mod.AVLTree(); [8, 9, 3, 1, 4].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlInstance.insertAnimated(5)
    } else if (op === 'example_rr') {
      // RR: 树={3,1,6,5,7}, 插入8 → RR旋转（对齐资料 e5）
      avlInstance = new mod.AVLTree(); [3, 1, 6, 5, 7].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlInstance.insertAnimated(8)
    } else if (op === 'example_rl') {
      // RL: 树={3,1,6,5,9}, 插入4 → RL旋转（对齐资料 e6）
      avlInstance = new mod.AVLTree(); [3, 1, 6, 5, 9].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlInstance.insertAnimated(4)
    } else if (op === 'delete_ll1') {
      // 删LL1: 树={6,3,8,1}, 删8 → LL旋转（对齐资料 d1）
      avlInstance = new mod.AVLTree(); [6, 3, 8, 1].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlVal.value = 8
      avlInstance.removeAnimated(8)
    } else if (op === 'delete_lr1') {
      // 删LR1: 树={6,3,8,5}, 删8 → LR旋转（对齐资料 d3）
      avlInstance = new mod.AVLTree(); [6, 3, 8, 5].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlVal.value = 8
      avlInstance.removeAnimated(8)
    } else if (op === 'delete_lr2') {
      // 删LR2: 树={6,2,7,1,4,8,3,5}, 删8 → LR旋转（对齐资料 d4）
      avlInstance = new mod.AVLTree(); [6, 2, 7, 1, 4, 8, 3, 5].forEach(v => avlInstance.insert(v))
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      avlVal.value = 8
      avlInstance.removeAnimated(8)
    } else if (op === 'delete_ll2') {
      // 删LL2: 大树手动构建，删9 → LL旋转（对齐资料 d2）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      const root = new N(14, 6,
        new N(9, 5,
          new N(5, 4,
            new N(3, 3, new N(2, 2, new N(1), null), new N(4)),
            new N(7, 2, new N(6), new N(8))
          ),
          new N(12, 3, new N(10, 2, null, new N(11)), new N(13))
        ),
        new N(19, 4,
          new N(16, 3, new N(15), new N(17, 2, null, new N(18))),
          new N(20, 2, null, new N(21))
        )
      )
      avlVal.value = 9
      avlInstance.loadTree(root)
      avlInstance.removeAnimated(9)
    } else if (op === 'rotate_unbalanced') {
      // 不平衡（对齐资料 r00）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      avlInstance.loadTree(new N(4, 4, new N(3, 3, new N(2, 2, new N(1), null), null), null))
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_left_tree') {
      // 左旋树（对齐资料 r02）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      avlInstance.loadTree(new N(2, 4, new N(1), new N(4, 3, new N(3), new N(5, 2, null, new N(6)))))
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_right_tree') {
      // 右旋树（对齐资料 r01）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      avlInstance.loadTree(new N(5, 4, new N(3, 3, new N(2, 2, new N(1), null), new N(4)), new N(6)))
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_lr_tree') {
      // 左右旋树（对齐资料 r03）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      avlInstance.loadTree(new N(6, 4, new N(2, 3, new N(1), new N(4, 2, new N(3), new N(5))), new N(7)))
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_rl_tree') {
      // 右左旋树（对齐资料 r04）
      avlInstance = new mod.AVLTree()
      avlInstance.setDraw(drawInstance.value, frameRenderer)
      const N = mod.AVLNode
      avlInstance.loadTree(new N(2, 4, new N(1), new N(6, 3, new N(4, 2, new N(3), new N(5)), new N(7))))
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_left') {
      // 左旋（对齐资料 r1）
      avlInstance.leftRotateRoot()
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_right') {
      // 右旋（对齐资料 r2）
      avlInstance.rightRotateRoot()
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_lr') {
      // 左右旋（对齐资料 r3）
      avlInstance.leftRightRotateRoot()
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    } else if (op === 'rotate_rl') {
      // 右左旋（对齐资料 r4）
      avlInstance.rightLeftRotateRoot()
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    playFromStart()
  }

  // ========== 红黑树 ==========
  // 红黑树操作：insert/delete/reset（含变色+旋转平衡）
  async function rbOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/tree/redblack.js')
    if (!rbInstance || op === 'reset') {
      rbInstance = new mod.RedBlackTree()
      const data = params.data || [10, 5, 15, 3, 7, 12, 18]
      for (const v of data) rbInstance.insert(v)
    }
    prepareDraw()
    const frameRenderer = ({ cloned }) => { drawRBTree(P5, cloned, currentParams.value) }
    rbInstance.setDraw(drawInstance.value, frameRenderer)

    // 红黑树 case 示例：构建预定义树并设置 inserted/deleted 值（不自动播放）
    // 格式: [op, rbVal值, 树spec或构建函数]
    // 树 spec 格式: [key, color, leftSpec|null, rightSpec|null]
    const rbCases = {
      // 判断示例（设置 deleted=7）
      i1: { val: 7, spec: [6, 'black', [2, 'black', [1, 'red']], [8, 'black']] },
      i2: { val: 7, spec: [6, 'black', [2, 'black', [1, 'red'], [3, 'red']], [8, 'black', [7, 'black'], [9, 'black']]] },
      i3: { val: 7, spec: [6, 'black', [2, 'red', [1, 'black']], [8, 'black']] },
      i4: { val: 7, spec: [6, 'black', [2, 'red', [1, 'red']], [8, 'red']] },
      // 删除示例
      d1_1: { val: 8, spec: null }, // root=null
      d1_2: { val: 8, spec: [8, 'black', [6], null] },
      d2_1: { val: 6, spec: [8, 'black', [6], null] },
      d2_2: { val: 6, spec: [8, 'black', [6, 'black', [5]], [9, 'black']] },
      d3: { val: 4, spec: [6, 'black', [4, 'black'], [8, 'red', [7, 'black'], [9, 'black']]] },
      d4_1: { val: 3, spec: [4, 'black', [3, 'black'], [7, 'black']] },
      d4_2: {
        val: 1,
        spec: [8, 'black',
          [4, 'black',
            [2, 'black', [1, 'black'], [3, 'black']],
            [6, 'black', [5, 'black'], [7, 'black']]
          ],
          [12, 'black',
            [10, 'black', [9, 'black'], [11, 'black']],
            [14, 'black', [13, 'black'], [15, 'black']]
          ]
        ]
      },
      d4_3: {
        val: 1,
        spec: [8, 'black',
          [4, 'black',
            [2, 'red', [1, 'black'], [3, 'black']],
            [6, 'red', [5, 'black'], [7, 'black']]
          ],
          [12, 'black',
            [10, 'red', [9, 'black'], [11, 'black']],
            [14, 'red', [13, 'black'], [15, 'black']]
          ]
        ]
      },
      d5_1: {
        val: 6,
        spec: [5, 'black',
          [3, 'red', [2, 'black'], [4, 'black']],
          [7, 'red', [6, 'black'], [9, 'black', [8]]]
        ]
      },
      d5_2: {
        val: 6,
        spec: [5, 'black',
          [3, 'black', [2, 'black'], [4, 'black']],
          [7, 'black', [6, 'black'], [9, 'black', [8]]]
        ]
      },
      d5_3: {
        val: 6,
        spec: [5, 'black',
          [3, 'red', [2, 'black'], [4, 'black']],
          [7, 'red', [6, 'black'], [8, 'black', null, [9]]]
        ]
      },
      d5_4: {
        val: 6,
        spec: [5, 'black',
          [3, 'black', [2, 'black'], [4, 'black']],
          [7, 'black', [6, 'black'], [8, 'black', null, [9]]]
        ]
      },
      d5_5: {
        val: 4,
        spec: [5, 'black',
          [3, 'red', [2, 'black', [1]], [4, 'black']],
          [7, 'red', [6, 'black'], [8, 'black']]
        ]
      },
      d5_8: {
        val: 4,
        spec: [5, 'black',
          [3, 'black', [2, 'black', [1]], [4, 'black']],
          [7, 'black', [6, 'black'], [8, 'black']]
        ]
      },
      d5_7: {
        val: 5,
        spec: [6, 'black',
          [4, 'red', [2, 'black', [1], [3]], [5, 'black']],
          [8, 'red', [7, 'black'], [9, 'black']]
        ]
      },
      d5_6: {
        val: 4,
        spec: [5, 'black',
          [3, 'red', [1, 'black', null, [2]], [4, 'black']],
          [7, 'red', [6, 'black'], [8, 'black']]
        ]
      },
      d6_1: {
        val: 7,
        spec: [5, 'black',
          [3, 'red', [1, 'black'], [4, 'black']],
          [7, 'red', [6, 'black'], [8, 'black']]
        ]
      },
      d6_2: {
        val: 7,
        spec: [5, 'black',
          [3, 'black', [1, 'black'], [4, 'black']],
          [7, 'black', [6, 'black'], [8, 'black']]
        ]
      },
      d6_3: {
        val: 2,
        spec: [6, 'black',
          [2, 'black', [1, 'black'], [4, 'red', [3, 'black'], [5, 'black']]],
          [8, 'black', [7, 'black'], [9, 'black']]
        ]
      },
      d7: {
        val: 7,
        spec: [6, 'black',
          [2, 'black', [1, 'black'], [4, 'red', [3, 'black'], [5, 'black']]],
          [8, 'black', [7, 'black'], [9, 'black']]
        ]
      },
      d8: {
        val: 7,
        spec: [8, 'black',
          [6, 'red', [5, 'black'], [7, 'black']],
          [9, 'black']
        ]
      },
      e3_2: {
        val: 1,
        spec: [9, 'black',
          [5, 'red',
            [3, 'black', [2, 'red'], [4, 'red']],
            [7, 'black']
          ],
          [13, 'red',
            [11, 'black'],
            [15, 'black']
          ]
        ]
      },
    }

    if (rbCases[op]) {
      const c = rbCases[op]
      rbVal.value = c.val
      rbInstance = new mod.RedBlackTree()
      rbInstance.setDraw(drawInstance.value, frameRenderer)
      if (c.spec === null) {
        // 空树
        drawInstance.value.add({ cloned: rbInstance.clone() }, frameRenderer)
      } else {
        const root = mod.buildRBNode(c.spec)
        rbInstance.loadTree(root)
      }
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }

    // 插入示例：通过 put 方法构建树（资料 e1, e2, e3_1, e4, e5, e6, e7, e8）
    const rbInsertCases = {
      e1: { val: 9, data: null },
      e2: { val: 5, data: [8] },
      e3_1: { val: 3, data: [8, 5, 10] },
      e4: { val: 2, data: [8, 5, 10, 3] },
      e5: { val: 4, data: [8, 5, 10, 3] },
      e6: { val: 1, data: [8, 5, 10, 9, 11, 3, 6, 7, 2, 4] },
      e7: { val: 6, data: [8, 5, 10, 7] },
      e8: { val: 7, data: [8, 5, 10, 6] },
    }

    if (rbInsertCases[op]) {
      const c = rbInsertCases[op]
      rbVal.value = c.val
      rbInstance = new mod.RedBlackTree()
      rbInstance.setDraw(drawInstance.value, frameRenderer)
      if (c.data) {
        for (const v of c.data) rbInstance.put(v)
      }
      // 至少添加一帧（若 put 未添加帧）
      if (drawInstance.value.totalFrames === 0) {
        drawInstance.value.add({ cloned: rbInstance.clone() }, frameRenderer)
      }
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }

    if (op === 'insert') {
      rbInstance.insertAnimated(Number(rbVal.value) || 0)
    } else if (op === 'delete') {
      rbInstance.removeAnimated(Number(rbVal.value) || 0)
    } else if (op === 'reset') {
      drawInstance.value.add({ cloned: rbInstance.clone() }, frameRenderer)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    playFromStart()
  }

  // ========== 斐波那契 ==========
  // 斐波那契递归树动画（支持缓存开关：开启后演示剪枝效果）
  async function fibOp() {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 5
    const enableCache = params.enable_cache === true || params.enable_cache === 'true'
    const mod = await import('@/algorithms/other/fibonacci.js')
    prepareDraw()
    const frameRenderer = mod.createFibonacciRenderer(P5, (ln) => { currentLine.value = ln }, { ...params, n, enable_cache: enableCache })
    mod.fibonacciSequence(drawInstance.value, n, frameRenderer, enableCache)
    playFromStart()
  }

  // 斐波那契重复子问题展示：构建完整递归树并用颜色标注相同 f(n) 节点
  async function fibShowDuplicateOp() {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 5
    const mod = await import('@/algorithms/other/fibonacci.js')
    prepareDraw()
    const frameRenderer = mod.createDuplicateRenderer(P5, { ...params, n })
    const tree = mod.buildFullFibTree(n)
    drawInstance.value.add({ cloned: tree }, frameRenderer)
    drawInstance.value.goTo(0)
  }

  // ========== Huffman ==========
  // Huffman 编码：构建频率森林 + 贪心合并建树
  async function huffmanOp() {
    if (!P5) return
    const params = currentParams.value
    const data = params.data || [5, 3, 7, 2, 4]
    const freqs = data.map((v, i) => ({ char: String.fromCharCode(65 + i), freq: v }))
    const mod = await import('@/algorithms/other/huffman.js')
    prepareDraw()
    const frameRenderer = ({ cloned }) => { drawHuffmanForest(P5, cloned, currentParams.value) }
    mod.huffmanSequence(drawInstance.value, freqs, frameRenderer)
    playFromStart()
  }

  // ========== 二进制运算 ==========
  // 二进制位运算动画：逐位展示 AND/OR/XOR 计算过程
  async function binaryOp() {
    if (!P5) return
    const params = currentParams.value
    const a = params.a ?? 5, b = params.b ?? 3
    const mod = await import('@/algorithms/other/binaryop.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ array, data: extra, lineNumber, sorts }) => {
      currentLine.value = lineNumber
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const TOP = p.height / 2 - RECT_HEIGHT / 2 - 20
      for (let i = 0; i < array.length; i++) {
        const x = LEFT + i * RECT_WIDTH
        const y = TOP
        if (sorts && sorts.includes(i)) p.fill('#f08d49')
        else p.fill(array[i] ? '#67cdcc' : 'black')
        p.stroke(0); p.rect(x, y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#ffffff'); p.noStroke()
        p.textSize(14)
        p.text(array[i], x + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 5)
        p.textSize(10)
      }
      if (extra && extra.label) {
        p.fill('#f08d49'); p.noStroke()
        p.textSize(14)
        p.text(extra.label, p.width / 2, TOP - 20)
        p.textSize(10)
      }
    }
    mod.binaryOperation(drawInstance.value, a, b, frameRenderer)
    playFromStart()
  }

  // ========== 树遍历 ==========
  // 树算法初始化：按 algorithmKey 分发到对应树 Op（红黑树/B树/2-3树/BST/AVL 或通用树）
  function initTreeAlgorithm() {
    if (!P5) return
    if (algorithmKey.value === 'tree_redblack') { rbOp('reset'); return }
    if (algorithmKey.value === 'tree_btree') { btreeOp('reset'); return }
    if (algorithmKey.value === 'tree_23') { twothreeOp('reset'); return }
    if (algorithmKey.value === 'tree_bst') { bstOp('reset'); return }
    if (algorithmKey.value === 'tree_avl') { avlOp('reset'); return }
    treeRoot = buildTreeFromData()
    if (!treeRoot) return
    prepareDraw()
    // 严格对齐资料 tree_binary.html: drawTree(cloned, width/2, DIAMETER, n-1, 0, 0)
    const treeDiameter = currentParams.value.DIAMETER || 50
    drawInstance.value.add({ cloned: clone(treeRoot) }, ({ cloned, ancestorFromLeft, ancestorFromRight }) => { drawStandardTree(P5, cloned, currentParams.value, { ancestorFromLeft, ancestorFromRight, textYOffset: -6, startY: treeDiameter }) })
  }

  // 从 params.data 层序构建二叉树（'n'/'null' 表示空节点）
  function buildTreeFromData() {
    const data = currentParams.value.data
    if (!data) return null
    const arr = Array.isArray(data) ? data : String(data).split(',').map(v => v.trim())
    const newArray = arr.map(e => (e && e !== 'n' && e !== 'null' ? { txt: String(e), status: 0, left: null, right: null } : null))
    for (let i = newArray.length - 1; i > 0; i--) {
      const pi = (i - 1) >> 1
      const parent = newArray[pi]
      if (parent && newArray[i]) {
        const left = 2 * pi + 1
        if (left === i) parent.left = newArray[i]
        else if (left + 1 === i) parent.right = newArray[i]
      }
    }
    return newArray[0]
  }

  // 树遍历操作：preorder/inorder/postorder（重建树并执行遍历动画）
  async function runTreeOp(op) {
    if (!P5) return
    const mod = await import('@/algorithms/tree/binary.js')
    const root = buildTreeFromData()
    if (!root) return
    mod.clearStatus(root); treeRoot = root
    // 不同操作对应不同代码（对齐资料 数据结构与算法.md）
    if (localCode && TREE_TRAVERSAL_CODES[op]) {
      localCode.value = TREE_TRAVERSAL_CODES[op]
    }
    prepareDraw()
    // 严格对齐资料 tree_binary.html: drawTree(cloned, width/2, DIAMETER, n-1, 0, 0)
    const treeDiameter = currentParams.value.DIAMETER || 50
    const isNonRec = op === 'preorder_nonrec' || op === 'inorder_nonrec' || op === 'postorder_nonrec'
    // 非递归遍历的帧渲染器：绘制树 + 栈（对齐 tree_binary2.html）
    const frameRenderer = ({ cloned, ancestorFromLeft, ancestorFromRight, array, curr, left, right, pop }) => {
      drawStandardTree(P5, cloned, currentParams.value, { ancestorFromLeft, ancestorFromRight, textYOffset: -6, startY: treeDiameter, curr, left, right, pop })
      if (isNonRec && array) {
        const p = P5
        const d = treeDiameter
        let x = p.width / 2 - d / 2, y = p.height - d
        for (let i = 0; i < array.length; i++) {
          p.stroke(0)
          p.fill('#67cdcc')
          p.rect(x, y, d, d)
          p.fill('#ffffff')
          p.noStroke()
          p.text(array[i], x + d / 2, y + d / 2 + 4)
          y -= d
        }
      }
    }
    drawInstance.value.add({ cloned: clone(root) }, frameRenderer)
    if (op === 'preorder') mod.preOrder(drawInstance.value, root, frameRenderer)
    else if (op === 'inorder') mod.inOrder(drawInstance.value, root, frameRenderer)
    else if (op === 'postorder') mod.postOrder(drawInstance.value, root, frameRenderer)
    else if (op === 'preorder_nonrec') mod.preOrderNonRec(drawInstance.value, root, frameRenderer)
    else if (op === 'inorder_nonrec') mod.inOrderNonRec(drawInstance.value, root, frameRenderer)
    else if (op === 'postorder_nonrec') mod.postOrderNonRec(drawInstance.value, root, frameRenderer)
    playFromStart()
  }

  // 重置树：重建数据并调用 initTreeAlgorithm，恢复默认代码
  async function resetTree() {
    treeRoot = buildTreeFromData()
    if (localCode && config.value?.code) localCode.value = config.value.code
    initTreeAlgorithm()
  }

  // ========== 图算法 ==========
  function onGraphReady(cy) { graphCy = cy }

  /** 设置图中节点颜色（满足 predicate 的为高亮色，否则为默认色） */
  function setNodesColor(cy, predicate) {
    cy.nodes().forEach(n => {
      n.style('background-color', predicate(n) ? '#00FF99' : '#666')
    })
  }

  /** 重置图样式 */
  function resetGraphStyles() {
    if (!graphCy) return
    graphCy.nodes().forEach(n => { n.style('background-color', '#666'); n.style('border-color', '#888') })
    graphCy.edges().forEach(e => { e.style('line-color', '#888'); e.style('width', 2) })
  }

  /** 图算法路由表（帧序列版，带状态显示+代码高亮） */

  /** 格式化 dist 字典为字符串：v1:0, v2:7, v3:∞ */
  function fmtDist(dist) {
    return Object.entries(dist).map(([k, v]) => `${k}:${v === Infinity || v === undefined ? '∞' : v}`).join(', ')
  }

  /** 格式化 prev 字典为字符串：v2←v1, v3←v1 */
  function fmtPrev(prev) {
    return Object.entries(prev).filter(([, v]) => v).map(([k, v]) => `${k}←${v}`).join(', ') || '无'
  }

  /** 格式化数组为字符串：v1, v2, v3 */
  function fmtArr(arr) { return (arr || []).join(', ') || '空' }

  const GRAPH_ROUTES = {
    // Dijkstra：单源最短路径，每次选最小距离顶点，松弛邻居
    async dijkstra() {
      const mod = await import('@/algorithms/graph/dijkstra.js')
      const steps = []
      mod.runDijkstra(graphCy, 'v1', (step, u, dist, visited, prev) => steps.push({ step, u, dist, visited, prev }))
      resetGraphStyles()
      graphResetFrames()
      // 初始帧
      addGraphFrame({ title: 'Dijkstra 初始化', rows: [
        { label: 'dist', value: 'v1:0, 其余:∞' },
        { label: '已确定', value: '空' }
      ]}, 3, 'source.dist = 0，其余顶点 dist = ∞')
      // 逐步执行，捕获快照
      for (const s of steps) {
        graphCy.getElementById(s.u).style('background-color', '#f08d49')
        s.visited.forEach(id => { if (id !== s.u) graphCy.getElementById(id).style('background-color', '#67cdcc') })
        graphCy.edges().forEach(e => {
          const src = e.data('source'), tgt = e.data('target')
          const inTree = s.prev[tgt] === src || s.prev[src] === tgt
          e.style('line-color', inTree ? '#7fd0c4' : '#888')
        })
        addGraphFrame({ title: `选取 ${s.u}（最小距离）`, rows: [
          { label: '当前', value: s.u },
          { label: 'dist', value: fmtDist(s.dist) },
          { label: 'prev', value: fmtPrev(s.prev) },
          { label: '已确定', value: fmtArr(s.visited) }
        ]}, 6, `选取最小距离顶点 ${s.u}，松弛其邻居`)
      }
      // 完成帧
      resetGraphStyles()
      setNodesColor(graphCy, n => steps[steps.length-1]?.visited?.includes(n.id()))
      addGraphFrame({ title: 'Dijkstra 完成', rows: [
        { label: 'dist', value: fmtDist(steps[steps.length-1]?.dist || {}) },
        { label: 'prev', value: fmtPrev(steps[steps.length-1]?.prev || {}) }
      ]}, 0, '所有顶点最短路径已确定')
      applyGraphFrame(0)
    },

    // Floyd-Warshall：多源最短路径，借助中间顶点 k 松弛
    async floyd() {
      const mod = await import('@/algorithms/graph/floyd.js')
      const steps = []
      mod.runFloyd(graphCy, (step, k, i, j, dist) => steps.push({ step, k, i, j, dist }))
      resetGraphStyles()
      graphResetFrames()
      addGraphFrame({ title: 'Floyd 初始化', rows: [
        { label: '说明', value: '初始化 dist 矩阵为直接连通距离' }
      ]}, 5, '初始化 dist 矩阵：直接连通为边权重，否则 ∞')
      for (const s of steps) {
        graphCy.edges().forEach(e => e.style('line-color', '#888'))
        graphCy.getElementById(s.k).style('background-color', '#f08d49')
        graphCy.getElementById(s.i).style('background-color', '#f0ff1c')
        graphCy.getElementById(s.j).style('background-color', '#00FF99')
        graphCy.edges(`[source="${s.i}"][target="${s.k}"],[source="${s.k}"][target="${s.i}"],[source="${s.k}"][target="${s.j}"],[source="${s.j}"][target="${s.k}"]`).style('line-color', '#7fd0c4')
        addGraphFrame({ title: `k=${s.k}, i=${s.i}, j=${s.j}`, rows: [
          { label: '说明', value: `借助 ${s.k}：${s.i}→${s.k}→${s.j} 是否更短？` }
        ]}, 10, `借助 ${s.k}：${s.i}→${s.k}→${s.j} 是否比 ${s.i}→${s.j} 更短？`)
        graphCy.getElementById(s.k).style('background-color', '#666')
        graphCy.getElementById(s.i).style('background-color', '#666')
        graphCy.getElementById(s.j).style('background-color', '#666')
      }
      resetGraphStyles()
      setNodesColor(graphCy, () => true)
      addGraphFrame({ title: 'Floyd 完成', rows: [
        { label: '说明', value: '所有顶点对的最短路径已求出' }
      ]}, 0, '多源最短路径计算完成')
      applyGraphFrame(0)
    },

    // Prim：从起点逐步扩展，每次选距MST最近的顶点
    async prim() {
      const mod = await import('@/algorithms/graph/prim.js')
      const steps = []
      mod.runPrim(graphCy, 'v1', (step, nextNode, visited, mstEdges) => steps.push({ step, nextNode, visited, mstEdges }))
      resetGraphStyles()
      graphResetFrames()
      addGraphFrame({ title: 'Prim 初始化', rows: [
        { label: '起点', value: 'v1 (dist=0)' },
        { label: 'MST', value: '空' }
      ]}, 3, 'source.dist = 0，其余顶点 dist = ∞')
      for (const s of steps) {
        if (s.nextNode) graphCy.getElementById(s.nextNode).style('background-color', '#f08d49')
        s.visited.forEach(id => { if (id !== s.nextNode) graphCy.getElementById(id).style('background-color', '#67cdcc') })
        s.mstEdges.forEach(e => e.style('line-color', '#7fd0c4'))
        addGraphFrame({ title: `加入 ${s.nextNode} 到 MST`, rows: [
          { label: '当前', value: s.nextNode || '-' },
          { label: 'MST顶点', value: fmtArr(s.visited) },
          { label: 'MST边数', value: `${s.mstEdges.length}` }
        ]}, 5, `选取距 MST 最近的顶点 ${s.nextNode}，加入 MST`)
      }
      addGraphFrame({ title: 'Prim 完成', rows: [
        { label: 'MST顶点', value: fmtArr(steps[steps.length - 1]?.visited || []) },
        { label: 'MST边数', value: `${steps[steps.length - 1]?.mstEdges?.length || 0}` }
      ]}, 0, '最小生成树构建完成')
      applyGraphFrame(0)
    },

    // Kruskal：按边权重排序，依次加入不成环的边
    async kruskal() {
      const mod = await import('@/algorithms/graph/kruskal.js')
      const steps = []
      mod.runKruskal(graphCy, (info) => steps.push(info))
      resetGraphStyles()
      graphResetFrames()
      addGraphFrame({ title: 'Kruskal 初始化', rows: [
        { label: '说明', value: '按边权重升序排序' },
        { label: 'MST', value: '空' }
      ]}, 1, '将所有边按权重升序排序')
      let accepted = 0
      for (const s of steps) {
        const e = s.edge
        if (s.type === 'consider') {
          e.edge.style('line-color', '#f08d49')
          addGraphFrame({ title: `考虑边 ${e.source}—${e.target} (w=${e.weight})`, rows: [
            { label: 'MST边数', value: `${accepted}` }
          ]}, 3, `取出最小权重边 ${e.source}—${e.target}（权重 ${e.weight}）`)
        } else if (s.type === 'accept') {
          e.edge.style('line-color', '#7fd0c4')
          accepted++
          addGraphFrame({ title: `接受边 ${e.source}—${e.target}`, rows: [
            { label: '原因', value: '两端点不在同一集合，合并' },
            { label: 'MST边数', value: `${accepted}` }
          ]}, 5, `接受：${e.source} 与 ${e.target} 不在同一集合，合并`)
        } else if (s.type === 'reject') {
          e.edge.style('line-color', '#666')
          addGraphFrame({ title: `拒绝边 ${e.source}—${e.target}`, rows: [
            { label: '原因', value: '成环，两端点已在同一集合' },
            { label: 'MST边数', value: `${accepted}` }
          ]}, 5, `拒绝：${e.source} 与 ${e.target} 已在同一集合（成环）`)
        }
      }
      addGraphFrame({ title: 'Kruskal 完成', rows: [
        { label: 'MST边数', value: `${accepted}` }
      ]}, 0, '最小生成树构建完成')
      applyGraphFrame(0)
    },

    // BFS：广度优先，队列驱动，层层扩展
    async bfs() {
      const mod = await import('@/algorithms/graph/bfsdfs.js')
      const steps = []
      const queueTrace = ['v1']
      const visitedTrace = ['v1']
      mod.runBFS(graphCy, 'v1', (info) => {
        steps.push(info)
        if (info.type === 'discover') { queueTrace.push(info.nodeId); visitedTrace.push(info.nodeId) }
        if (info.type === 'visit') {
          const idx = queueTrace.indexOf(info.nodeId)
          if (idx >= 0) queueTrace.splice(idx, 1)
        }
      })
      resetGraphStyles()
      graphResetFrames()
      graphCy.getElementById('v1').style('background-color', '#f08d49')
      addGraphFrame({ title: 'BFS 初始化', rows: [
        { label: '队列', value: fmtArr(queueTrace) },
        { label: '已访问', value: fmtArr(visitedTrace) }
      ]}, 3, '起点 v1 入队，标记已访问')
      for (const s of steps) {
        if (s.type === 'visit') {
          graphCy.getElementById(s.nodeId).style('background-color', '#67cdcc')
          addGraphFrame({ title: `访问 ${s.nodeId}`, rows: [
            { label: '出队', value: s.nodeId },
            { label: '队列', value: fmtArr(queueTrace) },
            { label: '已访问', value: fmtArr(visitedTrace) }
          ]}, 6, `队头 ${s.nodeId} 出队并访问`)
        } else if (s.type === 'discover') {
          graphCy.getElementById(s.nodeId).style('background-color', '#f08d49')
          addGraphFrame({ title: `发现 ${s.nodeId}`, rows: [
            { label: '入队', value: s.nodeId },
            { label: '队列', value: fmtArr(queueTrace) },
            { label: '已访问', value: fmtArr(visitedTrace) }
          ]}, 8, `邻居 ${s.nodeId} 未访问，标记并入队`)
        }
      }
      addGraphFrame({ title: 'BFS 完成', rows: [
        { label: '访问顺序', value: fmtArr(visitedTrace) }
      ]}, 0, '广度优先搜索完成')
      applyGraphFrame(0)
    },

    // DFS：深度优先，递归（栈）驱动，一条路走到底
    async dfs() {
      const mod = await import('@/algorithms/graph/bfsdfs.js')
      const steps = []
      const stackTrace = ['v1']
      const visitedTrace = []
      mod.runDFS(graphCy, 'v1', (info) => {
        steps.push(info)
        if (info.type === 'visit') {
          visitedTrace.push(info.nodeId)
          const idx = stackTrace.indexOf(info.nodeId)
          if (idx >= 0) stackTrace.splice(idx, 1)
        } else if (info.type === 'discover') {
          stackTrace.push(info.nodeId)
        }
      })
      resetGraphStyles()
      graphResetFrames()
      graphCy.getElementById('v1').style('background-color', '#f08d49')
      addGraphFrame({ title: 'DFS 初始化', rows: [
        { label: '栈', value: fmtArr(stackTrace) },
        { label: '已访问', value: fmtArr(visitedTrace) }
      ]}, 2, '起点 v1 入栈')
      for (const s of steps) {
        if (s.type === 'visit') {
          graphCy.getElementById(s.nodeId).style('background-color', '#67cdcc')
          addGraphFrame({ title: `访问 ${s.nodeId}`, rows: [
            { label: '出栈', value: s.nodeId },
            { label: '栈', value: fmtArr(stackTrace) },
            { label: '已访问', value: fmtArr(visitedTrace) }
          ]}, 2, `访问 ${s.nodeId}，标记已访问`)
        } else if (s.type === 'discover') {
          graphCy.getElementById(s.nodeId).style('background-color', '#f08d49')
          addGraphFrame({ title: `发现 ${s.nodeId}`, rows: [
            { label: '入栈', value: s.nodeId },
            { label: '栈', value: fmtArr(stackTrace) },
            { label: '已访问', value: fmtArr(visitedTrace) }
          ]}, 4, `发现未访问邻居 ${s.nodeId}，递归访问`)
        }
      }
      addGraphFrame({ title: 'DFS 完成', rows: [
        { label: '访问顺序', value: fmtArr(visitedTrace) }
      ]}, 0, '深度优先搜索完成')
      applyGraphFrame(0)
    },

    // Bellman-Ford：对所有边进行 V-1 轮松弛，支持负权边
    async bellmanford() {
      const mod = await import('@/algorithms/graph/bellmanford.js')
      const steps = []
      const result = mod.runBellmanFord(graphCy, 'v1', (step, round, u, v, dist, negCycle) => steps.push({ step, round, u, v, dist, negCycle }))
      resetGraphStyles()
      graphResetFrames()
      addGraphFrame({ title: 'Bellman-Ford 初始化', rows: [
        { label: 'dist', value: 'v1:0, 其余:∞' },
        { label: '轮数', value: `0/${graphCy.nodes().length - 1}` }
      ]}, 2, 'source.dist = 0，其余顶点 dist = ∞')
      for (const s of steps) {
        graphCy.edges().forEach(e => e.style('line-color', '#888'))
        const uNode = graphCy.getElementById(s.u)
        const vNode = graphCy.getElementById(s.v)
        uNode.style('background-color', '#f08d49')
        vNode.style('background-color', s.negCycle ? '#ff371c' : '#00FF99')
        const edge = graphCy.edges(`[source="${s.u}"][target="${s.v}"],[source="${s.v}"][target="${s.u}"]`)
        if (edge.length) edge.style('line-color', s.negCycle ? '#ff371c' : '#7fd0c4')
        if (s.negCycle) {
          addGraphFrame({ title: '检测到负环！', rows: [
            { label: '边', value: `${s.u}→${s.v}` },
            { label: '说明', value: `第 V 轮仍可松弛，存在负环` }
          ]}, 13, `负环检测：${s.u}→${s.v} 仍可松弛，存在负环`)
        } else {
          addGraphFrame({ title: `第 ${s.round + 1} 轮：松弛 ${s.u}→${s.v}`, rows: [
            { label: 'dist', value: fmtDist(s.dist) },
            { label: '轮数', value: `${s.round + 1}/${graphCy.nodes().length - 1}` }
          ]}, 7, `松弛边 ${s.u}→${s.v}：若 dist[${s.u}]+w < dist[${s.v}] 则更新`)
        }
        uNode.style('background-color', '#666')
        if (!s.negCycle) vNode.style('background-color', '#666')
      }
      resetGraphStyles()
      setNodesColor(graphCy, n => result.dist[n.id()] !== Infinity)
      addGraphFrame({ title: 'Bellman-Ford 完成', rows: [
        { label: 'dist', value: fmtDist(result.dist) },
        { label: 'prev', value: fmtPrev(result.prev) },
        { label: '负环', value: result.hasNegativeCycle ? '是' : '否' }
      ]}, 0, result.hasNegativeCycle ? '检测到负环' : '最短路径计算完成')
      applyGraphFrame(0)
    },

    // 拓扑排序（Kahn 算法）：每次选入度0的顶点出队，减少后继入度
    async topological() {
      const mod = await import('@/algorithms/graph/topological.js')
      const steps = []
      mod.runTopologicalSort(graphCy, (step, type, u, order, queue, inDegree, edgeInfo, hasCycle) => steps.push({ step, type, u, order, queue, inDegree, edgeInfo, hasCycle }))
      resetGraphStyles()
      graphResetFrames()
      const inDegStr0 = steps[0]?.inDegree ? Object.entries(steps[0].inDegree).map(([k, v]) => `${k}:${v}`).join(', ') : ''
      addGraphFrame({ title: '拓扑排序初始化', rows: [
        { label: '入度', value: inDegStr0 },
        { label: '队列', value: fmtArr(steps[0]?.queue || []) }
      ]}, 3, '统计每个顶点的入度')
      for (const s of steps) {
        if (s.type === 'init') {
          const inDegStr = Object.entries(s.inDegree).map(([k, v]) => `${k}:${v}`).join(', ')
          addGraphFrame({ title: '初始化', rows: [
            { label: '入度', value: inDegStr },
            { label: '队列', value: fmtArr(s.queue) }
          ]}, 4, '入度为0的顶点入队')
        } else if (s.type === 'visit' && s.u) {
          graphCy.getElementById(s.u).style('background-color', '#f08d49')
          s.order.forEach(id => { if (id !== s.u) graphCy.getElementById(id).style('background-color', '#67cdcc') })
          const inDegStr = Object.entries(s.inDegree).map(([k, v]) => `${k}:${v}`).join(', ')
          addGraphFrame({ title: `${s.u} 出队`, rows: [
            { label: '出队', value: s.u },
            { label: '队列', value: fmtArr(s.queue) },
            { label: '入度', value: inDegStr },
            { label: '排序', value: fmtArr(s.order) }
          ]}, 7, `${s.u} 出队，加入排序结果`)
        } else if (s.type === 'decrement' && s.edgeInfo) {
          s.edgeInfo.edge.style('line-color', '#ff371c')
          const inDegStr = Object.entries(s.inDegree).map(([k, v]) => `${k}:${v}`).join(', ')
          addGraphFrame({ title: `减少 ${s.edgeInfo.from}→${s.edgeInfo.to} 的入度`, rows: [
            { label: '边', value: `${s.edgeInfo.from}→${s.edgeInfo.to}` },
            { label: '入度', value: inDegStr },
            { label: '队列', value: fmtArr(s.queue) }
          ]}, 8, `减少 ${s.edgeInfo.to} 的入度${s.edgeInfo.toInDegree === 0 ? '，入度为0入队' : ''}`)
        } else if (s.type === 'done') {
          s.order.forEach(id => graphCy.getElementById(id).style('background-color', '#67cdcc'))
          addGraphFrame({ title: s.hasCycle ? '检测到环！' : '拓扑排序完成', rows: [
            { label: '排序结果', value: fmtArr(s.order) },
            { label: '顶点数', value: `${s.order.length} / ${graphCy.nodes().length}` }
          ]}, 0, s.hasCycle ? '存在环，无法完成拓扑排序' : '拓扑排序完成')
        }
      }
      applyGraphFrame(0)
    },
  }

  // 图算法执行入口：按 algo 路由到 GRAPH_ROUTES 中的对应处理器
  async function runGraphAlgo(algo) {
    if (!graphCy) return
    graphResetFrames()
    resetGraphStyles()
    const handler = GRAPH_ROUTES[algo]
    if (handler) await handler()
  }

  // 重置图：停止动画并恢复所有节点/边样式，清理状态信息和帧序列
  function resetGraph() {
    graphResetFrames()
    resetGraphStyles()
    graphStateInfo.value = null
    if (currentLine) currentLine.value = 0
    if (currentStepDesc) currentStepDesc.value = ''
  }

  // ========== 双向链表 ==========
  // 双向链表操作：addLast(支持多值)/addFirst/insert/remove/reset
  async function doublyLinkedOp(op) {
    if (!P5) return
    const params = currentParams.value
    const RECT_WIDTH = params.RECT_WIDTH || 30, NEXT_WIDTH = params.NEXT_WIDTH || 10, PREV_WIDTH = params.PREV_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const mod = await import('@/algorithms/ds/doublylinkedlist.js')
    prepareDraw()
    const fr = mod.createDoublyLinkedListRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, PREV_WIDTH, RECT_HEIGHT, config.value.title)
    if (!dllInstance || op === 'reset') {
      dllInstance = new mod.DoublyLinkedList()
      const data = Array.isArray(params.data) ? params.data : [1, 2, 3]
      for (const v of data) dllInstance._addLast(v)
      dllInstance.init(drawInstance.value, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    const val = dllInputVal.value ? Number(dllInputVal.value) : 0
    if (op === 'addLast') {
      const vals = String(dllInputVal.value).split(',').map(v => Number(v.trim())).filter(v => !isNaN(v))
      for (const v of vals) dllInstance.addLast(drawInstance.value, v, fr)
    }
    else if (op === 'addFirst') { dllInstance.addFirst(drawInstance.value, val, fr) }
    else if (op === 'insert') { dllInstance.insert(drawInstance.value, Number(dllInsertIdx.value) || 0, val, fr) }
    else if (op === 'remove') { dllInstance.remove(drawInstance.value, Number(dllRemoveIdx.value) || 0, fr) }
    playFromStart()
  }

  // ========== Floyd判圈 ==========
  // Floyd 判圈：构建带环链表并执行快慢指针检测
  async function floydCycleOp(op) {
    if (!P5) return
    const params = currentParams.value
    const RECT_WIDTH = params.RECT_WIDTH || 30, NEXT_WIDTH = params.NEXT_WIDTH || 10, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const mod = await import('@/algorithms/ds/floydcycle.js')
    const data = Array.isArray(params.data) ? params.data : [1, 2, 3, 4, 5, 6]
    const cycleEntry = params.cycleEntry || 2
    floydHead = mod.createCycleList(data, cycleEntry)
    prepareDraw()
    const fr = mod.createFloydCycleRenderer(drawInstance.value, P5, RECT_WIDTH, NEXT_WIDTH, RECT_HEIGHT)
    drawInstance.value.add({ node: floydHead }, fr)
    if (op === 'detect' || !op) {
      mod.floydCycleDetection(drawInstance.value, floydHead, fr)
      playFromStart()
    }
  }

  // ========== 2-3树 ==========
  // 2-3树操作：insert/delete/reset（含节点分裂与合并）
  async function twothreeOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/tree/twothree.js')
    const frameRenderer = ({ cloned }) => { drawTwoThreeTree(P5, cloned, currentParams.value) }
    if (!ttInstance || op === 'reset') {
      ttInstance = new mod.TwoThreeTree()
      const data = params.data || [1, 2, 3, 4]
      prepareDraw()
      ttInstance.setDraw(drawInstance.value, frameRenderer)
      for (const v of data) {
        ttInstance.insert(v)
      }
      if (drawInstance.value.totalFrames === 0) {
        drawInstance.value.add({ cloned: ttInstance.clone() }, frameRenderer)
      }
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    ttInstance.setDraw(drawInstance.value, frameRenderer)
    if (op === 'insert') {
      ttInstance.insert(Number(ttVal.value) || 0)
    } else if (op === 'delete') {
      ttInstance.remove(Number(ttVal.value) || 0)
    } else if (op === 'putBatch') {
      // 批量插入：从 htData 输入框读取逗号分隔数据
      const vals = String(htData.value || '').split(',').map(v => Number(v.trim())).filter(v => !isNaN(v))
      for (const v of vals) ttInstance.insert(v)
    }
    if (drawInstance.value.totalFrames === 0) {
      drawInstance.value.add({ cloned: ttInstance.clone() }, frameRenderer)
    }
    playFromStart()
  }

  // ========== B-树 ==========
  // B树操作：insert/delete/reset（含节点分裂与借位合并）
  async function btreeOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/tree/btree.js')
    const frameRenderer = ({ cloned }) => {
      if (cloned) drawBTree(P5, cloned, currentParams.value)
    }

    // B树 case 示例配置：data 为初始数据，deleted 为待删除值
    // t 为 B树的最小度数（默认 3）；autoRemove 为自动执行删除序列（综合案例）
    const btreeCases = {
      c3:  { data: '1,2,3,5',            deleted: 3, t: 3 },
      c4:  { data: '1,2,3,4,5,6',        deleted: 3, t: 3 },
      c52: { data: '1,2,4,5,7,8,9,10,6,11,12,13', deleted: 9, t: 3 },
      c51: { data: '1,2,4,5,7,6,9,11,12,13,10,8', deleted: 5, t: 3 },
      c53: { data: '1,2,4,5,7,8,9,10',  deleted: 5, t: 3 },
      c54: { data: '1,2,4,5,7,8,9,10',  deleted: 2, t: 3 },
      c6:  { data: '1,2,4,5,7',          deleted: 2, t: 3 },
      // 综合案例 (t=2)：构建后执行删除序列
      c61: { data: '1,2,3,4,5,6,7,8,9,10,11', t: 2, autoRemove: 'reverse' },
      c62: { data: '1,2,3,4,5,6,7,8,9,10,11', t: 2, autoRemove: 'forward' },
      c63: { data: '1,2,3,4,5,6,7,8,9,10,11', t: 2, autoRemove: 'fixed', fixedSeq: [4, 8, 5, 6, 7, 2, 3, 10, 9] },
    }

    if (btreeCases[op]) {
      const c = btreeCases[op]
      btreeInstance = new mod.BTree(c.t)
      prepareDraw()
      btreeInstance.setDraw(drawInstance.value, frameRenderer)
      const data = c.data.split(',').map(e => Number(e))
      for (const v of data) btreeInstance.insert(v)
      if (c.autoRemove) {
        // 综合案例：插入完成后添加关键帧，然后执行删除序列
        drawInstance.value.add({ cloned: clone(btreeInstance.all) }, frameRenderer)
        if (c.autoRemove === 'reverse') {
          // 逆序删除
          for (let i = data.length - 1; i >= 0; i--) btreeInstance.remove(data[i])
        } else if (c.autoRemove === 'forward') {
          // 正序删除
          for (const v of data) btreeInstance.remove(v)
        } else if (c.autoRemove === 'fixed') {
          // 固定顺序删除
          for (const v of c.fixedSeq) btreeInstance.remove(v)
        }
        playFromStart()
        return
      }
      // 静态 case：只构建树，设置 deleted 值，不自动播放
      btreeVal.value = c.deleted
      if (drawInstance.value.totalFrames === 0) {
        drawInstance.value.add({ cloned: clone(btreeInstance.all) }, frameRenderer)
      }
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }

    if (!btreeInstance || op === 'reset') {
      btreeInstance = new mod.BTree(3)
      const data = params.data || [1, 2, 3, 4, 5, 6, 7]
      prepareDraw()
      btreeInstance.setDraw(drawInstance.value, frameRenderer)
      for (const v of data) {
        btreeInstance.insert(v)
      }
      if (drawInstance.value.totalFrames === 0) {
        drawInstance.value.add({ cloned: clone(btreeInstance.all) }, frameRenderer)
      }
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    btreeInstance.setDraw(drawInstance.value, frameRenderer)
    if (op === 'insert') {
      btreeInstance.insert(Number(btreeVal.value) || 0)
    } else if (op === 'delete') {
      btreeInstance.remove(Number(btreeVal.value) || 0)
    } else if (op === 'putBatch') {
      // 批量插入：从 htData 输入框读取逗号分隔数据
      const vals = String(htData.value || '').split(',').map(v => Number(v.trim())).filter(v => !isNaN(v))
      for (const v of vals) btreeInstance.insert(v)
    }
    if (drawInstance.value.totalFrames === 0) {
      drawInstance.value.add({ cloned: clone(btreeInstance.all) }, frameRenderer)
    }
    playFromStart()
  }

  // ========== 缓存行 ==========
  async function initCacheLineAlgorithm() {
    if (!P5) return
    const mod = await import('@/algorithms/other/cacheline.js')
    prepareDraw()
    const fr = mod.createCacheLineRenderer(P5, (ln) => { currentLine.value = ln })
    drawInstance.value.add({ cache: new mod.Cache().add(0).array, lineNumber: 1 }, fr)
  }

  // 缓存行演示：good（顺序访问）/bad（跨行访问）两种模式对比缓存命中率
  async function cacheLineOp(mode) {
    if (!P5) return
    const params = currentParams.value
    const count = params.count || 10
    const mod = await import('@/algorithms/other/cacheline.js')
    prepareDraw()
    const fr = mod.createCacheLineRenderer(P5, (ln) => { currentLine.value = ln })
    if (mode === 'bad') mod.cacheLineBad(drawInstance.value, count, fr)
    else mod.cacheLineGood(drawInstance.value, count, fr)
    playFromStart()
  }

  // ========== 锁机制 ==========
  async function initLockAlgorithm() {
    if (!P5) return
    const mod = await import('@/algorithms/other/lock.js')
    prepareDraw()
    const fr = mod.createLockFrameRenderer(P5, (ln) => { currentLine.value = ln })
    drawInstance.value.add({ cloned: { step: 1, markword: '01', monitor: null, t1status: 'running', t2status: 'running', description: '初始状态：对象无锁', owner: null, entryList: [] }, lineNumber: 1 }, fr)
  }

  // 锁机制演示：偏向锁→轻量级锁→重量级锁升级全过程
  async function lockOp() {
    if (!P5) return
    const mod = await import('@/algorithms/other/lock.js')
    prepareDraw()
    const fr = mod.createLockFrameRenderer(P5, (ln) => { currentLine.value = ln })
    mod.lockDemo(drawInstance.value, fr)
    playFromStart()
  }

  // ========== 最长回文子串（中心扩展法） ==========
  // 最长回文子串：中心扩展法，逐字符向两侧扩展并标记最长区间
  async function palindromeOp() {
    if (!P5) return
    const params = currentParams.value
    const s = params.myString || (Array.isArray(params.data) ? params.data.join('') : (params.data || 'bccbcbabcbafa'))
    const mod = await import('@/algorithms/leetcode/palindrome5.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: c }) => {
      const { maxSub, i, j, chars, done } = c
      if (!chars) return
      const p = P5
      const LEFT = (p.width - chars.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      // 最长回文高亮线（红色，上方）—— 对齐资料 stroke('red')
      if (maxSub && maxSub.length > 0) {
        p.stroke('red'); p.strokeWeight(5)
        const mx = LEFT + maxSub.i * RECT_WIDTH
        p.line(mx, startY - 12, mx + RECT_WIDTH * maxSub.length, startY - 12)
      }
      // 字符数组 —— 对齐资料 fill('white') stroke('black')
      for (let k = 0; k < chars.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        p.stroke('black'); p.strokeWeight(1); p.fill('white')
        p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke()
        p.text(chars[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
      }
      // 当前 i,j 范围线（蓝色，下方）—— 对齐资料 fill('blue') stroke('blue')
      if (i >= 0 && j >= 0 && i < chars.length && j < chars.length) {
        p.stroke('blue'); p.strokeWeight(5)
        p.line(LEFT + i * RECT_WIDTH, startY - 5, LEFT + j * RECT_WIDTH + RECT_WIDTH, startY - 5)
        p.fill('blue'); p.noStroke(); p.textSize(13)
        p.text('i', LEFT + i * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 16)
        p.text('j', LEFT + j * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 32)
      }
      if (done && maxSub) {
        p.fill('#00FF99'); p.noStroke(); p.textSize(14)
        p.text('结果: ' + chars.slice(maxSub.i, maxSub.i + maxSub.length).join(''), LEFT, 30)
      }
    }
    mod.longestPalindrome(drawInstance.value, s, frameRenderer)
    playFromStart()
  }

  // ========== KMP 字符串匹配 ==========
  // KMP 匹配：next 数组构造 + 主串匹配双阶段动画
  async function kmpOp() {
    if (!P5) return
    const params = currentParams.value
    const text = Array.isArray(params.data) ? params.data.join('') : (params.text || 'abababca')
    const pattern = params.pattern || 'ababc'
    const mod = await import('@/algorithms/leetcode/kmp28.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const C = {
      default: 'white',
      highlight: 'rgba(0,255,0,.5)',
      matched: 'rgba(143,143,193,0.5)',
      index: '#cc99cd',
      text: 'black',
      border: 0,
      dim: 'white',
      label: 'black'
    }
    const frameRenderer = (frame) => {
      const { phase, i, j, next, nv, startj, text: txt, pattern: pat, nextDone, found } = frame
      const p = P5
      if (!txt || !pat || !next) return
      p.textSize(12); p.textAlign(p.CENTER)
      const textLen = txt.length
      const patLen = pat.length
      const isMatch = phase === 'match'
      const isNext = phase === 'next'

      const upperStartX = (p.width - textLen * RECT_WIDTH) / 2
      const textY = Math.max(60, p.height * 0.18)
      const patY = textY - RECT_HEIGHT

      p.fill(C.label); p.noStroke(); p.textSize(13)
      p.text(isMatch ? '匹配阶段' : '待匹配', p.width / 2, 20)

      for (let k = 0; k < textLen; k++) {
        const x = upperStartX + k * RECT_WIDTH
        let color = C.default
        if (isMatch) {
          if (found !== undefined && k >= found && k < found + patLen) {
            color = C.matched
          } else if (nv != null && nv !== -1 && k < i && k > i - nv - 1) {
            color = C.matched
          } else if (i === k && i < textLen) {
            color = C.highlight
          } else {
            color = C.dim
          }
        } else {
          color = C.dim
        }
        p.fill(color); p.stroke(C.border)
        p.rect(x, textY, RECT_WIDTH, RECT_HEIGHT)
        p.fill(C.text); p.noStroke()
        p.text(txt[k], x + RECT_WIDTH / 2, textY + RECT_HEIGHT / 2 + 4)
        if (isMatch && i === k && i < textLen) {
          p.fill(C.index)
          p.text('i', x + RECT_WIDTH / 2, textY + RECT_HEIGHT * 1.5 + 6)
        }
      }

      if (isMatch || nextDone) {
        const sj = startj || 0
        const patStartX = upperStartX + sj * RECT_WIDTH
        for (let k = 0; k < patLen; k++) {
          const x = patStartX + k * RECT_WIDTH
          let color = C.default
          if (isMatch) {
            if (found !== undefined) {
              color = C.matched
            } else if (nv != null && nv !== -1 && k < nv) {
              color = C.matched
            } else if (j === k) {
              color = C.highlight
            } else {
              color = C.default
            }
          } else {
            color = C.dim
          }
          p.fill(color); p.stroke(C.border)
          p.rect(x, patY, RECT_WIDTH, RECT_HEIGHT)
          p.fill(C.text); p.noStroke()
          p.text(pat[k], x + RECT_WIDTH / 2, patY + RECT_HEIGHT / 2 + 4)
          if (isMatch && j === k && j < patLen) {
            p.fill(C.index)
            p.text('j', x + RECT_WIDTH / 2, patY - 6)
          }
        }
      }

      const lowerStartX = (p.width - patLen * RECT_WIDTH) / 2
      const nextY = Math.max(p.height * 0.42, 140)
      const jRowY = nextY + 70
      const iRowY = jRowY + RECT_HEIGHT

      p.fill(C.label); p.noStroke(); p.textSize(13)
      p.text(isNext ? 'next 数组构造' : 'next 数组', p.width / 2, nextY - 16)

      p.fill(C.label); p.noStroke(); p.textSize(10)
      p.text('next', lowerStartX - 28, nextY + RECT_HEIGHT / 2 + 4)
      for (let k = 0; k < patLen; k++) {
        const x = lowerStartX + k * RECT_WIDTH
        let color = C.default
        if (isNext) {
          if (nv !== -1 && k === j - 1) {
            color = C.matched
          } else if (k < (i < patLen ? i : patLen)) {
            color = C.default
          } else {
            color = C.dim
          }
        } else {
          color = C.matched
        }
        p.fill(color); p.stroke(C.border)
        p.rect(x, nextY, RECT_WIDTH, RECT_HEIGHT)
        p.fill(C.text); p.noStroke()
        p.text(next[k], x + RECT_WIDTH / 2, nextY + RECT_HEIGHT / 2 + 4)
      }

      const jRowStartX = lowerStartX + (isNext && j >= 0 ? (i - j) * RECT_WIDTH : 0)
      for (let k = 0; k < patLen; k++) {
        const x = jRowStartX + k * RECT_WIDTH
        let color = C.default
        if (isNext && j >= 0) {
          if (k < nv) {
            color = C.matched
          } else if (j === k) {
            color = C.highlight
          } else if (k > j) {
            color = C.dim
          } else {
            color = C.default
          }
        } else {
          color = C.dim
        }
        p.fill(color); p.stroke(C.border)
        p.rect(x, jRowY, RECT_WIDTH, RECT_HEIGHT)
        p.fill(C.text); p.noStroke()
        p.text(pat[k], x + RECT_WIDTH / 2, jRowY + RECT_HEIGHT / 2 + 4)
        if (isNext && j === k && j >= 0) {
          p.fill(C.index)
          p.text('j', x + RECT_WIDTH / 2, jRowY - 6)
        }
      }

      for (let k = 0; k < patLen; k++) {
        const x = lowerStartX + k * RECT_WIDTH
        let color = C.default
        if (isNext) {
          if (k < i && k > i - nv - 1) {
            color = C.matched
          } else if (i === k) {
            color = C.highlight
          } else if (k > i) {
            color = C.dim
          } else {
            color = C.default
          }
        } else {
          color = C.dim
        }
        p.fill(color); p.stroke(C.border)
        p.rect(x, iRowY, RECT_WIDTH, RECT_HEIGHT)
        p.fill(C.text); p.noStroke()
        p.text(pat[k], x + RECT_WIDTH / 2, iRowY + RECT_HEIGHT / 2 + 4)
        if (isNext && i === k && i < patLen) {
          p.fill(C.index)
          p.text('i', x + RECT_WIDTH / 2, iRowY + RECT_HEIGHT * 1.5 + 6)
        }
      }

      if (found !== undefined) {
        p.fill(C.matched); p.noStroke(); p.textSize(14)
        p.text('匹配成功，位置: ' + found, p.width / 2, p.height - 16)
      }
    }
    mod.kmpSearch(drawInstance.value, text, pattern, frameRenderer)
    playFromStart()
  }

  // ========== 全排列（递归树） ==========
  // 全排列：回溯法生成递归树，底部显示 visited 数组状态
  async function permuteOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 2, 3]
    const mod = await import('@/algorithms/leetcode/permutations46.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const WIDTH_ARRAY = [15, 25, 40, 80, 120, 250, 250]
    const HEIGHT_ARRAY = [80, 60, 40, 25, 25, 25, 25]
    const frameRenderer = ({ cloned: tree, visited, curr, array, done }) => {
      const p = P5
      if (!tree) return
      // 递归绘制树
      function drawTree(node, x, y, deep, px, py) {
        if (!node) return
        // 画连接线（到父节点）
        if (px !== null && py !== null) {
          p.stroke(0); p.strokeWeight(1)
          p.line(x, y, px, py)
        }
        const mid = Math.floor(node.nodes.length / 2)
        for (let i = 0; i < node.nodes.length; i++) {
          const v = node.nodes[i]
          if (i < mid) drawTree(v, x - WIDTH_ARRAY[deep], y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else if (i === mid) drawTree(v, x, y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else drawTree(v, x + WIDTH_ARRAY[deep], y + HEIGHT_ARRAY[deep], deep - 1, x, y)
        }
        // 画节点矩形（root 的 txt 为空，不画）
        if (node.txt) {
          p.fill(node.txt === curr ? '#00FF99' : '#f08d49')
          p.stroke(0); p.strokeWeight(1)
          const w = Math.max(24, node.txt.length * 8 + 16)
          p.rect(x - w / 2, y - RECT_HEIGHT / 2, w, RECT_HEIGHT)
          p.fill('#ffffff'); p.noStroke(); p.textSize(12)
          p.text(node.txt, x, y + 4)
        }
      }
      drawTree(tree, p.width / 2, 40, data.length - 1, null, null)
      // 底部 visited 数组
      if (visited && array) {
        const start = p.width / 2 - array.length * RECT_WIDTH / 2
        for (let i = 0; i < array.length; i++) {
          p.fill(visited[i] ? '#ccc' : '#00FF99')
          p.stroke(0); p.strokeWeight(1)
          p.rect(start + i * RECT_WIDTH, p.height - 100, RECT_WIDTH, RECT_HEIGHT)
          p.fill('#ffffff'); p.noStroke()
          p.text(array[i], start + i * RECT_WIDTH + RECT_WIDTH / 2, p.height - 100 + RECT_HEIGHT / 2 + 5)
        }
      }
      if (done) {
        p.fill('#00FF99'); p.noStroke(); p.textSize(14)
        p.text('完成', 30, 30)
      }
    }
    mod.permute(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 三数之和 ==========
  // 三数之和：排序后固定一数 + 双指针扫描
  async function threeSumOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [-1, 0, 1, 2, -1, -4]
    const mod = await import('@/algorithms/leetcode/threeSum15.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = kSumFrameRenderer(P5, RECT_WIDTH, RECT_HEIGHT)
    mod.threeSum(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // kSum 通用渲染器（三数之和/四数之和共用）：柱状图 + target 线 + sum 线 + stack 高亮
  // 对齐资料 leetcode_15.html / leetcode_18.html / leetcode_167.html frame 函数
  function kSumFrameRenderer(p, RECT_WIDTH, RECT_HEIGHT) {
    return ({ cloned: c }) => {
      const { i, j, sum, target, stack, array, found, done } = c
      if (!array) return
      const rw = Math.min(RECT_WIDTH, Math.max(12, Math.floor((p.width - 80) / array.length) - 2))
      const LEFT = (p.width - array.length * rw) / 2
      const startY = p.height - 200
      // target 线（蓝色竖线，左侧）—— 对齐资料 stroke('blue')
      p.stroke('blue'); p.strokeWeight(5)
      const tx = Math.max(20, LEFT - 100)
      p.line(tx, startY, tx, startY - target * RECT_HEIGHT)
      // sum 线（红色竖线，左侧）—— 对齐资料 stroke('red')
      p.stroke('red'); p.strokeWeight(5)
      const sx = Math.max(40, LEFT - 50)
      if (i < j) {
        if (sum > 0) p.line(sx, startY - sum * RECT_HEIGHT, sx, startY)
        else if (sum < 0) p.line(sx, startY, sx, startY - sum * RECT_HEIGHT)
        else p.line(sx, startY, sx, startY)
      }
      // target 文本 —— 对齐资料 fill('black')
      p.fill('black'); p.noStroke(); p.textSize(13)
      p.text('target=' + target, sx, startY - 100)
      // 柱状图 —— 对齐资料: 默认 black, stack orange, fill('#888')
      const stackIdx = new Set((stack || []).map(s => s.i))
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * rw
        p.strokeWeight(5)
        let color = 'black'
        if (stackIdx.has(k)) color = 'orange'
        p.stroke(color)
        p.line(x, startY, x, startY - array[k] * RECT_HEIGHT)
        p.noStroke(); p.fill('black')
        p.text(array[k], x, startY + 100)
      }
      // i/j 指针文字 —— 对齐资料 stroke('red') fill('red')
      if (i >= 0 && j >= 0) {
        p.fill('red'); p.noStroke(); p.textSize(13)
        p.text('i', LEFT + i * rw, startY + 120)
        p.text('j', LEFT + j * rw, startY + 150)
      }
      // 两条水平参考线 —— 对齐资料 stroke('black') strokeWeight(1)
      p.stroke('black'); p.strokeWeight(1)
      const lineL = Math.max(10, LEFT - 120)
      const lineR = Math.min(p.width - 10, LEFT + array.length * rw - rw + 20)
      p.line(lineL, startY + 3, lineR, startY + 3)
      p.line(lineL, startY - target * RECT_HEIGHT - 3, lineR, startY - target * RECT_HEIGHT - 3)
      if (done) {
        p.fill('#00FF99'); p.noStroke(); p.textSize(14)
        p.text('完成', LEFT, 30)
      }
    }
  }

  // ========== 盛水容器 ==========
  // 盛最多水的容器：双指针从两端向内收缩
  async function containerOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 8, 6, 2, 5, 4, 8, 3, 7]
    const mod = await import('@/algorithms/leetcode/container11.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: { array, i, j, area, maxi, maxj, max, done } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      // 柱状图（线条形式）—— 对齐资料 stroke('black') strokeWeight(5)
      p.stroke('black'); p.strokeWeight(5)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        p.line(x, startY - array[k] * RECT_HEIGHT, x, startY)
      }
      p.line(LEFT, startY, LEFT + (array.length - 1) * RECT_WIDTH, startY)
      // 当前容器蓝色半透明矩形 —— 对齐资料 fill("rgba(88,195,224,0.8)")
      if (i !== undefined && j !== undefined && i < j) {
        const minH = Math.min(array[i], array[j])
        p.noStroke(); p.fill('rgba(88,195,224,0.8)')
        p.rect(LEFT + i * RECT_WIDTH, startY - minH * RECT_HEIGHT, (j - i) * RECT_WIDTH, minH * RECT_HEIGHT)
      }
      // 最大容器红色半透明矩形 —— 对齐资料 fill("rgba(255,0,0,0.1)")
      if (maxi !== undefined && maxj !== undefined && maxi < maxj) {
        const minH = Math.min(array[maxi], array[maxj])
        p.noStroke(); p.fill('rgba(255,0,0,0.1)')
        p.rect(LEFT + maxi * RECT_WIDTH, startY - minH * RECT_HEIGHT, (maxj - maxi) * RECT_WIDTH, minH * RECT_HEIGHT)
      }
      // 信息 —— 对齐资料 fill("black") text(`Max: ${node.max} Current: ${node.area}`, width / 2, 100)
      p.fill('black'); p.noStroke(); p.textSize(14)
      p.text(`Max: ${max}  Current: ${area}`, p.width / 2, 100)
      if (done) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('完成', p.width / 2, 130)
      }
    }
    mod.maxArea(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 接雨水 ==========
  // 接雨水：动态规划预计算左右最大值，逐列计算蓄水量
  async function trapRainOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
    const mod = await import('@/algorithms/leetcode/traprain42.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: c }) => {
      const { array, stack, water, mid, i, left, total, done } = c
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      const maxH = Math.max(...array, 1)
      // 底部柱状图 + 水 —— 对齐资料: 柱子 fill('#888'), 水 fill('rgb(88,195,224)')
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        const barH = array[k] * RECT_HEIGHT
        p.fill('#888'); p.stroke('black')
        p.rect(x, startY - barH, RECT_WIDTH, barH)
        if (water && water[k] > 0) {
          const waterH = water[k] * RECT_HEIGHT
          p.fill('rgb(88,195,224)'); p.noStroke()
          p.rect(x, startY - barH - waterH, RECT_WIDTH, waterH)
        }
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text(array[k], x + RECT_WIDTH / 2, startY - barH - 6)
      }
      // 指针标注
      p.fill('#f08d49'); p.noStroke(); p.textSize(11)
      if (i !== undefined && i < array.length) p.text('i', LEFT + i * RECT_WIDTH + RECT_WIDTH / 2, startY + 18)
      if (mid !== undefined && mid < array.length) p.text('mid', LEFT + mid * RECT_WIDTH + RECT_WIDTH / 2, startY + 18)
      if (left !== undefined && left < array.length) p.text('L', LEFT + left * RECT_WIDTH + RECT_WIDTH / 2, startY + 18)
      // 顶部单调栈可视化 —— 对齐资料: y=150, fill('#888')
      const stackY = 150
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('单调栈', LEFT, stackY - 10)
      for (let k = 0; k < (stack || []).length; k++) {
        const idx = stack[k]
        const x = LEFT + k * RECT_WIDTH
        const h = array[idx] * RECT_HEIGHT
        p.fill('#888'); p.stroke('black')
        p.rect(x, stackY - h, RECT_WIDTH, h)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text(array[idx], x + RECT_WIDTH / 2, stackY - h / 2 + 4)
      }
      // 总水量
      if (total !== undefined) {
        p.fill('black'); p.noStroke(); p.textSize(13)
        p.text('总水量: ' + total, LEFT, 30)
      }
      if (done) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('完成', LEFT, 55)
      }
    }
    mod.trapRainWater(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 滑动窗口 ==========
  // 滑动窗口最大值：单调递减队列维护窗口最大值
  async function slidingWindowOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 3, -1, -3, 1, 5, 3, 6, 7]
    const k = params.k || 3
    const mod = await import('@/algorithms/leetcode/sliding239.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: c }) => {
      const { array, deque, result, k: winK, i, windowI, max, done } = c
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      // 数组表格 —— 对齐资料 fill("white")
      for (let k2 = 0; k2 < array.length; k2++) {
        const x = LEFT + k2 * RECT_WIDTH
        p.fill('white'); p.stroke('black'); p.strokeWeight(1)
        p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(13)
        p.text(array[k2], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 6)
      }
      // 窗口横线 + 左右竖线（红色）—— 对齐资料 stroke('red') strokeWeight(4)
      if (windowI >= 0 && windowI < array.length) {
        const lineY = startY + RECT_HEIGHT + 10
        const leftX = LEFT + (windowI - winK + 1) * RECT_WIDTH
        const rightX = LEFT + (windowI + 1) * RECT_WIDTH
        p.stroke('red'); p.strokeWeight(4)
        p.line(leftX, lineY, rightX, lineY)
        p.line(leftX, lineY, leftX, lineY - 4)
        p.line(rightX, lineY, rightX, lineY - 4)
        p.strokeWeight(1)
      }
      // 顶部单调队列可视化 —— 对齐资料: x = startX + RECT_WIDTH * q[0].i, y = startY - RECT_HEIGHT, fill("rgba(88,195,224,0.4)")
      if (deque && deque.length > 0) {
        let qx = LEFT + deque[0] * RECT_WIDTH
        const qy = startY - RECT_HEIGHT
        p.stroke('black'); p.strokeWeight(1)
        for (let k2 = 0; k2 < deque.length; k2++) {
          p.fill('rgba(88,195,224,0.4)')
          p.rect(qx, qy, RECT_WIDTH, RECT_HEIGHT)
          p.fill('black'); p.noStroke(); p.textSize(13)
          p.text(array[deque[k2]], qx + RECT_WIDTH / 2, qy + RECT_HEIGHT / 2 + 6)
          qx += RECT_WIDTH
          p.stroke('black')
        }
      }
      // 结果
      if (result && result.length > 0) {
        p.fill('#00FF99'); p.noStroke(); p.textSize(13)
        p.text('最大值: ' + result.join(', '), LEFT, 30)
      }
      if (done) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('完成', LEFT, 55)
      }
    }
    mod.maxSlidingWindow(drawInstance.value, data, k, frameRenderer)
    playFromStart()
  }

  // ========== N皇后 ==========
  // N皇后：回溯逐行放置棋子，冲突时剪枝回退
  async function nQueensOp() {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 4
    const mod = await import('@/algorithms/leetcode/nqueens51.js')
    prepareDraw()
    const CELL = 40
    const frameRenderer = ({ data = {}, lineNumber }) => {
      currentLine.value = lineNumber
      const { board, result, currentRow, currentCol, backtrack } = data
      if (!board) return
      const p = P5
      const sz = board.length
      const LEFT = (p.width - sz * CELL) / 2
      const TOP = (p.height - sz * CELL) / 2
      for (let r = 0; r < sz; r++) {
        for (let c = 0; c < sz; c++) {
          const x = LEFT + c * CELL
          const y = TOP + r * CELL
          p.stroke(0)
          p.fill('white')
          p.rect(x, y, CELL, CELL)
          if (currentRow === r) {
            p.fill('rgba(0,255,0,.5)')
            p.rect(x, y, CELL, CELL)
          }
          if (board[r][c] === 'Q') {
            p.fill('black'); p.noStroke()
            p.textSize(CELL * 0.7)
            p.text('👸', x + CELL / 2, y + CELL / 2 + 4)
            p.stroke(0)
          }
        }
      }
      if (result && result.length > 0) {
        p.fill('black'); p.textSize(11)
        p.text('找到 ' + result.length + ' 个解', 30, 20)
      }
    }
    mod.solveNQueens(drawInstance.value, n, frameRenderer)
    playFromStart()
  }

  // ========== LFU缓存 ==========
  // LFU 操作：get/put/reset（按访问频次+时间淘汰）
  async function lfuOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/leetcode/lfu460.js')
    const capacity = params.capacity || 2
    const fr = mod.createLFUFrameRenderer(P5, 80, 20)
    if (!lfuInstance || op === 'reset') {
      prepareDraw()
      lfuInstance = mod.lfuInit(drawInstance.value, capacity, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    const key = Number(lfuKey.value) || 0
    const value = Number(lfuValue.value) || 0
    mod.lfuOp(drawInstance.value, lfuInstance, op, key, value, fr)
    playFromStart()
  }

  // ========== 最小栈 ==========
  // 最小栈操作：push/pop/top/getMin/reset（辅助栈同步维护最小值）
  async function minStackOp(op) {
    if (!P5) return
    const params = currentParams.value
    const mod = await import('@/algorithms/leetcode/minstack155.js')
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const fr = ({ cloned: { stack, minStack } }) => {
      const p = P5
      const startX = p.width / 2 - 1.5 * RECT_WIDTH
      const startY = p.height - 100
      // 对齐资料: fill('white') stroke('black'), 栈向上生长
      for (let i = 0; i < stack.length; i++) {
        p.fill('white'); p.stroke('black')
        p.rect(startX, startY - i * RECT_HEIGHT, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke()
        p.text(stack[i], startX + RECT_WIDTH / 2, startY - i * RECT_HEIGHT + RECT_HEIGHT / 2 + 5)
      }
      // minStack 在右侧, y 起始 startY + RECT_HEIGHT（对齐资料）
      const mx = startX + 1.5 * RECT_WIDTH
      let my = startY + RECT_HEIGHT
      for (let i = 0; i < minStack.length; i++) {
        p.fill('white'); p.stroke('black')
        p.rect(mx, my, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke()
        p.text(minStack[i] === Infinity ? 'max' : minStack[i], mx + RECT_WIDTH / 2, my + RECT_HEIGHT / 2 + 5)
        my -= RECT_HEIGHT
      }
    }
    if (!minStackInstance || op === 'reset') {
      prepareDraw()
      minStackInstance = mod.minStackInit(drawInstance.value, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    const val = Number(minStackVal.value) || 0
    mod.minStackOp(drawInstance.value, minStackInstance, op, val, fr)
    playFromStart()
  }

  // ========== 跳表 ==========
  // 跳表操作：search/insert/erase/reset（多级索引链表+随机层数）
  async function skipListOp(op) {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/skiplist1206.js')
    const fr = ({ cloned: c, step }) => {
      const p = P5
      const { levels, level, path, count } = c
      const NODE_W = 50, NODE_H = 25, COL_GAP = 60
      const LEFT_PAD = 60
      const ROW_HEIGHT = 38
      const startY = 50
      const pathSet = new Set((path || []).map(pp => pp.levelIdx + ':' + pp.val))
      if (step) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.textAlign(p.LEFT, p.TOP)
        p.text(step, 20, 8)
        p.textAlign(p.CENTER)
      }
      for (let li = 0; li < levels.length; li++) {
        const lvl = levels[li]
        const y = startY + li * ROW_HEIGHT
        const levelIdx = lvl.levelIdx
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.textAlign(p.RIGHT, p.CENTER)
        p.text('L' + levelIdx, LEFT_PAD - 10, y + NODE_H / 2)
        p.textAlign(p.CENTER)
        p.stroke(0); p.strokeWeight(1)
        p.line(LEFT_PAD, y + NODE_H / 2, LEFT_PAD + Math.max(count, 1) * COL_GAP, y + NODE_H / 2)
        for (const node of lvl.nodes) {
          const x = LEFT_PAD + node.pos * COL_GAP
          const isPath = pathSet.has(levelIdx + ':' + node.val)
          p.stroke(0)
          p.fill(isPath ? '#00FF99' : 'white')
          p.rect(x, y, NODE_W, NODE_H, 3)
          p.fill('black'); p.noStroke(); p.textSize(12)
          p.text(node.val, x + NODE_W / 2, y + NODE_H / 2 + 4)
        }
      }
    }
    if (!skipListInstance || op === 'reset') {
      prepareDraw()
      skipListInstance = mod.skipListInit(drawInstance.value, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    const val = Number(skipListVal.value) || 0
    mod.skipListOp(drawInstance.value, skipListInstance, op, val, fr)
    playFromStart()
  }

  // ========== Twitter ==========
  // Twitter 设计：多路归并获取最新推文（最大堆按时间戳合并）
  async function twitterOp(op) {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/twitter355.js')
    const RECT_WIDTH = currentParams.value?.RECT_WIDTH || 80
    const RECT_HEIGHT = currentParams.value?.RECT_HEIGHT || 25
    const fr = mod.createMergeKRenderer(P5, RECT_WIDTH, RECT_HEIGHT)
    prepareDraw()
    mod.twitterInit(drawInstance.value, fr)
    playFromStart()
  }

  // ========== 四数之和 ==========
  // 四数之和：排序后双重循环固定两数 + 双指针扫描
  async function fourSumOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 0, -1, 0, -2, 2]
    const target = params.target ?? 0
    const mod = await import('@/algorithms/leetcode/foursum18.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = kSumFrameRenderer(P5, RECT_WIDTH, RECT_HEIGHT)
    mod.fourSum(drawInstance.value, data, target, frameRenderer)
    playFromStart()
  }

  // ========== 两数之和II ==========
  // 两数之和II：有序数组双指针从两端向内收缩
  async function twoSumOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [2, 7, 11, 15]
    const target = params.target ?? 9
    const mod = await import('@/algorithms/leetcode/twosum167.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = kSumFrameRenderer(P5, RECT_WIDTH, RECT_HEIGHT)
    mod.twoSum(drawInstance.value, data, target, frameRenderer)
    playFromStart()
  }

  // ========== 移动零 ==========
  // 移动零：快慢双指针，非零前移零后置
  async function moveZeroesOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [0, 1, 0, 3, 12]
    const mod = await import('@/algorithms/leetcode/movezeros283.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: { array, i, j } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i || k === j) p.fill('rgba(0,255,0,.5)')
        else p.fill('white')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke()
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
      }
      p.fill('red'); p.noStroke()
      p.text('i', LEFT + i * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 16)
      p.text('j', LEFT + j * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 32)
    }
    mod.moveZeroes(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 最长公共前缀 ==========
  // 最长公共前缀：纵向逐列扫描所有字符串的同一位置字符
  async function longestCommonPrefixOp() {
    if (!P5) return
    const params = currentParams.value
    const strs = Array.isArray(params.strs) ? [...params.strs] : ['flower', 'flow', 'flight']
    const mod = await import('@/algorithms/leetcode/longestcommonprefix14.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: { strs, prefix, idx, charIdx, ch, comparing, done } }) => {
      const p = P5
      if (!strs || strs.length === 0) return
      const firstLen = strs[0].length
      const LEFT = (p.width - firstLen * RECT_WIDTH) / 2
      const ROW_H = RECT_HEIGHT
      const startY = p.height / 2
      for (let r = 0; r < strs.length; r++) {
        const s = strs[r]
        for (let c = 0; c < s.length; c++) {
          const x = LEFT + c * RECT_WIDTH
          const y = startY + r * ROW_H
          // 对齐资料: i==charIdx && j<=idx → rgba(0,255,0,.5), 否则 white
          if (charIdx === c && r <= idx) p.fill('rgba(0,255,0,.5)')
          else p.fill('white')
          p.stroke('black'); p.strokeWeight(1)
          p.rect(x, y, RECT_WIDTH, RECT_HEIGHT)
          p.noStroke(); p.fill('black')
          p.text(s[c], x + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 5)
        }
      }
      // i/j 指针标注 —— 对齐资料 fill('red')
      if (charIdx !== undefined && idx !== undefined) {
        p.fill('red'); p.noStroke(); p.textSize(13)
        p.text('i', LEFT + charIdx * RECT_WIDTH + RECT_WIDTH / 2, startY - 8)
        p.text('j', LEFT - 12, startY + idx * ROW_H + ROW_H / 2 + 5)
      }
    }
    mod.longestCommonPrefix(drawInstance.value, strs, frameRenderer)
    playFromStart()
  }

  // ========== 最小覆盖子串 ==========
  // 最小覆盖子串：滑动窗口 + 计数哈希表收缩左边界
  async function minWindowOp() {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/minwindow76.js')
    prepareDraw()
    const RECT_WIDTH = 24
    const frameRenderer = ({ cloned: c }) => {
      const { s, t, left, right, valid, need, window: win, minLen, start, result, msg, done } = c
      const p = P5
      const LEFT = (p.width - s.length * RECT_WIDTH) / 2
      const startY = p.height - 80
      // 顶部：targetMap 表格
      const needKeys = need ? Object.keys(need) : []
      let tx = LEFT
      const ty = 40
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('target', LEFT, ty - 8)
      for (const key of needKeys) {
        p.fill('#fff'); p.stroke(0)
        p.rect(tx, ty, RECT_WIDTH, 24)
        p.rect(tx, ty + 24, RECT_WIDTH, 24)
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text(key, tx + RECT_WIDTH / 2, ty + 16)
        p.text(need[key], tx + RECT_WIDTH / 2, ty + 40)
        tx += RECT_WIDTH
      }
      // 中间：windowMap 表格
      const winKeys = win ? Object.keys(win) : []
      tx = LEFT
      const wy = 100
      p.fill('black'); p.noStroke()
      p.text('window', LEFT, wy - 8)
      for (const key of winKeys) {
        const satisfied = need && need[key] !== undefined && win[key] >= need[key]
        p.fill('#fff'); p.stroke(0)
        p.rect(tx, wy, RECT_WIDTH, 24)
        p.fill(satisfied ? 'rgba(0,255,0,0.5)' : '#fff')
        p.rect(tx, wy + 24, RECT_WIDTH, 24)
        p.fill('black'); p.noStroke()
        p.text(key, tx + RECT_WIDTH / 2, wy + 16)
        p.text(win[key], tx + RECT_WIDTH / 2, wy + 40)
        tx += RECT_WIDTH
      }
      // 底部：源字符串 + 窗口高亮
      for (let i = 0; i < s.length; i++) {
        const x = LEFT + i * RECT_WIDTH
        if (i >= left && i < right) p.fill(done ? '#00FF99' : 'rgba(105,195,181,0.4)')
        else p.fill('#ccc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, 30)
        p.fill('#fff'); p.noStroke()
        p.text(s[i], x + RECT_WIDTH / 2, startY + 20)
        if (i === left || i === right - 1) {
          p.fill('#f08d49')
          p.text(i === left ? 'L' : 'R', x + RECT_WIDTH / 2, startY + 45)
        }
      }
      // 信息
      p.fill('black'); p.textSize(12)
      p.text('valid = ' + valid + '/' + needKeys.length, LEFT, startY + 70)
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, LEFT, startY + 90)
      }
    }
    mod.minWindow(drawInstance.value, null, frameRenderer)
    playFromStart()
  }

  // ========== 股票问题（通用） ==========
  // 股票问题：按 algorithmKey 路由到 121/122/123/188/309/714 等子问题
  async function stockOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [7, 1, 5, 3, 6, 4]
    const ak = algorithmKey.value
    const modMap = {
      leetcode_121: { path: () => import('@/algorithms/leetcode/maxprofit121.js'), fn: 'maxProfit' },
      leetcode_122: { path: () => import('@/algorithms/leetcode/maxprofit122.js'), fn: 'maxProfit2' },
      leetcode_123: { path: () => import('@/algorithms/leetcode/maxprofit123.js'), fn: 'maxProfit3' },
      leetcode_309: { path: () => import('@/algorithms/leetcode/maxprofit309.js'), fn: 'maxProfitCooldown' },
      leetcode_714: { path: () => import('@/algorithms/leetcode/maxprofit714.js'), fn: 'maxProfitFee' }
    }
    const entry = modMap[ak]
    if (!entry) return
    const mod = await entry.path()
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 20
    // 121/122 用折线图+profits；123/309/714 用折线图+状态数组
    const frameRenderer = (ak === 'leetcode_121' || ak === 'leetcode_122')
      ? stockLineChartRenderer(P5, RECT_WIDTH, RECT_HEIGHT)
      : stockLineChartWithStatesRenderer(P5, RECT_WIDTH, RECT_HEIGHT, ak)
    mod[entry.fn](drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // 股票折线图渲染器（leetcode_121）：折线 + i/j 连线 + profits 竖线
  function stockLineChartRenderer(p, RECT_WIDTH, RECT_HEIGHT) {
    const colorArray = ['#cc99cd', '#cc99cd', '#67cdcc', '#f08d49', '#f0ff1c', '#ff371c']
    return ({ cloned: c }) => {
      const { i, j, profit, profits, max, array, done } = c
      if (!array) return
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 100
      // 折线图
      p.stroke('black'); p.strokeWeight(10)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        const y = startY - array[k] * RECT_HEIGHT
        p.point(x, y)
        if (k + 1 < array.length) {
          p.strokeWeight(1)
          p.line(x, y, x + RECT_WIDTH, startY - array[k + 1] * RECT_HEIGHT)
          p.strokeWeight(10)
        }
      }
      // i/j 连线（涨红跌绿）
      if (i >= 0 && j < array.length && i !== j) {
        p.stroke(profit > 0 ? '#ff371c' : '#00FF99'); p.strokeWeight(2)
        p.line(LEFT + i * RECT_WIDTH, startY - array[i] * RECT_HEIGHT, LEFT + j * RECT_WIDTH, startY - array[j] * RECT_HEIGHT)
      }
      // i/j 文字
      if (i >= 0 && i < array.length) {
        p.fill('black'); p.noStroke(); p.textSize(13)
        p.text('i', LEFT + i * RECT_WIDTH, startY + 20)
      }
      if (j >= 0 && j < array.length) {
        p.fill('black'); p.noStroke()
        p.text('j', LEFT + j * RECT_WIDTH, startY + 20)
      }
      // profits 竖线（多色，low→high）
      p.strokeWeight(2)
      for (let k = 0; k < (profits || []).length; k++) {
        p.stroke(colorArray[k % colorArray.length])
        const x = LEFT + profits[k].j * RECT_WIDTH
        p.line(x, startY - profits[k].low * RECT_HEIGHT, x, startY - profits[k].high * RECT_HEIGHT)
      }
      // 坐标轴箭头
      p.stroke(0); p.strokeWeight(1); p.noFill()
      const m = Math.max(...array)
      p.line(LEFT - 20, startY, LEFT - 20 + RECT_WIDTH * array.length, startY)
      p.line(LEFT - 20, startY, LEFT - 20, startY - RECT_HEIGHT * (m + 1))
      // 信息
      p.fill('black'); p.noStroke(); p.textSize(13)
      p.text('最大利润: ' + (max || 0), LEFT, 30)
      if (done) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('完成', LEFT, 55)
      }
    }
  }

  // 股票折线图+状态数组渲染器（leetcode_123/309/714）
  function stockLineChartWithStatesRenderer(p, RECT_WIDTH, RECT_HEIGHT, ak) {
    return ({ cloned: c }) => {
      const { array, i, buy, sell, buy1, sell1, buy2, sell2, done } = c
      if (!array) return
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height - 280
      // 折线图
      p.stroke('black'); p.strokeWeight(10)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        const y = startY - array[k] * RECT_HEIGHT
        p.point(x, y)
        if (k + 1 < array.length) {
          p.strokeWeight(1)
          p.line(x, y, x + RECT_WIDTH, startY - array[k + 1] * RECT_HEIGHT)
          p.strokeWeight(10)
        }
        p.noStroke(); p.fill('black'); p.textSize(11)
        p.text(array[k], x, y - 7)
        p.stroke('black')
      }
      p.strokeWeight(1)
      // i 文字
      if (i !== undefined && i < array.length) {
        p.fill('black'); p.noStroke(); p.textSize(13)
        p.text('i', LEFT + i * RECT_WIDTH, startY + 20)
      }
      // 坐标轴
      p.stroke(0); p.strokeWeight(1); p.noFill()
      const m = Math.max(...array)
      p.line(LEFT - 20, startY, LEFT - 20 + RECT_WIDTH * array.length, startY)
      p.line(LEFT - 20, startY, LEFT - 20, startY - RECT_HEIGHT * (m + 1))
      // 状态数组表格
      const groups = ak === 'leetcode_123'
        ? [{ label: '第一次买', arr: buy1, key: 'buy' }, { label: '第一次卖', arr: sell1, key: 'sell' }, { label: '第二次买', arr: buy2, key: 'buy' }, { label: '第二次卖', arr: sell2, key: 'sell' }]
        : [{ label: '买', arr: buy, key: 'buy' }, { label: '卖', arr: sell, key: 'sell' }]
      let rowY = startY + 40
      const cellW = RECT_WIDTH
      const cellH = 16
      for (const g of groups) {
        if (!g.arr || g.arr.length === 0) continue
        p.noStroke(); p.fill('#ff371c'); p.textSize(11)
        p.text(g.label, LEFT - 60, rowY + cellH)
        for (let k = 0; k < g.arr.length; k++) {
          const x = LEFT + k * cellW
          if (k === 0 || k < i) {
            p.stroke(0); p.fill('#fff')
            p.rect(x, rowY, cellW / 2, cellH * 2)
            p.noStroke(); p.fill('black'); p.textSize(9)
            p.text(g.arr[k].max + g.arr[k].action, x + cellW / 4, rowY + cellH + 3)
          } else {
            p.stroke(0)
            p.fill(g.key === 'buy' ? '#f7e4ff' : '#c0fcf0')
            p.rect(x, rowY, cellW / 2, cellH)
            p.fill(g.key === 'buy' ? '#d4ecfc' : '#fce3cd')
            p.rect(x, rowY + cellH, cellW / 2, cellH)
            p.noStroke(); p.fill('black'); p.textSize(9)
            p.text(g.arr[k].wait, x + cellW / 4, rowY + cellH * 0.5 + 3)
            p.text(g.arr[k][g.key], x + cellW / 4, rowY + cellH * 1.5 + 3)
          }
        }
        rowY += cellH * 2 + 8
      }
      if (done) {
        p.fill('#00FF99'); p.noStroke(); p.textSize(14)
        p.text('完成', LEFT, 30)
      }
    }
  }

  // ========== 数据流中位数 ==========
  // 数据流中位数：大顶堆+小顶堆双堆维护中位数
  async function medianFinderOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 5, 2, 3, 4]
    const mod = await import('@/algorithms/leetcode/medianfinder295.js')
    prepareDraw()
    const RECT_WIDTH = 40, RECT_HEIGHT = 30
    const frameRenderer = ({ cloned: { left, right, stream, current, median, msg, done } }) => {
      const p = P5
      const cellW = 40, cellH = 30
      // 左侧大顶堆（向上生长）
      const leftX = p.width / 2 - 100 - left.length * cellW / 2
      const baseY = p.height - 60
      p.fill('black'); p.noStroke(); p.textSize(13)
      p.text('大顶堆 (left)', leftX, baseY + 40)
      for (let k = 0; k < left.length; k++) {
        const x = leftX + k * cellW
        const y = baseY - (k + 1) * cellH
        p.fill('#67cdcc'); p.stroke(0)
        p.rect(x, y, cellW, cellH)
        p.fill('#fff'); p.noStroke(); p.textSize(13)
        p.text(left[k], x + cellW / 2, y + cellH / 2 + 5)
      }
      // 右侧小顶堆（向上生长）
      const rightX = p.width / 2 + 100
      p.fill('black'); p.noStroke()
      p.text('小顶堆 (right)', rightX, baseY + 40)
      for (let k = 0; k < right.length; k++) {
        const x = rightX + k * cellW
        const y = baseY - (k + 1) * cellH
        p.fill('#f08d49'); p.stroke(0)
        p.rect(x, y, cellW, cellH)
        p.fill('#fff'); p.noStroke()
        p.text(right[k], x + cellW / 2, y + cellH / 2 + 5)
      }
      // 信息
      p.fill('black'); p.noStroke(); p.textSize(13)
      p.text('当前: ' + (current !== null ? current : '-') + '  中位数: ' + median, p.width / 2 - 100, 30)
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, p.width / 2 - 100, 55)
      }
    }
    mod.medianFinder(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 全排列II（递归树） ==========
  // 全排列II：排序去重 + 回溯递归树
  async function permuteUniqueOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [1, 1, 2]
    const mod = await import('@/algorithms/leetcode/permuteunique47.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const WIDTH_ARRAY = [15, 25, 40, 80, 120, 250, 250]
    const HEIGHT_ARRAY = [80, 60, 40, 25, 25, 25, 25]
    const C = {
      default: '#67cdcc',
      highlight: '#f08d49',
      matched: '#00FF99',
      index: '#cc99cd',
      skip: '#ff371c',
      text: '#ffffff',
      border: 0,
      dim: '#ccc'
    }
    const frameRenderer = ({ cloned: tree, visited, curr, skipIdx, array, done }) => {
      const p = P5
      if (!tree) return
      function drawTree(node, x, y, deep, px, py) {
        if (!node) return
        if (px !== null && py !== null) {
          p.stroke(C.border); p.strokeWeight(1)
          p.line(x, y, px, py)
        }
        const mid = Math.floor(node.nodes.length / 2)
        for (let i = 0; i < node.nodes.length; i++) {
          const v = node.nodes[i]
          if (i < mid) drawTree(v, x - WIDTH_ARRAY[deep], y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else if (i === mid) drawTree(v, x, y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else drawTree(v, x + WIDTH_ARRAY[deep], y + HEIGHT_ARRAY[deep], deep - 1, x, y)
        }
        if (node.txt) {
          p.fill(node.txt === curr ? C.matched : C.highlight)
          p.stroke(C.border); p.strokeWeight(1)
          const w = Math.max(24, node.txt.length * 8 + 16)
          p.rect(x - w / 2, y - RECT_HEIGHT / 2, w, RECT_HEIGHT)
          p.fill(C.text); p.noStroke(); p.textSize(12)
          p.text(node.txt, x, y + 4)
        }
      }
      drawTree(tree, p.width / 2, 40, data.length - 1, null, null)
      if (visited && array) {
        const start = p.width / 2 - array.length * RECT_WIDTH / 2
        for (let i = 0; i < array.length; i++) {
          let color = visited[i] ? C.dim : C.matched
          if (skipIdx === i) color = C.skip
          p.fill(color)
          p.stroke(C.border); p.strokeWeight(1)
          p.rect(start + i * RECT_WIDTH, p.height - 100, RECT_WIDTH, RECT_HEIGHT)
          p.fill(C.text); p.noStroke(); p.textSize(12)
          p.text(array[i], start + i * RECT_WIDTH + RECT_WIDTH / 2, p.height - 100 + RECT_HEIGHT / 2 + 5)
          if (i === skipIdx) {
            p.fill(C.skip); p.noStroke(); p.textSize(11)
            p.text('跳过', start + i * RECT_WIDTH + RECT_WIDTH / 2, p.height - 100 - 8)
          }
        }
      }
      if (done) {
        p.fill(C.matched); p.noStroke(); p.textSize(14)
        p.text('完成', 30, 30)
      }
    }
    mod.permuteUnique(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 组合总和 ==========
  // 组合总和：回溯搜索所有和为 target 的组合（元素可重复使用）
  async function combinationSumOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [2, 3, 6, 7]
    const mod = await import('@/algorithms/leetcode/combinationsum39.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const frameRenderer = ({ cloned: { candidates, path, results, remain, currentIdx, msg, done } }) => {
      const p = P5
      const LEFT = (p.width - candidates.length * RECT_WIDTH) / 2
      const startY = p.height - 80
      for (let i = 0; i < candidates.length; i++) {
        const x = LEFT + i * RECT_WIDTH
        if (i === currentIdx) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(candidates[i], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
      }
      p.fill('black'); p.textSize(13)
      p.text('路径: [' + (path || []).join(',') + ']  剩余: ' + remain, LEFT, 30)
      if (results && results.length > 0) {
        p.fill('#00FF99'); p.textSize(11)
        p.text('找到 ' + results.length + ' 个组合', LEFT, 55)
      }
    }
    mod.combinationSum(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 组合（递归树） ==========
  // 组合：回溯从 n 个数中选 k 个的所有组合（递归树可视化）
  async function combineOp() {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 4, k = params.k || 2
    const mod = await import('@/algorithms/leetcode/combine77.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 20
    const WIDTH_ARRAY = [20, 40, 40, 45, 125, 250, 250]
    const HEIGHT_ARRAY = [80, 60, 40, 40, 40, 40, 40]
    const C = {
      default: '#67cdcc',
      highlight: '#f08d49',
      matched: '#00FF99',
      index: '#cc99cd',
      skip: '#ff371c',
      text: '#ffffff',
      border: 0,
      dim: '#ccc'
    }
    const frameRenderer = ({ cloned: tree, curr, skipIdx, n, k, done }) => {
      const p = P5
      if (!tree) return
      function drawTree(node, x, y, deep, px, py) {
        if (!node) return
        if (px !== null && py !== null) {
          p.stroke(C.border); p.strokeWeight(1)
          p.line(x, y, px, py)
        }
        const mid = Math.floor(node.nodes.length / 2)
        for (let i = 0; i < node.nodes.length; i++) {
          const v = node.nodes[i]
          if (i < mid) drawTree(v, x - WIDTH_ARRAY[deep] * (mid - i), y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else if (i === mid) drawTree(v, x, y + HEIGHT_ARRAY[deep], deep - 1, x, y)
          else drawTree(v, x + WIDTH_ARRAY[deep] * (i - mid), y + HEIGHT_ARRAY[deep], deep - 1, x, y)
        }
        if (node.txt) {
          p.fill(node.txt === curr ? C.matched : C.highlight)
          p.stroke(C.border); p.strokeWeight(1)
          const w = Math.max(24, node.txt.length * 8 + 16)
          p.rect(x - w / 2, y - RECT_HEIGHT / 2, w, RECT_HEIGHT)
          p.fill(C.text); p.noStroke(); p.textSize(12)
          p.text(node.txt, x, y + 4)
        }
      }
      const maxDeep = Math.max(0, k - 1)
      drawTree(tree, p.width / 2, 40, maxDeep, null, null)
      // 底部候选数字 1..n
      const start = p.width / 2 - n * RECT_WIDTH / 2
      for (let i = 1; i <= n; i++) {
        let color = C.default
        if (skipIdx === i) color = C.skip
        p.fill(color)
        p.stroke(C.border); p.strokeWeight(1)
        p.rect(start + (i - 1) * RECT_WIDTH, p.height - 100, RECT_WIDTH, RECT_HEIGHT)
        p.fill(C.text); p.noStroke(); p.textSize(12)
        p.text(i, start + (i - 1) * RECT_WIDTH + RECT_WIDTH / 2, p.height - 100 + RECT_HEIGHT / 2 + 5)
        if (i === skipIdx) {
          p.fill(C.skip); p.noStroke(); p.textSize(11)
          p.text('剪枝', start + (i - 1) * RECT_WIDTH + RECT_WIDTH / 2, p.height - 100 - 8)
        }
      }
      p.fill(C.dim); p.noStroke(); p.textSize(12)
      p.text('C(' + n + ',' + k + ')', 30, 30)
      if (done) {
        p.fill(C.matched); p.textSize(14)
        p.text('完成', 30, 55)
      }
    }
    mod.combine(drawInstance.value, { n, k }, frameRenderer)
    playFromStart()
  }

  // ========== 解数独 ==========
  // 解数独：回溯逐格填数，冲突时剪枝回退
  async function sudokuOp() {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/solvesudoku37.js')
    prepareDraw()
    const CELL = 40
    let initialBoard = null
    const frameRenderer = ({ cloned: { board, row, col, num, msg, done } }) => {
      const p = P5
      if (!board) return
      if (!initialBoard) initialBoard = board.map(r => [...r])
      const sz = 9
      const LEFT = (p.width - sz * CELL) / 2
      const TOP = (p.height - sz * CELL) / 2
      const isOriginal = (r, c) => initialBoard[r][c] !== 0
      // 对齐资料: 原始 fill('rgba(243,251,195,.5)'), 待解 white, 当前 rgba(0,255,0,.5)
      for (let r = 0; r < sz; r++) {
        for (let c = 0; c < sz; c++) {
          const x = LEFT + c * CELL
          const y = TOP + r * CELL
          if (r === row && c === col) p.fill('rgba(0,255,0,.5)')
          else if (isOriginal(r, c)) p.fill('rgba(243,251,195,.5)')
          else p.fill('white')
          p.stroke('black'); p.strokeWeight(1)
          p.rect(x, y, CELL, CELL)
          // 3x3 宫格粗边框 —— 对齐资料 strokeWeight(4)
          if (row >= 0 && Math.floor(r / 3) === Math.floor(row / 3) && Math.floor(c / 3) === Math.floor(col / 3)) {
            p.noFill(); p.strokeWeight(4)
            p.rect(LEFT + Math.floor(c / 3) * CELL * 3, TOP + Math.floor(r / 3) * CELL * 3, CELL * 3, CELL * 3)
            p.strokeWeight(1)
          }
          if (board[r][c] !== 0) {
            p.fill('black'); p.noStroke()
            p.textSize(CELL * 0.5)
            p.text(board[r][c], x + CELL / 2, y + CELL / 2 + 6)
          }
        }
      }
      // 冲突格高亮 —— 对齐资料 fill('rgba(255,0,0,.2)')
      if (num !== 0 && row >= 0) {
        for (let r = 0; r < sz; r++) {
          for (let c = 0; c < sz; c++) {
            if (board[r][c] === num && (r !== row || c !== col)) {
              const sameRow = r === row
              const sameCol = c === col
              const sameBox = Math.floor(r / 3) === Math.floor(row / 3) && Math.floor(c / 3) === Math.floor(col / 3)
              if (sameRow || sameCol || sameBox) {
                p.fill('rgba(255,0,0,.2)'); p.noStroke()
                p.rect(LEFT + c * CELL, TOP + r * CELL, CELL, CELL)
              }
            }
          }
        }
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, LEFT, TOP - 10)
      }
    }
    mod.solveSudoku(drawInstance.value, null, frameRenderer)
    playFromStart()
  }

  // ========== 树类LeetCode ==========
  // 树类 LeetCode 题：按 key 路由到 98/101/226/1008（验证BST/对称/翻转/前序构造）
  async function treeLeetCodeOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? params.data : [5, 1, 4, null, null, 3, 6]
    const ak = algorithmKey.value
    const modMap = {
      leetcode_98: { path: () => import('@/algorithms/leetcode/isvalidbst98.js'), fn: 'isValidBST' },
      leetcode_101: { path: () => import('@/algorithms/leetcode/issymmetric101.js'), fn: 'isSymmetric' },
      leetcode_226: { path: () => import('@/algorithms/leetcode/inverttree226.js'), fn: 'invertTree' },
      leetcode_1008: { path: () => import('@/algorithms/leetcode/bstfrompreorder1008.js'), fn: 'bstFromPreorder' }
    }
    const entry = modMap[ak]
    if (!entry) return
    const mod = await entry.path()
    prepareDraw()
    // 对齐资料 tree_binary_search.html: startY = DIAMETER/2 + 4
    const lcDiameter = currentParams.value.DIAMETER || 25
    const frameRenderer = ({ cloned, msg, done }) => {
      const p = P5
      if (cloned) drawStandardTree(p, cloned, currentParams.value, { textYOffset: 4, startY: lcDiameter / 2 + 4 })
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, 20, 20)
      }
    }
    mod[entry.fn](drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 动态规划（二维 DP 表通用渲染器） ==========
  function dp2DFrameRenderer(p, RECT_WIDTH, RECT_HEIGHT) {
    return ({ cloned: c }) => {
      const { dp, i, j, prevI, prevJ, fromUp, fromLeft, msg, done } = c
      if (!dp) return
      const rows = dp.length
      const cols = dp[0].length
      const cellW = RECT_WIDTH
      const cellH = RECT_HEIGHT
      const LEFT = (p.width - cols * cellW) / 2
      const TOP = Math.max(60, (p.height - rows * cellH) / 2)
      const highlightCells = []
      if (prevI >= 0 && prevJ >= 0) highlightCells.push({ r: prevI, c: prevJ })
      if (fromUp && i > 0) highlightCells.push({ r: i - 1, c: j })
      if (fromLeft && j > 0) highlightCells.push({ r: i, c: j - 1 })
      p.fill('black'); p.noStroke(); p.textSize(10)
      for (let c2 = 0; c2 < cols; c2++) p.text(c2, LEFT + c2 * cellW + cellW / 2, TOP - 8)
      for (let r = 0; r < rows; r++) {
        p.fill('black'); p.noStroke(); p.textSize(10)
        p.text(r, LEFT - 14, TOP + r * cellH + cellH / 2 + 4)
        for (let c2 = 0; c2 < cols; c2++) {
          const x = LEFT + c2 * cellW
          const y = TOP + r * cellH
          let color = '#fff'
          if (r < i || (r === i && c2 <= j)) color = 'rgba(105,195,181,0.15)'
          if (highlightCells.some(hc => hc.r === r && hc.c === c2)) color = '#67cdcc'
          if (r === i && c2 === j) color = '#f08d49'
          p.fill(color); p.stroke(0)
          p.rect(x, y, cellW, cellH)
          p.fill('black'); p.noStroke(); p.textSize(10)
          const val = dp[r][c2]
          p.text(val === Infinity ? '∞' : (val === -Infinity ? '-∞' : val), x + cellW / 2, y + cellH / 2 + 4)
        }
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, LEFT, TOP + rows * cellH + 20)
      }
    }
  }

  // 一维 DP 数组渲染器（零钱兑换）
  function dp1DFrameRenderer(p, RECT_WIDTH, RECT_HEIGHT) {
    return ({ cloned: c }) => {
      const { dp, coins, i, prev, msg, done } = c
      if (!dp) return
      const cellW = RECT_WIDTH
      const cellH = RECT_HEIGHT
      const LEFT = (p.width - dp.length * cellW) / 2
      const TOP = Math.max(80, (p.height - cellH) / 2)
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('coins: [' + coins.join(', ') + ']', LEFT, 45)
      for (let k = 0; k < dp.length; k++) {
        const x = LEFT + k * cellW
        let color = '#fff'
        if (k < i) color = 'rgba(105,195,181,0.15)'
        if (k === prev) color = '#67cdcc'
        if (k === i) color = '#f08d49'
        p.fill(color); p.stroke(0)
        p.rect(x, TOP, cellW, cellH)
        p.fill('black'); p.noStroke(); p.textSize(10)
        p.text(dp[k] === Infinity ? '∞' : dp[k], x + cellW / 2, TOP + cellH / 2 + 4)
        p.fill('#cc99cd'); p.textSize(9)
        p.text(k, x + cellW / 2, TOP + cellH + 12)
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, LEFT, TOP + cellH + 30)
      }
    }
  }

  // ========== 0-1背包 ==========
  // 0-1背包：二维 DP 表，每个物品选或不选
  async function knapsack01Op() {
    if (!P5) return
    const params = currentParams.value
    const weights = Array.isArray(params.weights) ? [...params.weights] : [2, 3, 4, 5]
    const values = Array.isArray(params.values) ? [...params.values] : [3, 4, 5, 6]
    const capacity = params.capacity || 8
    const mod = await import('@/algorithms/dp/knapsack01.js')
    prepareDraw()
    const frameRenderer = dp2DFrameRenderer(P5, 40, 24)
    mod.knapsack01(drawInstance.value, weights, values, capacity, frameRenderer)
    playFromStart()
  }

  // ========== 完全背包 ==========
  // 完全背包：二维 DP 表，每个物品可选多次
  async function knapsackCompleteOp() {
    if (!P5) return
    const params = currentParams.value
    const weights = Array.isArray(params.weights) ? [...params.weights] : [2, 3, 4, 5]
    const values = Array.isArray(params.values) ? [...params.values] : [3, 4, 5, 6]
    const capacity = params.capacity || 8
    const mod = await import('@/algorithms/dp/knapsackcomplete.js')
    prepareDraw()
    const frameRenderer = dp2DFrameRenderer(P5, 40, 24)
    mod.knapsackComplete(drawInstance.value, weights, values, capacity, frameRenderer)
    playFromStart()
  }

  // ========== 零钱兑换 ==========
  // 零钱兑换：一维 DP 求最少硬币数
  async function coinChangeOp() {
    if (!P5) return
    const params = currentParams.value
    const coins = Array.isArray(params.coins) ? [...params.coins] : [1, 2, 5]
    const amount = params.amount || 11
    const mod = await import('@/algorithms/leetcode/coinchange322.js')
    prepareDraw()
    const frameRenderer = dp1DFrameRenderer(P5, 40, 24)
    mod.coinChange(drawInstance.value, coins, amount, frameRenderer)
    playFromStart()
  }

  // ========== 零钱兑换 II ==========
  // 零钱兑换II：一维 DP 求组合数
  async function coinChange518Op() {
    if (!P5) return
    const params = currentParams.value
    const coins = Array.isArray(params.coins) ? [...params.coins] : [1, 2, 5]
    const amount = params.amount || 5
    const mod = await import('@/algorithms/leetcode/coinchange518.js')
    prepareDraw()
    const frameRenderer = dp2DFrameRenderer(P5, 40, 24)
    mod.coinChange518(drawInstance.value, coins, amount, frameRenderer)
    playFromStart()
  }

  // ========== 不同路径 ==========
  // 不同路径：二维 DP 表从左上到右下的路径数
  async function uniquePathsOp() {
    if (!P5) return
    const params = currentParams.value
    const m = params.m || 3
    const n = params.n || 7
    const mod = await import('@/algorithms/leetcode/uniquepaths62.js')
    prepareDraw()
    const frameRenderer = dp2DFrameRenderer(P5, 40, 24)
    mod.uniquePaths(drawInstance.value, m, n, frameRenderer)
    playFromStart()
  }

  // ========== 并查集 ==========
  // 并查集操作：union/find/connected/reset（含 parent 数组+森林双视图）
  async function unionFindOp(op) {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 10
    const mod = await import('@/algorithms/graph/unionfind.js')
    const RECT_WIDTH = 40, RECT_HEIGHT = 30
    const fr = ({ cloned: c }) => {
      const { uf, op: opName, x, y, path, msg } = c
      if (!uf) return
      const p = P5
      const { parent, n: ufN } = uf
      p.fill('black'); p.noStroke(); p.textSize(13)
      p.text(msg || '', 20, 25)
      const LEFT = (p.width - ufN * RECT_WIDTH) / 2
      const TOP = 60
      p.fill('black'); p.textSize(11)
      p.text('parent', LEFT, TOP - 8)
      for (let k = 0; k < ufN; k++) {
        const x2 = LEFT + k * RECT_WIDTH
        let color = '#fff'
        if (k === x || k === y) color = '#f08d49'
        if (path && path.includes(k)) color = '#cc99cd'
        if (parent[k] === k) color = 'rgba(105,195,181,0.3)'
        p.fill(color); p.stroke(0)
        p.rect(x2, TOP, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text(parent[k], x2 + RECT_WIDTH / 2, TOP + RECT_HEIGHT / 2 + 4)
        p.fill('#cc99cd'); p.textSize(9)
        p.text(k, x2 + RECT_WIDTH / 2, TOP + RECT_HEIGHT + 12)
      }
      const forestTop = TOP + RECT_HEIGHT + 50
      const children = {}
      for (let k = 0; k < ufN; k++) {
        const root = parent[k]
        if (!children[root]) children[root] = []
        if (root !== k) children[root].push(k)
      }
      const roots = []
      for (let k = 0; k < ufN; k++) if (parent[k] === k) roots.push(k)
      const DIAMETER = 22
      const rootSpacing = 90
      const forestStartX = p.width / 2 - (roots.length - 1) * rootSpacing / 2
      function drawNode(node, x, y) {
        const kids = children[node] || []
        for (let ki = 0; ki < kids.length; ki++) {
          const child = kids[ki]
          const cx = x + (ki - (kids.length - 1) / 2) * 28
          const cy = y + 36
          p.stroke(0); p.line(x, y, cx, cy)
          drawNode(child, cx, cy)
        }
        let color = '#67cdcc'
        if (node === x || node === y) color = '#f08d49'
        if (path && path.includes(node)) color = '#cc99cd'
        p.fill(color); p.stroke(0)
        p.circle(x, y, DIAMETER)
        p.fill('white'); p.noStroke(); p.textSize(10)
        p.text(node, x, y + 4)
      }
      roots.forEach((root, ri) => {
        drawNode(root, forestStartX + ri * rootSpacing, forestTop)
      })
    }
    if (!ufInstance || op === 'reset') {
      prepareDraw()
      ufInstance = mod.unionFindInit(drawInstance.value, n, fr)
      drawInstance.value.goTo(drawInstance.value.totalFrames - 1)
      return
    }
    prepareDraw()
    const x = Number(ufX.value) || 0
    const y = Number(ufY.value) || 0
    if (op === 'union') mod.unionFindUnion(drawInstance.value, ufInstance, x, y, fr)
    else if (op === 'find') mod.unionFindFind(drawInstance.value, ufInstance, x, fr)
    else if (op === 'connected') mod.unionFindConnected(drawInstance.value, ufInstance, x, y, fr)
    playFromStart()
  }

  // ========== 汉诺塔 ==========
  // 汉诺塔：递归将 n 个圆盘从源柱移到目标柱
  async function hanoiOp() {
    if (!P5) return
    const params = currentParams.value
    const n = params.n || 3
    const mod = await import('@/algorithms/other/hanoi.js')
    prepareDraw()
    const RECT_HEIGHT = 20
    const fr = ({ cloned: c }) => {
      const { towers, from, to, disk, msg, done, moveCount } = c
      if (!towers) return
      const p = P5
      const towerWidth = p.width / 3
      const baseY = p.height - 40
      for (let t = 0; t < 3; t++) {
        const centerX = towerWidth * (t + 0.5)
        p.stroke(0); p.strokeWeight(2)
        p.line(centerX, baseY, centerX, baseY - 180)
        p.strokeWeight(1)
        p.fill('#ccc'); p.stroke(0)
        p.rect(centerX - 80, baseY, 160, 10)
        p.fill('black'); p.noStroke(); p.textSize(14)
        p.text(['A', 'B', 'C'][t], centerX, baseY + 25)
        const stack = towers[t]
        for (let d = 0; d < stack.length; d++) {
          const diskSize = stack[d]
          const w = diskSize * 20
          const x = centerX - w / 2
          const y = baseY - 10 - (d + 1) * RECT_HEIGHT
          let color = '#67cdcc'
          if (t === from && d === stack.length - 1 && disk === diskSize) color = '#f08d49'
          if (t === to && d === stack.length - 1 && disk === diskSize) color = '#00FF99'
          p.fill(color); p.stroke(0)
          p.rect(x, y, w, RECT_HEIGHT)
          p.fill('white'); p.noStroke(); p.textSize(11)
          p.text(diskSize, centerX, y + RECT_HEIGHT / 2 + 4)
        }
      }
      p.fill(done ? '#00FF99' : 'black'); p.noStroke(); p.textSize(13)
      p.text(msg, 20, 25)
      if (moveCount > 0) {
        p.fill('black'); p.textSize(11)
        p.text('步数: ' + moveCount, 20, 45)
      }
    }
    mod.hanoi(drawInstance.value, n, fr)
    playFromStart()
  }

  // ========== 有效的括号 ==========
  // 有效的括号：栈匹配三种括号对
  async function validParenthesesOp() {
    if (!P5) return
    const params = currentParams.value
    const s = params.myString || '()[]{}'
    const mod = await import('@/algorithms/leetcode/validparentheses20.js')
    prepareDraw()
    const RECT_WIDTH = 30, RECT_HEIGHT = 30
    const fr = ({ cloned: c }) => {
      const { stack, s: str, i, ch, msg, done, valid } = c
      if (!str) return
      const p = P5
      const strLeft = (p.width - str.length * RECT_WIDTH) / 2
      const strY = 60
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('字符串', strLeft, strY - 10)
      for (let k = 0; k < str.length; k++) {
        const x = strLeft + k * RECT_WIDTH
        let color = '#fff'
        if (k === i) color = '#f08d49'
        else if (k < i) color = 'rgba(105,195,181,0.2)'
        p.fill(color); p.stroke(0)
        p.rect(x, strY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(14)
        p.text(str[k], x + RECT_WIDTH / 2, strY + RECT_HEIGHT / 2 + 5)
      }
      const stackX = p.width / 2
      const stackBaseY = p.height - 60
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('栈', stackX - 40, stackBaseY + 5)
      p.stroke(0); p.line(stackX - RECT_WIDTH / 2, stackBaseY + 10, stackX + RECT_WIDTH / 2, stackBaseY + 10)
      for (let k = 0; k < stack.length; k++) {
        const y = stackBaseY - (k + 1) * RECT_HEIGHT
        p.fill('#67cdcc'); p.stroke(0)
        p.rect(stackX - RECT_WIDTH / 2, y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('white'); p.noStroke(); p.textSize(14)
        p.text(stack[k], stackX, y + RECT_HEIGHT / 2 + 5)
      }
      p.fill(done ? (valid ? '#00FF99' : '#ff371c') : 'black'); p.textSize(13)
      p.text(msg, 20, 30)
    }
    mod.isValid(drawInstance.value, s, fr)
    playFromStart()
  }

  // ========== 二叉树最大深度 ==========
  // 二叉树最大深度：递归求左右子树最大深度+1
  async function maxDepthOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? params.data : [3, 9, 20, null, null, 15, 7]
    const mod = await import('@/algorithms/leetcode/maxdepth104.js')
    prepareDraw()
    // 对齐资料 tree_binary_search.html: startY = DIAMETER/2 + 4
    const lcDiameter = params.DIAMETER || 25
    const frameRenderer = ({ cloned, msg, done, maxDepth }) => {
      const p = P5
      if (cloned) drawStandardTree(p, cloned, currentParams.value, { textYOffset: 4, startY: lcDiameter / 2 + 4 })
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, 20, 20)
      }
      if (maxDepth !== undefined) {
        p.fill('#00FF99'); p.textSize(13)
        p.text('最大深度: ' + maxDepth, 20, 40)
      }
    }
    mod.maxDepth(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 反转链表 ==========
  // 反转链表：三指针迭代翻转
  async function reverseListOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? params.data : [1, 2, 3, 4, 5]
    const mod = await import('@/algorithms/leetcode/reverselist206.js')
    const head = mod.createList(data)
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, NEXT_WIDTH = params.NEXT_WIDTH || 12, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned, prev, curr, next, msg, done }) => {
      const p = P5
      const UNIT = RECT_WIDTH + NEXT_WIDTH + RECT_WIDTH
      const totalWidth = Math.max(1, cloned.length) * UNIT
      const LEFT = (p.width - totalWidth) / 2
      const Y = p.height / 2 - RECT_HEIGHT / 2
      // 链表节点
      for (let i = 0; i < cloned.length; i++) {
        const x = LEFT + i * UNIT
        const isCurr = curr && cloned[i] && cloned[i].value === curr.value
        const isPrev = prev && cloned[i] && cloned[i].value === prev.value
        const isNext = next && cloned[i] && cloned[i].value === next.value
        let color = '#67cdcc'
        if (isCurr) color = '#f08d49'
        else if (isPrev) color = '#cc99cd'
        else if (isNext) color = '#cc99cd'
        if (done) color = '#00FF99'
        p.fill(color); p.stroke(0)
        p.rect(x, Y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(cloned[i].value, x + RECT_WIDTH / 2, Y + RECT_HEIGHT / 2 + 4)
        // next 指针矩形
        p.fill('#cc99cd'); p.stroke(0)
        p.rect(x + RECT_WIDTH, Y, NEXT_WIDTH, RECT_HEIGHT)
        // 箭头
        if (i < cloned.length - 1) {
          p.stroke('black'); p.strokeWeight(1)
          p.line(x + RECT_WIDTH + NEXT_WIDTH, Y + RECT_HEIGHT / 2, x + UNIT, Y + RECT_HEIGHT / 2)
        } else {
          p.fill('black'); p.noStroke(); p.textSize(10)
          p.text('null', x + RECT_WIDTH + NEXT_WIDTH + 4, Y + RECT_HEIGHT / 2 + 4)
        }
        // 指针标注
        if (isCurr) { p.fill('#f08d49'); p.noStroke(); p.textSize(11); p.text('curr', x + RECT_WIDTH / 2, Y - 8) }
        if (isPrev) { p.fill('#cc99cd'); p.noStroke(); p.textSize(11); p.text('prev', x + RECT_WIDTH / 2, Y - 8) }
        if (isNext) { p.fill('#cc99cd'); p.noStroke(); p.textSize(11); p.text('next', x + RECT_WIDTH / 2, Y + RECT_HEIGHT + 14) }
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 30)
      }
    }
    mod.reverseList(drawInstance.value, head, frameRenderer)
    playFromStart()
  }

  // ========== 合并有序链表 ==========
  // 合并有序链表：双指针逐节点比较拼接
  async function mergeListOp() {
    if (!P5) return
    const params = currentParams.value
    const data1 = Array.isArray(params.data) ? params.data : [1, 2, 4]
    const data2 = Array.isArray(params.data2) ? params.data2 : [1, 3, 4]
    const mod = await import('@/algorithms/leetcode/mergelist21.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, NEXT_WIDTH = params.NEXT_WIDTH || 12, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned, cloned2, merged, p1, p2, msg, done }) => {
      const p = P5
      const UNIT = RECT_WIDTH + NEXT_WIDTH + RECT_WIDTH
      const maxLen = Math.max(cloned.length, cloned2.length, merged.length, 1)
      const totalWidth = maxLen * UNIT
      const LEFT = (p.width - totalWidth) / 2
      function drawList(nodes, y, label, highlightVal, color) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text(label, LEFT - 60, y + RECT_HEIGHT / 2 + 4)
        for (let i = 0; i < nodes.length; i++) {
          const x = LEFT + i * UNIT
          const isHl = highlightVal != null && nodes[i].value === highlightVal
          p.fill(isHl ? '#f08d49' : color); p.stroke(0)
          p.rect(x, y, RECT_WIDTH, RECT_HEIGHT)
          p.fill('#fff'); p.noStroke(); p.textSize(12)
          p.text(nodes[i].value, x + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 4)
          p.fill('#cc99cd'); p.stroke(0)
          p.rect(x + RECT_WIDTH, y, NEXT_WIDTH, RECT_HEIGHT)
          if (i < nodes.length - 1) {
            p.stroke('black'); p.strokeWeight(1)
            p.line(x + RECT_WIDTH + NEXT_WIDTH, y + RECT_HEIGHT / 2, x + UNIT, y + RECT_HEIGHT / 2)
          }
        }
        if (nodes.length === 0) {
          p.fill('black'); p.noStroke(); p.textSize(11)
          p.text('(空)', LEFT, y + RECT_HEIGHT / 2 + 4)
        }
      }
      const rowGap = RECT_HEIGHT + 40
      const baseY = (p.height - rowGap * 2) / 2
      drawList(cloned, baseY, 'list1', p1 ? p1.value : null, '#67cdcc')
      drawList(cloned2, baseY + rowGap, 'list2', p2 ? p2.value : null, '#67cdcc')
      drawList(merged, baseY + rowGap * 2, 'merged', null, '#00FF99')
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 30)
      }
    }
    mod.mergeTwoLists(drawInstance.value, data1, data2, frameRenderer)
    playFromStart()
  }

  // ========== 环形链表 ==========
  // 环形链表检测：快慢指针判断是否有环
  async function cycleListOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? params.data : [3, 2, 0, -4]
    const cycleEntry = params.cycleEntry ?? 1
    const mod = await import('@/algorithms/leetcode/cyclelist141.js')
    const head = mod.createCycleList(data, cycleEntry)
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, NEXT_WIDTH = params.NEXT_WIDTH || 12, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned, slow, fast, msg, done, hasCycle }) => {
      const p = P5
      const nodes = cloned.nodes || []
      const UNIT = RECT_WIDTH + NEXT_WIDTH + RECT_WIDTH
      const totalWidth = Math.max(1, nodes.length) * UNIT
      const LEFT = (p.width - totalWidth) / 2
      const Y = p.height / 2 - RECT_HEIGHT / 2
      for (let i = 0; i < nodes.length; i++) {
        const x = LEFT + i * UNIT
        const isSlow = slow && nodes[i].value === slow.value
        const isFast = fast && nodes[i].value === fast.value
        let color = '#67cdcc'
        if (isSlow && isFast) color = '#f08d49'
        else if (isSlow) color = '#00FF99'
        else if (isFast) color = '#ff371c'
        if (done && hasCycle && isSlow) color = '#f08d49'
        p.fill(color); p.stroke(0)
        p.rect(x, Y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(nodes[i].value, x + RECT_WIDTH / 2, Y + RECT_HEIGHT / 2 + 4)
        p.fill('#cc99cd'); p.stroke(0)
        p.rect(x + RECT_WIDTH, Y, NEXT_WIDTH, RECT_HEIGHT)
        // 箭头
        if (i < nodes.length - 1) {
          p.stroke('black'); p.strokeWeight(1)
          p.line(x + RECT_WIDTH + NEXT_WIDTH, Y + RECT_HEIGHT / 2, x + UNIT, Y + RECT_HEIGHT / 2)
        } else if (cloned.cycleEntry >= 0) {
          // 环回箭头：从最后一个节点指向 cycleEntry 节点
          p.stroke('#ff371c'); p.strokeWeight(1)
          const targetX = LEFT + cloned.cycleEntry * UNIT + RECT_WIDTH / 2
          p.line(x + RECT_WIDTH + NEXT_WIDTH / 2, Y, targetX, Y - 20)
          p.line(targetX, Y - 20, targetX, Y)
          p.noStroke(); p.fill('#ff371c'); p.textSize(10)
          p.text('环', (x + targetX) / 2, Y - 24)
        }
        if (isSlow) { p.fill('#00FF99'); p.noStroke(); p.textSize(11); p.text('slow', x + RECT_WIDTH / 2, Y - 8) }
        if (isFast) { p.fill('#ff371c'); p.noStroke(); p.textSize(11); p.text('fast', x + RECT_WIDTH / 2, Y + RECT_HEIGHT + 14) }
      }
      if (msg) {
        p.fill(done ? (hasCycle ? '#f08d49' : '#00FF99') : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 30)
      }
    }
    mod.hasCycle(drawInstance.value, head, frameRenderer)
    playFromStart()
  }

  // ========== 双栈模拟队列 ==========
  // 双栈模拟队列：push 入 inStack，pop 时倒入 outStack
  async function stackQueueOp() {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/stackqueue232.js')
    prepareDraw()
    const RECT_WIDTH = currentParams.value?.RECT_WIDTH || 40, RECT_HEIGHT = currentParams.value?.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned, msg, done, action }) => {
      const p = P5
      const { inStack, outStack } = cloned
      const maxLen = Math.max(inStack.length, outStack.length, 1)
      const totalWidth = 2 * RECT_WIDTH + 80
      const LEFT = (p.width - totalWidth) / 2
      const baseY = p.height - 60
      function drawStack(stack, x, label, color) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text(label, x + RECT_WIDTH / 2, baseY + 20)
        p.stroke(0); p.noFill()
        p.rect(x, baseY - maxLen * RECT_HEIGHT, RECT_WIDTH, maxLen * RECT_HEIGHT)
        for (let i = 0; i < stack.length; i++) {
          const y = baseY - (i + 1) * RECT_HEIGHT
          p.fill(color); p.stroke(0)
          p.rect(x, y, RECT_WIDTH, RECT_HEIGHT)
          p.fill('#fff'); p.noStroke(); p.textSize(12)
          p.text(stack[i], x + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 4)
        }
      }
      drawStack(inStack, LEFT, 'inStack', '#67cdcc')
      drawStack(outStack, LEFT + RECT_WIDTH + 80, 'outStack', '#f08d49')
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 30)
      }
    }
    mod.stackQueueDemo(drawInstance.value, frameRenderer)
    playFromStart()
  }

  // ========== 单队列模拟栈 ==========
  // 单队列模拟栈：push 后循环 n-1 次把队首移到队尾
  async function queueStackOp() {
    if (!P5) return
    const mod = await import('@/algorithms/leetcode/queuestack225.js')
    prepareDraw()
    const RECT_WIDTH = currentParams.value?.RECT_WIDTH || 40, RECT_HEIGHT = currentParams.value?.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned, msg, done, action }) => {
      const p = P5
      const { queue } = cloned
      const totalWidth = Math.max(1, queue.length) * RECT_WIDTH
      const LEFT = (p.width - totalWidth) / 2
      const Y = p.height / 2 - RECT_HEIGHT / 2
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('queue (队头=栈顶)', p.width / 2, Y - 16)
      // 队列方框
      p.noFill(); p.stroke(0)
      p.rect(LEFT, Y, Math.max(RECT_WIDTH, totalWidth), RECT_HEIGHT)
      for (let i = 0; i < queue.length; i++) {
        const x = LEFT + i * RECT_WIDTH
        const isHead = i === 0
        p.fill(isHead ? '#f08d49' : '#67cdcc'); p.stroke(0)
        p.rect(x, Y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(queue[i], x + RECT_WIDTH / 2, Y + RECT_HEIGHT / 2 + 4)
      }
      if (queue.length > 0) {
        p.fill('#f08d49'); p.noStroke(); p.textSize(11)
        p.text('队头/栈顶', LEFT, Y + RECT_HEIGHT + 14)
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 30)
      }
    }
    mod.queueStackDemo(drawInstance.value, frameRenderer)
    playFromStart()
  }

  // ========== 前序中序构造二叉树 ==========
  // 前序+中序构造二叉树：前序定位根，中序划分左右子树
  async function buildTreeOp() {
    if (!P5) return
    const params = currentParams.value
    const preorder = Array.isArray(params.data) ? params.data : [3, 9, 20, 15, 7]
    const inorder = Array.isArray(params.inorder) ? params.inorder : [9, 3, 15, 20, 7]
    const mod = await import('@/algorithms/leetcode/buildtree105.js')
    prepareDraw()
    const RECT_WIDTH = 28, RECT_HEIGHT = 20
    // 对齐资料 tree_binary_search.html: startY = DIAMETER/2 + 4
    const lcDiameter = params.DIAMETER || 25
    const frameRenderer = ({ cloned, preorder: pre, inorder: ino, preIdx, inStart, inEnd, inIdx, highlightPre, highlightIn, msg, done }) => {
      const p = P5
      if (cloned) drawStandardTree(p, cloned, currentParams.value, { textYOffset: 4, startY: lcDiameter / 2 + 4 })
      // 顶部 preorder 数组
      const preLeft = (p.width - pre.length * RECT_WIDTH) / 2
      const preY = 20
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('preorder', preLeft - 50, preY + RECT_HEIGHT / 2 + 4)
      for (let i = 0; i < pre.length; i++) {
        const x = preLeft + i * RECT_WIDTH
        p.fill(highlightPre === i ? '#f08d49' : (preIdx !== undefined && i < preIdx ? '#00FF99' : '#fff'))
        p.stroke(0); p.rect(x, preY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text(pre[i], x + RECT_WIDTH / 2, preY + RECT_HEIGHT / 2 + 4)
      }
      // 下方 inorder 数组
      const inLeft = (p.width - ino.length * RECT_WIDTH) / 2
      const inY = preY + RECT_HEIGHT + 20
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('inorder', inLeft - 50, inY + RECT_HEIGHT / 2 + 4)
      for (let i = 0; i < ino.length; i++) {
        const x = inLeft + i * RECT_WIDTH
        let color = '#fff'
        if (inStart !== undefined && inEnd !== undefined && (i < inStart || i > inEnd)) color = '#ccc'
        if (highlightIn === i) color = '#f08d49'
        p.fill(color); p.stroke(0)
        p.rect(x, inY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text(ino[i], x + RECT_WIDTH / 2, inY + RECT_HEIGHT / 2 + 4)
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, p.width / 2, inY + RECT_HEIGHT + 20)
      }
    }
    mod.buildTree(drawInstance.value, preorder, inorder, frameRenderer)
    playFromStart()
  }

  // ========== 二叉树最小深度 ==========
  // 二叉树最小深度：递归求左右子树最小深度+1（注意空子树不计数）
  async function minDepthOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? params.data : [3, 9, 20, null, null, 15, 7]
    const mod = await import('@/algorithms/leetcode/mindepth111.js')
    prepareDraw()
    // 对齐资料 tree_binary_search.html: startY = DIAMETER/2 + 4
    const lcDiameter = params.DIAMETER || 25
    const frameRenderer = ({ cloned, msg, done, minDepth, currentDepth }) => {
      const p = P5
      if (cloned) drawStandardTree(p, cloned, currentParams.value, { textYOffset: 4, startY: lcDiameter / 2 + 4 })
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(12)
        p.text(msg, 20, 20)
      }
      if (minDepth !== undefined) {
        p.fill('#00FF99'); p.textSize(13)
        p.text('最小深度: ' + (minDepth === Infinity ? '∞' : minDepth), 20, 40)
      }
      if (currentDepth !== undefined) {
        p.fill('#f08d49'); p.textSize(12)
        p.text('当前深度: ' + currentDepth, 20, 60)
      }
    }
    mod.minDepth(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 计数排序 ==========
  // 计数排序：统计各值出现次数后累加定位
  async function countingSortOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [5, 2, 8, 1, 9, 3]
    const mod = await import('@/algorithms/sort/counting.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 30, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned: c }) => {
      const p = P5
      const { array, count, output, phase, msg, currentIdx, countIdx, outputIdx, done } = c
      const cellW = RECT_WIDTH, cellH = RECT_HEIGHT
      // 三行：array, count, output
      const maxLen = Math.max(array.length, count.length, output.length)
      const totalWidth = maxLen * cellW
      const LEFT = (p.width - totalWidth) / 2
      const rowGap = cellH + 30
      const baseY = (p.height - rowGap * 2) / 2 + 20
      function drawRow(arr, y, label, hlIdx, defaultColor, hlColor, showNull) {
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text(label, LEFT - 50, y + cellH / 2 + 4)
        for (let i = 0; i < arr.length; i++) {
          const x = LEFT + i * cellW
          const isHl = hlIdx === i
          p.fill(isHl ? hlColor : defaultColor); p.stroke(0)
          p.rect(x, y, cellW, cellH)
          p.fill('#fff'); p.noStroke(); p.textSize(11)
          if (arr[i] !== null && arr[i] !== undefined) p.text(arr[i], x + cellW / 2, y + cellH / 2 + 4)
        }
      }
      drawRow(array, baseY, 'array', currentIdx, '#67cdcc', '#f08d49')
      // count 行：索引偏移 min
      const countLeft = (p.width - count.length * cellW) / 2
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('count', countLeft - 50, baseY + rowGap + cellH / 2 + 4)
      for (let i = 0; i < count.length; i++) {
        const x = countLeft + i * cellW
        const isHl = countIdx === i
        p.fill(isHl ? '#f08d49' : '#cc99cd'); p.stroke(0)
        p.rect(x, baseY + rowGap, cellW, cellH)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text(count[i], x + cellW / 2, baseY + rowGap + cellH / 2 + 4)
        p.fill('#666'); p.textSize(9)
        p.text(i + (c.min || 0), x + cellW / 2, baseY + rowGap + cellH + 12)
      }
      drawRow(output, baseY + rowGap * 2, 'output', outputIdx, '#fff', '#f08d49', true)
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, 20)
      }
    }
    mod.countingSort(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 桶排序 ==========
  // 桶排序：分桶后桶内排序再合并
  async function bucketSortOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]
    const mod = await import('@/algorithms/sort/bucket.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 60, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned: c }) => {
      const p = P5
      const { array, buckets, output, numBuckets, phase, msg, currentIdx, bucketIdx, outputIdx, done } = c
      const cellW = RECT_WIDTH, cellH = RECT_HEIGHT
      // 顶部 array
      const arrLeft = (p.width - array.length * cellW) / 2
      const arrY = 30
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('array', arrLeft - 40, arrY + cellH / 2 + 4)
      for (let i = 0; i < array.length; i++) {
        const x = arrLeft + i * cellW
        p.fill(currentIdx === i ? '#f08d49' : '#67cdcc'); p.stroke(0)
        p.rect(x, arrY, cellW, cellH)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text(array[i], x + cellW / 2, arrY + cellH / 2 + 4)
      }
      // 中间 buckets（5个桶，垂直排列）
      const bkY = arrY + cellH + 30
      const bkCellW = 40, bkCellH = 18
      const maxBucketLen = Math.max(1, ...buckets.map(b => b.length))
      const bkTotalWidth = maxBucketLen * bkCellW
      const bkLeft = (p.width - bkTotalWidth) / 2
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('buckets', bkLeft - 50, bkY + 10)
      for (let bi = 0; bi < buckets.length; bi++) {
        const y = bkY + bi * (bkCellH + 4)
        p.fill('black'); p.noStroke(); p.textSize(10)
        p.text('桶' + bi, bkLeft - 30, y + bkCellH / 2 + 3)
        p.noFill(); p.stroke(0)
        p.rect(bkLeft, y, Math.max(bkCellW, buckets[bi].length * bkCellW), bkCellH)
        for (let i = 0; i < buckets[bi].length; i++) {
          const x = bkLeft + i * bkCellW
          const isHl = bucketIdx === bi && currentIdx === i
          p.fill(isHl ? '#f08d49' : '#cc99cd'); p.stroke(0)
          p.rect(x, y, bkCellW, bkCellH)
          p.fill('#fff'); p.noStroke(); p.textSize(10)
          p.text(buckets[bi][i], x + bkCellW / 2, y + bkCellH / 2 + 3)
        }
      }
      // 底部 output
      if (output && output.length > 0) {
        const outY = bkY + buckets.length * (bkCellH + 4) + 30
        const outLeft = (p.width - output.length * cellW) / 2
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text('output', outLeft - 40, outY + cellH / 2 + 4)
        for (let i = 0; i < output.length; i++) {
          const x = outLeft + i * cellW
          p.fill(outputIdx === i ? '#f08d49' : '#00FF99'); p.stroke(0)
          p.rect(x, outY, cellW, cellH)
          p.fill('#fff'); p.noStroke(); p.textSize(11)
          p.text(output[i], x + cellW / 2, outY + cellH / 2 + 4)
        }
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, p.height - 20)
      }
    }
    mod.bucketSort(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 基数排序 ==========
  // 基数排序：按位（个/十/百...）依次进行计数排序
  async function radixSortOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : [170, 45, 75, 90, 802, 24, 2, 66]
    const mod = await import('@/algorithms/sort/radix.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 50, RECT_HEIGHT = params.RECT_HEIGHT || 24
    const frameRenderer = ({ cloned: c }) => {
      const p = P5
      const { array, buckets, phase, digit, maxDigits, divisor, msg, currentIdx, bucketIdx, outputIdx, done } = c
      const cellW = RECT_WIDTH, cellH = RECT_HEIGHT
      // 顶部 array
      const arrLeft = (p.width - array.length * cellW) / 2
      const arrY = 20
      p.fill('black'); p.noStroke(); p.textSize(11)
      p.text('array', arrLeft - 40, arrY + cellH / 2 + 4)
      for (let i = 0; i < array.length; i++) {
        const x = arrLeft + i * cellW
        p.fill(currentIdx === i ? '#f08d49' : (outputIdx === i ? '#00FF99' : '#67cdcc')); p.stroke(0)
        p.rect(x, arrY, cellW, cellH)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text(array[i], x + cellW / 2, arrY + cellH / 2 + 4)
      }
      // 中间 10 个桶（0-9）垂直排列
      if (buckets && buckets.length > 0) {
        const bkY = arrY + cellH + 30
        const bkCellW = 40, bkCellH = 18
        const maxBucketLen = Math.max(1, ...buckets.map(b => b.length))
        const bkTotalWidth = maxBucketLen * bkCellW
        const bkLeft = (p.width - bkTotalWidth) / 2
        p.fill('black'); p.noStroke(); p.textSize(11)
        p.text('buckets (0-9)', bkLeft - 70, bkY + 10)
        for (let bi = 0; bi < buckets.length; bi++) {
          const y = bkY + bi * (bkCellH + 4)
          p.fill('black'); p.noStroke(); p.textSize(10)
          p.text(bi, bkLeft - 20, y + bkCellH / 2 + 3)
          p.noFill(); p.stroke(0)
          p.rect(bkLeft, y, Math.max(bkCellW, buckets[bi].length * bkCellW), bkCellH)
          for (let i = 0; i < buckets[bi].length; i++) {
            const x = bkLeft + i * bkCellW
            const isHl = bucketIdx === bi && currentIdx === i
            p.fill(isHl ? '#f08d49' : '#cc99cd'); p.stroke(0)
            p.rect(x, y, bkCellW, bkCellH)
            p.fill('#fff'); p.noStroke(); p.textSize(10)
            p.text(buckets[bi][i], x + bkCellW / 2, y + bkCellH / 2 + 3)
          }
        }
      }
      if (msg) {
        p.fill(done ? '#00FF99' : 'black'); p.textSize(13)
        p.text(msg, p.width / 2, p.height - 20)
      }
    }
    mod.radixSort(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== searchInsert (leetcode_35) ==========
  // 搜索插入位置：二分查找，返回目标应插入的索引
  async function searchInsertOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { array: [...(params.data || [1, 3, 5, 6])], target: params.target ?? 5 }
    const mod = await import('@/algorithms/leetcode/searchinsert35.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, target, i, j, m, result } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 10
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (result !== undefined && k === result) p.fill('#00FF99')
        else if (k === m) p.fill('#f08d49')
        else if (k === i || k === j) p.fill('#b888c4')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('target = ' + target, p.width / 2, startY + RECT_HEIGHT + 30)
      if (i !== undefined) p.text('i=' + i, LEFT + i * RECT_WIDTH + RECT_WIDTH / 2, startY - 10)
      if (j !== undefined) p.text('j=' + j, LEFT + j * RECT_WIDTH + RECT_WIDTH / 2, startY - 10)
      if (m !== undefined) p.text('m=' + m, LEFT + m * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 14)
      if (result !== undefined) {
        p.fill('#00FF99'); p.textSize(13)
        p.text('result = ' + result, p.width / 2, p.height - 20)
      }
    }
    mod.searchInsert(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== searchRange (leetcode_34) ==========
  // 在排序数组中查找元素的第一个和最后一个位置
  async function searchRangeOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { array: [...(params.data || [5, 7, 7, 8, 8, 10])], target: params.target ?? 8 }
    const mod = await import('@/algorithms/leetcode/searchrange34.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, target, i, j, m, candidate, phase, result } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 10
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (candidate !== undefined && k === candidate) p.fill('#90EE90')
        else if (k === m) p.fill('#f08d49')
        else if (k === i || k === j) p.fill('#b888c4')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('target = ' + target, p.width / 2, startY + RECT_HEIGHT + 30)
      if (phase) p.text('phase = ' + phase, p.width / 2, startY + RECT_HEIGHT + 48)
      if (Array.isArray(result)) {
        p.fill('#00FF99'); p.textSize(13)
        p.text('result = [' + result[0] + ', ' + result[1] + ']', p.width / 2, p.height - 20)
      }
    }
    mod.searchRange(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== reverseString (leetcode_344) ==========
  // 反转字符串：双指针交换
  async function reverseStringOp() {
    if (!P5) return
    const params = currentParams.value
    const data = Array.isArray(params.data) ? [...params.data] : ['h', 'e', 'l', 'l', 'o']
    const mod = await import('@/algorithms/leetcode/reversestring344.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ cloned: { array, i, j } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i || k === j) p.fill('#f08d49')
        else if ((i !== undefined && k < i) || (j !== undefined && k > j)) p.fill('#67cdcc')
        else p.fill('#fff')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('black'); p.noStroke(); p.textSize(16)
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (i !== undefined) p.text('i=' + i, LEFT + i * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 16)
      if (j !== undefined) p.text('j=' + j, LEFT + j * RECT_WIDTH + RECT_WIDTH / 2, startY + RECT_HEIGHT + 32)
    }
    mod.reverseString(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== quickSelect (dc_quick_select) ==========
  // 快速选择：找第 k 大元素
  async function quickSelectOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { array: [...(params.data || [3, 2, 1, 5, 6, 4])], k: params.k ?? 2 }
    const mod = await import('@/algorithms/dc/quickselect.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, k, left, right, pivotIndex, i, j, msg, done } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 10
      for (let idx = 0; idx < array.length; idx++) {
        const x = LEFT + idx * RECT_WIDTH
        if (done && idx === k - 1) p.fill('#00FF99')
        else if (pivotIndex === idx) p.fill('#f08d49')
        else if (idx === i || idx === j) p.fill('#b888c4')
        else if (left !== undefined && right !== undefined && idx >= left && idx <= right) p.fill('#67cdcc')
        else p.fill('#3a414e')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(12)
        p.text(array[idx], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      if (left !== undefined && right !== undefined) {
        p.noFill(); p.stroke('#b888c4'); p.strokeWeight(2)
        p.rect(LEFT + left * RECT_WIDTH - 2, startY - 2, (right - left + 1) * RECT_WIDTH + 4, RECT_HEIGHT + 4)
        p.strokeWeight(1)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('k = ' + k, p.width / 2, startY - 14)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
    }
    mod.quickselect(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== sqrt (dc_sqrt) ==========
  // x 的平方根：二分查找
  async function sqrtOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { x: params.x ?? 8 }
    const mod = await import('@/algorithms/dc/sqrt69.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 110, RECT_HEIGHT = params.RECT_HEIGHT || 50
    const frameRenderer = ({ cloned: { x, left, right, mid, msg, done } }) => {
      const p = P5
      const cards = [
        { label: 'left', val: left, color: '#b888c4' },
        { label: 'mid', val: mid, color: '#f08d49' },
        { label: 'right', val: right, color: '#b888c4' }
      ]
      const gap = 20
      const totalW = cards.length * RECT_WIDTH + (cards.length - 1) * gap
      const startX = (p.width - totalW) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2
      p.fill('black'); p.noStroke(); p.textSize(14)
      p.text('x = ' + x, p.width / 2, startY - 30)
      cards.forEach((c, idx) => {
        const cx = startX + idx * (RECT_WIDTH + gap)
        p.fill(c.color); p.stroke(0)
        p.rect(cx, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.textSize(12); p.text(c.label, cx + RECT_WIDTH / 2, startY + 16)
        p.textSize(18); p.text(c.val, cx + RECT_WIDTH / 2, startY + 38)
      })
      p.textSize(13)
      if (done) {
        p.fill('#00FF99')
        p.text('result = ' + mid, p.width / 2, p.height - 30)
      } else if (msg) {
        p.fill('black')
        p.text(msg, p.width / 2, p.height - 20)
      }
    }
    mod.sqrt69(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== maxProfit4 (leetcode_188) ==========
  // 买卖股票的最佳时机 IV：最多 k 次交易
  async function maxProfit4Op() {
    if (!P5) return
    const params = currentParams.value
    const data = { k: params.k ?? 2, prices: [...(params.prices || [3, 2, 6, 5, 0, 3])] }
    const mod = await import('@/algorithms/leetcode/maxprofit188.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { prices, i, t, buy, sell, result } }) => {
      const p = P5
      const LEFT = (p.width - prices.length * RECT_WIDTH) / 2
      const startY = 80
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('prices', p.width / 2, startY - 16)
      for (let k = 0; k < prices.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(prices[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      const startY2 = startY + RECT_HEIGHT + 50
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('trade #' + (t ?? 0), p.width / 2, startY2 - 16)
      if (buy !== undefined) {
        p.fill('#b888c4'); p.stroke(0)
        p.rect(LEFT, startY2, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text('buy ' + buy, LEFT + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
      }
      if (sell !== undefined) {
        p.fill('#00FF99'); p.stroke(0)
        p.rect(LEFT + RECT_WIDTH + 12, startY2, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text('sell ' + sell, LEFT + RECT_WIDTH + 12 + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
      }
      if (result !== undefined) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('maxProfit = ' + result, p.width / 2, p.height - 20)
      }
    }
    mod.maxProfit(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== lengthOfLIS (leetcode_300) ==========
  // 最长递增子序列：DP
  async function lengthOfLISOp() {
    if (!P5) return
    const params = currentParams.value
    const data = [...(params.data || [10, 9, 2, 5, 3, 7, 101, 18])]
    const mod = await import('@/algorithms/leetcode/longestincreasing300.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, dp, i, j, result } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT - 10
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('array', p.width / 2, startY - 14)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else if (k === j) p.fill('#b888c4')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      const startY2 = startY + RECT_HEIGHT + 50
      p.fill('black'); p.text('dp', p.width / 2, startY2 - 14)
      for (let k = 0; k < dp.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY2, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(dp[k], x + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
      }
      if (result !== undefined) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('LIS length = ' + result, p.width / 2, p.height - 20)
      }
    }
    mod.lengthOfLIS(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== houseRobber (leetcode_198) ==========
  // 打家劫舍：DP
  async function houseRobberOp() {
    if (!P5) return
    const params = currentParams.value
    const data = [...(params.data || [1, 2, 3, 1])]
    const mod = await import('@/algorithms/leetcode/houserobber198.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 44, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, dp, i, result } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT - 10
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('array', p.width / 2, startY - 14)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      const startY2 = startY + RECT_HEIGHT + 50
      p.fill('black'); p.text('dp', p.width / 2, startY2 - 14)
      for (let k = 0; k < dp.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY2, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(dp[k], x + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
      }
      if (result !== undefined) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('max = ' + result, p.width / 2, p.height - 20)
      }
    }
    mod.rob(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== rodCutting (dp_rod_cutting) ==========
  // 钢条切割：DP
  async function rodCuttingOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { n: params.n ?? 4, prices: [...(params.prices || [0, 1, 5, 8, 9])] }
    const mod = await import('@/algorithms/dp/rodcutting.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 40, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { dp, prices, n, i, j, maxVal, cur, msg, done } }) => {
      const p = P5
      const LEFT = (p.width - Math.max(prices.length, dp.length) * RECT_WIDTH) / 2
      const startY = 70
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('prices', p.width / 2, startY - 14)
      for (let k = 0; k < prices.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === j) p.fill('#b888c4')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(prices[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      const startY2 = startY + RECT_HEIGHT + 50
      p.fill('black'); p.text('dp', p.width / 2, startY2 - 14)
      for (let k = 0; k < dp.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY2, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(dp[k], x + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (cur !== undefined) p.text('cur = ' + cur, p.width / 2 - 100, startY2 + RECT_HEIGHT + 24)
      if (maxVal !== undefined) p.text('maxVal = ' + maxVal, p.width / 2 + 100, startY2 + RECT_HEIGHT + 24)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
    }
    mod.rodcutting(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== catalan (dp_catalan) ==========
  // 卡塔兰数：DP
  async function catalanOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { n: params.n ?? 4 }
    const mod = await import('@/algorithms/dp/catalan.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 50, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { dp, n, i, j, sum, product, msg, done } }) => {
      const p = P5
      const LEFT = (p.width - (dp ? dp.length : n + 1) * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('dp', p.width / 2, startY - 14)
      for (let k = 0; k < dp.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        if (k === i) p.fill('#f08d49')
        else if (k === j) p.fill('#b888c4')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(dp[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (sum !== undefined) p.text('sum = ' + sum, p.width / 2 - 80, startY + RECT_HEIGHT + 30)
      if (product !== undefined) p.text('product = ' + product, p.width / 2 + 80, startY + RECT_HEIGHT + 30)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
    }
    mod.catalan(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== lcs (dp_lcs) ==========
  // 最长公共子序列：二维 DP
  async function lcsOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { s1: params.s1 || 'abcde', s2: params.s2 || 'ace' }
    const mod = await import('@/algorithms/dp/lcs.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ cloned: { dp, s1, s2, i, j, match, msg, done } }) => {
      const p = P5
      const cols = s2.length + 1, rows = s1.length + 1
      const LEFT = (p.width - cols * RECT_WIDTH) / 2
      const startY = (p.height - rows * RECT_HEIGHT) / 2
      // 表头：列标签 s2
      for (let c = 0; c < s2.length; c++) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text(s2[c], LEFT + (c + 1) * RECT_WIDTH + RECT_WIDTH / 2, startY - 8)
      }
      // 行头：行标签 s1
      for (let r = 0; r < s1.length; r++) {
        p.fill('black'); p.noStroke()
        p.text(s1[r], LEFT - 12, startY + (r + 1) * RECT_HEIGHT + RECT_HEIGHT / 2 + 4)
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = LEFT + c * RECT_WIDTH
          const y = startY + r * RECT_HEIGHT
          if (r === i && c === j) p.fill(match ? '#00FF99' : '#f08d49')
          else p.fill('#67cdcc')
          p.stroke(0); p.rect(x, y, RECT_WIDTH, RECT_HEIGHT)
          if (dp && dp[r] && dp[r][c] !== undefined) {
            p.fill('#fff'); p.noStroke(); p.textSize(12)
            p.text(dp[r][c], x + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 4)
          }
        }
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
    }
    mod.lcs(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== combinationSum2 (leetcode_40) ==========
  // 组合总和 II：回溯去重
  async function combinationSum2Op() {
    if (!P5) return
    const params = currentParams.value
    const data = { array: [...(params.data || [10, 1, 2, 7, 6, 1, 5])], target: params.target ?? 8 }
    const mod = await import('@/algorithms/leetcode/combinationsum40.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 32, RECT_HEIGHT = params.RECT_HEIGHT || 30
    const frameRenderer = ({ cloned: { array, path, remain, found, result } }) => {
      const p = P5
      const LEFT = (p.width - array.length * RECT_WIDTH) / 2
      const startY = 60
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('sorted array', p.width / 2, startY - 14)
      for (let k = 0; k < array.length; k++) {
        const x = LEFT + k * RECT_WIDTH
        p.fill('#67cdcc'); p.stroke(0)
        p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.text(array[k], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 4)
      }
      const startY2 = startY + RECT_HEIGHT + 50
      p.fill('black'); p.text('path', p.width / 2, startY2 - 14)
      const pLeft = (p.width - (path ? path.length : 0) * RECT_WIDTH) / 2
      if (path) {
        for (let k = 0; k < path.length; k++) {
          const x = pLeft + k * RECT_WIDTH
          p.fill(found ? '#00FF99' : '#f08d49'); p.stroke(0)
          p.rect(x, startY2, RECT_WIDTH, RECT_HEIGHT)
          p.fill('#fff'); p.noStroke()
          p.text(path[k], x + RECT_WIDTH / 2, startY2 + RECT_HEIGHT / 2 + 4)
        }
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (remain !== undefined) p.text('remain = ' + remain, p.width / 2, startY2 + RECT_HEIGHT + 30)
      if (result && result.length > 0) {
        p.fill('#00FF99'); p.textSize(12)
        const yLine = startY2 + RECT_HEIGHT + 60
        p.text('results count = ' + result.length, p.width / 2, yLine)
        const shown = result.slice(0, 6)
        shown.forEach((r, idx) => {
          p.text('[' + r.join(',') + ']', p.width / 2, yLine + 18 + idx * 14)
        })
      }
    }
    mod.combinationSum2(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== combinationSum3 (leetcode_216) ==========
  // 组合总和 III：1-9 中选 k 个数字和为 n
  async function combinationSum3Op() {
    if (!P5) return
    const params = currentParams.value
    const data = { k: params.k ?? 3, n: params.n ?? 7 }
    const mod = await import('@/algorithms/leetcode/combinationsum216.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 36, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ cloned: { path, remain, k, found, result } }) => {
      const p = P5
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 40
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('k = ' + k + ', remain = ' + remain, p.width / 2, startY - 18)
      const pLeft = (p.width - (path ? path.length : 0) * RECT_WIDTH) / 2
      if (path) {
        for (let i2 = 0; i2 < path.length; i2++) {
          const x = pLeft + i2 * RECT_WIDTH
          p.fill(found ? '#00FF99' : '#f08d49'); p.stroke(0)
          p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
          p.fill('#fff'); p.noStroke(); p.textSize(14)
          p.text(path[i2], x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
        }
      }
      if (result && result.length > 0) {
        p.fill('#00FF99'); p.textSize(12)
        const yLine = startY + RECT_HEIGHT + 30
        p.text('results count = ' + result.length, p.width / 2, yLine)
        const shown = result.slice(0, 6)
        shown.forEach((r, idx) => {
          p.text('[' + r.join(',') + ']', p.width / 2, yLine + 18 + idx * 14)
        })
      }
    }
    mod.combinationSum3(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== queueLinked (ds_queue_linked) ==========
  // 链表实现队列
  async function queueLinkedOp() {
    if (!P5) return
    const params = currentParams.value
    const ops = Array.isArray(params.ops) ? params.ops : [{ type: 'offer', value: 1 }, { type: 'offer', value: 2 }, { type: 'offer', value: 3 }, { type: 'poll' }, { type: 'offer', value: 4 }]
    const mod = await import('@/algorithms/ds/queuelinked.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 60, RECT_HEIGHT = params.RECT_HEIGHT || 40
    const frameRenderer = ({ cloned: { nodes, head, tail, operation, value } }) => {
      const p = P5
      if (!nodes || nodes.length === 0) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text('empty queue', p.width / 2, p.height / 2)
        if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height / 2 + 24)
        return
      }
      const gap = 20
      const totalW = nodes.length * RECT_WIDTH + (nodes.length - 1) * gap
      const LEFT = (p.width - totalW) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2
      // head 指针
      if (head !== undefined && head !== null && head >= 0) {
        const hx = LEFT + head * (RECT_WIDTH + gap)
        p.fill('#f08d49'); p.noStroke(); p.textSize(12)
        p.text('head', hx + RECT_WIDTH / 2, startY - 30)
        p.stroke('#f08d49'); p.strokeWeight(2)
        p.line(hx + RECT_WIDTH / 2, startY - 22, hx + RECT_WIDTH / 2, startY - 4)
        p.strokeWeight(1)
      }
      // tail 指针
      if (tail !== undefined && tail !== null && tail >= 0) {
        const tx = LEFT + tail * (RECT_WIDTH + gap)
        p.fill('#b888c4'); p.noStroke(); p.textSize(12)
        p.text('tail', tx + RECT_WIDTH / 2, startY - 30)
        p.stroke('#b888c4'); p.strokeWeight(2)
        p.line(tx + RECT_WIDTH / 2, startY - 22, tx + RECT_WIDTH / 2, startY - 4)
        p.strokeWeight(1)
      }
      for (let i2 = 0; i2 < nodes.length; i2++) {
        const x = LEFT + i2 * (RECT_WIDTH + gap)
        if ((operation === 'offer' && i2 === tail) || (operation === 'poll' && i2 === head)) {
          p.fill('#f08d49')
        } else {
          p.fill('#67cdcc')
        }
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(14)
        p.text(nodes[i2].value, x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
        // 箭头
        if (i2 < nodes.length - 1) {
          p.stroke(0); p.strokeWeight(2)
          p.line(x + RECT_WIDTH, startY + RECT_HEIGHT / 2, x + RECT_WIDTH + gap, startY + RECT_HEIGHT / 2)
          p.line(x + RECT_WIDTH + gap - 4, startY + RECT_HEIGHT / 2 - 4, x + RECT_WIDTH + gap, startY + RECT_HEIGHT / 2)
          p.line(x + RECT_WIDTH + gap - 4, startY + RECT_HEIGHT / 2 + 4, x + RECT_WIDTH + gap, startY + RECT_HEIGHT / 2)
          p.strokeWeight(1)
        }
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height - 20)
    }
    mod.createQueueLinkedFrames(drawInstance.value, frameRenderer, ops)
    playFromStart()
  }

  // ========== queueArray (ds_queue_array) ==========
  // 数组实现队列
  async function queueArrayOp() {
    if (!P5) return
    const params = currentParams.value
    const capacity = params.capacity ?? 8
    const ops = Array.isArray(params.ops) ? params.ops : [{ type: 'offer', value: 1 }, { type: 'offer', value: 2 }, { type: 'offer', value: 3 }, { type: 'poll' }, { type: 'offer', value: 4 }]
    const mod = await import('@/algorithms/ds/queuearray.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 44, RECT_HEIGHT = params.RECT_HEIGHT || 40
    const frameRenderer = ({ cloned: { array, head, tail, size, capacity: cap, operation, value } }) => {
      const p = P5
      const len = array ? array.length : cap
      const LEFT = (p.width - len * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 20
      for (let i2 = 0; i2 < len; i2++) {
        const x = LEFT + i2 * RECT_WIDTH
        const v = array && array[i2] !== undefined ? array[i2] : null
        if (v === null || v === undefined) p.fill('#3a414e')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        if (v !== null && v !== undefined) {
          p.fill('#fff'); p.noStroke(); p.textSize(14)
          p.text(v, x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
        }
      }
      // head 指针
      if (head !== undefined && head !== null && size > 0) {
        const hx = LEFT + head * RECT_WIDTH
        p.fill('#f08d49'); p.noStroke(); p.textSize(12)
        p.text('head', hx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 16)
        p.stroke('#f08d49'); p.strokeWeight(2)
        p.line(hx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 4, hx + RECT_WIDTH / 2, startY + RECT_HEIGHT - 2)
        p.strokeWeight(1)
      }
      // tail 指针
      if (tail !== undefined && tail !== null && size > 0) {
        const tx = LEFT + tail * RECT_WIDTH
        p.fill('#b888c4'); p.noStroke(); p.textSize(12)
        p.text('tail', tx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 32)
        p.stroke('#b888c4'); p.strokeWeight(2)
        p.line(tx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 20, tx + RECT_WIDTH / 2, startY + RECT_HEIGHT - 2)
        p.strokeWeight(1)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('size = ' + (size ?? 0) + ' / ' + (cap ?? len), p.width / 2, 30)
      if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height - 20)
    }
    mod.createQueueArrayFrames(drawInstance.value, frameRenderer, ops, capacity)
    playFromStart()
  }

  // ========== stackLinked (ds_stack_linked) ==========
  // 链表实现栈
  async function stackLinkedOp() {
    if (!P5) return
    const params = currentParams.value
    const ops = Array.isArray(params.ops) ? params.ops : [{ type: 'push', value: 1 }, { type: 'push', value: 2 }, { type: 'push', value: 3 }, { type: 'pop' }, { type: 'push', value: 4 }]
    const mod = await import('@/algorithms/ds/stacklinked.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 60, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ cloned: { nodes, head, operation, value } }) => {
      const p = P5
      if (!nodes || nodes.length === 0) {
        p.fill('black'); p.noStroke(); p.textSize(12)
        p.text('empty stack', p.width / 2, p.height / 2)
        if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height / 2 + 24)
        return
      }
      const LEFT = (p.width - RECT_WIDTH) / 2
      const gap = 4
      const totalH = nodes.length * RECT_HEIGHT + (nodes.length - 1) * gap
      const startY = p.height / 2 - totalH / 2
      // head 指针（栈顶）
      p.fill('#f08d49'); p.noStroke(); p.textSize(12)
      p.text('head', LEFT + RECT_WIDTH + 24, startY + RECT_HEIGHT / 2 + 4)
      p.stroke('#f08d49'); p.strokeWeight(2)
      p.line(LEFT + RECT_WIDTH + 4, startY + RECT_HEIGHT / 2, LEFT + RECT_WIDTH + 20, startY + RECT_HEIGHT / 2)
      p.strokeWeight(1)
      for (let i2 = 0; i2 < nodes.length; i2++) {
        const y = startY + i2 * (RECT_HEIGHT + gap)
        if (operation === 'push' && i2 === 0) p.fill('#f08d49')
        else if (operation === 'pop' && i2 === 0) p.fill('#f08d49')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(LEFT, y, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke(); p.textSize(14)
        p.text(nodes[i2].value, LEFT + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 5)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height - 20)
    }
    mod.createStackLinkedFrames(drawInstance.value, frameRenderer, ops)
    playFromStart()
  }

  // ========== stackArray (ds_stack_array) ==========
  // 数组实现栈
  async function stackArrayOp() {
    if (!P5) return
    const params = currentParams.value
    const capacity = params.capacity ?? 8
    const ops = Array.isArray(params.ops) ? params.ops : [{ type: 'push', value: 1 }, { type: 'push', value: 2 }, { type: 'push', value: 3 }, { type: 'pop' }, { type: 'push', value: 4 }]
    const mod = await import('@/algorithms/ds/stackarray.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 60, RECT_HEIGHT = params.RECT_HEIGHT || 36
    const frameRenderer = ({ cloned: { array, top, capacity: cap, operation, value } }) => {
      const p = P5
      const len = array ? array.length : cap
      const LEFT = (p.width - RECT_WIDTH) / 2
      const gap = 4
      const totalH = len * RECT_HEIGHT + (len - 1) * gap
      const endY = p.height / 2 + totalH / 2
      for (let i2 = 0; i2 < len; i2++) {
        const y = endY - (i2 + 1) * RECT_HEIGHT - i2 * gap
        const v = array && array[i2] !== undefined ? array[i2] : null
        if (top !== undefined && top !== null && i2 === top) p.fill('#f08d49')
        else if (v === null || v === undefined) p.fill('#3a414e')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(LEFT, y, RECT_WIDTH, RECT_HEIGHT)
        if (v !== null && v !== undefined) {
          p.fill('#fff'); p.noStroke(); p.textSize(14)
          p.text(v, LEFT + RECT_WIDTH / 2, y + RECT_HEIGHT / 2 + 5)
        }
      }
      // top 指针
      if (top !== undefined && top !== null && top >= 0) {
        const ty = endY - (top + 1) * RECT_HEIGHT - top * gap
        p.fill('#f08d49'); p.noStroke(); p.textSize(12)
        p.text('top', LEFT + RECT_WIDTH + 24, ty + RECT_HEIGHT / 2 + 4)
        p.stroke('#f08d49'); p.strokeWeight(2)
        p.line(LEFT + RECT_WIDTH + 4, ty + RECT_HEIGHT / 2, LEFT + RECT_WIDTH + 20, ty + RECT_HEIGHT / 2)
        p.strokeWeight(1)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('top = ' + (top ?? -1) + ' / ' + (cap ?? len), p.width / 2, 30)
      if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height - 20)
    }
    mod.createStackArrayFrames(drawInstance.value, frameRenderer, ops, capacity)
    playFromStart()
  }

  // ========== deque (ds_deque) ==========
  // 双端队列
  async function dequeOp() {
    if (!P5) return
    const params = currentParams.value
    const capacity = params.capacity ?? 8
    const ops = Array.isArray(params.ops) ? params.ops : [{ type: 'offerLast', value: 1 }, { type: 'offerLast', value: 2 }, { type: 'offerFirst', value: 0 }, { type: 'pollLast' }, { type: 'pollFirst' }]
    const mod = await import('@/algorithms/ds/deque.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 44, RECT_HEIGHT = params.RECT_HEIGHT || 40
    const frameRenderer = ({ cloned: { array, head, tail, size, capacity: cap, operation, value } }) => {
      const p = P5
      const len = array ? array.length : cap
      const LEFT = (p.width - len * RECT_WIDTH) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2 - 20
      for (let i2 = 0; i2 < len; i2++) {
        const x = LEFT + i2 * RECT_WIDTH
        const v = array && array[i2] !== undefined ? array[i2] : null
        if (v === null || v === undefined) p.fill('#3a414e')
        else p.fill('#67cdcc')
        p.stroke(0); p.rect(x, startY, RECT_WIDTH, RECT_HEIGHT)
        if (v !== null && v !== undefined) {
          p.fill('#fff'); p.noStroke(); p.textSize(14)
          p.text(v, x + RECT_WIDTH / 2, startY + RECT_HEIGHT / 2 + 5)
        }
      }
      if (head !== undefined && head !== null && size > 0) {
        const hx = LEFT + head * RECT_WIDTH
        p.fill('#f08d49'); p.noStroke(); p.textSize(12)
        p.text('head', hx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 16)
        p.stroke('#f08d49'); p.strokeWeight(2)
        p.line(hx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 4, hx + RECT_WIDTH / 2, startY + RECT_HEIGHT - 2)
        p.strokeWeight(1)
      }
      if (tail !== undefined && tail !== null && size > 0) {
        const tx = LEFT + tail * RECT_WIDTH
        p.fill('#b888c4'); p.noStroke(); p.textSize(12)
        p.text('tail', tx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 32)
        p.stroke('#b888c4'); p.strokeWeight(2)
        p.line(tx + RECT_WIDTH / 2, startY + RECT_HEIGHT + 20, tx + RECT_WIDTH / 2, startY + RECT_HEIGHT - 2)
        p.strokeWeight(1)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('size = ' + (size ?? 0) + ' / ' + (cap ?? len), p.width / 2, 30)
      if (operation) p.text('op: ' + operation + (value !== undefined ? ' ' + value : ''), p.width / 2, p.height - 20)
    }
    mod.createDequeFrames(drawInstance.value, frameRenderer, ops, capacity)
    playFromStart()
  }

  // ========== fastPow (dc_fast_pow) ==========
  // 快速幂：分治
  async function fastPowOp() {
    if (!P5) return
    const params = currentParams.value
    const data = { x: params.x ?? 2, n: params.n ?? 10 }
    const mod = await import('@/algorithms/dc/fastpower50.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 110, RECT_HEIGHT = params.RECT_HEIGHT || 50
    const frameRenderer = ({ cloned: { x, n, curX, curN, result, msg, done } }) => {
      const p = P5
      const cards = [
        { label: 'x', val: x, color: '#67cdcc' },
        { label: 'n', val: n, color: '#67cdcc' },
        { label: 'result', val: result, color: done ? '#00FF99' : '#f08d49' }
      ]
      const gap = 20
      const totalW = cards.length * RECT_WIDTH + (cards.length - 1) * gap
      const startX = (p.width - totalW) / 2
      const startY = p.height / 2 - RECT_HEIGHT / 2
      cards.forEach((c, idx) => {
        const cx = startX + idx * (RECT_WIDTH + gap)
        p.fill(c.color); p.stroke(0)
        p.rect(cx, startY, RECT_WIDTH, RECT_HEIGHT)
        p.fill('#fff'); p.noStroke()
        p.textSize(12); p.text(c.label, cx + RECT_WIDTH / 2, startY + 16)
        p.textSize(18); p.text(c.val, cx + RECT_WIDTH / 2, startY + 38)
      })
      if (curX !== undefined || curN !== undefined) {
        p.fill('black'); p.noStroke(); p.textSize(13)
        p.text('cur: ' + curX + '^' + curN, p.width / 2, startY + RECT_HEIGHT + 36)
      }
      p.textSize(12)
      if (msg) {
        p.fill('black')
        p.text(msg, p.width / 2, p.height - 20)
      }
    }
    mod.fastpower50(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== activitySelection (greedy_activity) ==========
  // 活动选择：贪心
  async function activitySelectionOp() {
    if (!P5) return
    const params = currentParams.value
    const data = {
      starts: [...(params.starts || [1, 3, 0, 5, 8, 5])],
      ends: [...(params.ends || [2, 4, 6, 7, 9, 9])]
    }
    const mod = await import('@/algorithms/greedy/activityselection.js')
    prepareDraw()
    const RECT_HEIGHT = params.RECT_HEIGHT || 28
    const frameRenderer = ({ cloned: { activities, selected, current, lastEnd, msg, done } }) => {
      const p = P5
      if (!activities || activities.length === 0) return
      const maxEnd = Math.max(...activities.map(a => a.end))
      const margin = 60
      const trackWidth = p.width - margin * 2
      const rowH = RECT_HEIGHT
      const totalH = activities.length * (rowH + 6)
      const startY = (p.height - totalH) / 2
      const xOf = t => margin + (t / maxEnd) * trackWidth
      for (let i2 = 0; i2 < activities.length; i2++) {
        const a = activities[i2]
        const y = startY + i2 * (rowH + 6)
        const x1 = xOf(a.start), x2 = xOf(a.end)
        const isSel = selected && selected.some(s => s.index === a.index)
        if (current === a.index) p.fill('#f08d49')
        else if (isSel) p.fill('#67cdcc')
        else p.fill('#3a414e')
        p.stroke(0); p.rect(x1, y, x2 - x1, rowH)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text(a.index + ': [' + a.start + ',' + a.end + ']', (x1 + x2) / 2, y + rowH / 2 + 4)
      }
      // lastEnd 标记
      if (lastEnd !== undefined) {
        const lx = xOf(lastEnd)
        p.stroke('red'); p.strokeWeight(2)
        p.line(lx, startY - 10, lx, startY + totalH + 4)
        p.strokeWeight(1)
        p.fill('red'); p.noStroke(); p.textSize(11)
        p.text('lastEnd=' + lastEnd, lx + 4, startY - 14)
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
      if (done && selected) {
        p.fill('#00FF99'); p.textSize(13)
        p.text('selected count = ' + selected.length, p.width / 2, p.height - 40)
      }
    }
    mod.activityselection(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== fractionalKnapsack (greedy_fractional_knapsack) ==========
  // 分数背包：贪心
  async function fractionalKnapsackOp() {
    if (!P5) return
    const params = currentParams.value
    const data = {
      weights: [...(params.weights || [10, 20, 30])],
      values: [...(params.values || [60, 100, 120])],
      capacity: params.capacity ?? 50
    }
    const mod = await import('@/algorithms/greedy/fractionalknapsack.js')
    prepareDraw()
    const RECT_WIDTH = params.RECT_WIDTH || 220, RECT_HEIGHT = params.RECT_HEIGHT || 28
    const frameRenderer = ({ cloned: { items, capacity, remaining, totalValue, loaded, current, msg, done } }) => {
      const p = P5
      if (!items || items.length === 0) return
      const rowH = RECT_HEIGHT
      const totalH = items.length * (rowH + 6)
      const LEFT = (p.width - RECT_WIDTH) / 2
      const startY = (p.height - totalH) / 2 - 20
      p.fill('black'); p.noStroke(); p.textSize(12)
      p.text('capacity = ' + capacity + ', remaining = ' + remaining + ', totalValue = ' + (totalValue ?? 0), p.width / 2, 30)
      for (let i2 = 0; i2 < items.length; i2++) {
        const it = items[i2]
        const y = startY + i2 * (rowH + 6)
        const isLoaded = loaded && loaded.some(l => l.index === it.index)
        if (current === it.index) p.fill('#f08d49')
        else if (isLoaded) p.fill('#67cdcc')
        else p.fill('#3a414e')
        p.stroke(0); p.rect(LEFT, y, RECT_WIDTH, rowH)
        p.fill('#fff'); p.noStroke(); p.textSize(11)
        p.text('#' + it.index + ' w=' + it.weight + ' v=' + it.value + ' r=' + (it.ratio !== undefined ? it.ratio.toFixed(2) : '?'), LEFT + 8, y + rowH / 2 + 4)
        if (isLoaded) {
          const ld = loaded.find(l => l.index === it.index)
          p.fill('#00FF99'); p.textSize(11)
          p.text('loaded ' + (ld.fraction !== undefined ? ld.fraction.toFixed(2) : '1'), LEFT + RECT_WIDTH - 60, y + rowH / 2 + 4)
        }
      }
      p.fill('black'); p.noStroke(); p.textSize(12)
      if (msg) p.text(msg, p.width / 2, p.height - 20)
      if (done) {
        p.fill('#00FF99'); p.textSize(14)
        p.text('totalValue = ' + totalValue, p.width / 2, p.height - 40)
      }
    }
    mod.fractionalknapsack(drawInstance.value, data, frameRenderer)
    playFromStart()
  }

  // ========== 路由入口 ==========
  /** p5 实例就绪后，按可视化类型和算法 key 分发到对应初始化函数 */
  // 嵌套映射表：[visualizerType][algorithmKey] → 初始化函数
  // _default 为该类型下的默认初始化函数
  const P5_ROUTES = {
    array: {
      'ds_heap_max': () => heapOp('reset'),
      'ds_heap_min': () => heapOp('reset'),
      'ds_pq_heap': () => heapOp('reset'),
      'ds_dynamic_array': () => dynArrayOp('reset'),
      'leetcode_42': () => trapRainOp(),
      'leetcode_239': () => slidingWindowOp(),
      'leetcode_15': () => threeSumOp(),
      'leetcode_5': () => palindromeOp(),
      'leetcode_28': () => kmpOp(),
      'leetcode_46': () => permuteOp(),
      'leetcode_11': () => containerOp(),
      'binary_operation': () => binaryOp(),
      'leetcode_460': () => lfuOp('reset'),
      'leetcode_155': () => minStackOp('reset'),
      'leetcode_1206': () => skipListOp('reset'),
      'leetcode_355': () => twitterOp('reset'),
      'leetcode_18': () => fourSumOp(),
      'leetcode_167': () => twoSumOp(),
      'leetcode_283': () => moveZeroesOp(),
      'leetcode_14': () => longestCommonPrefixOp(),
      'leetcode_76': () => minWindowOp(),
      'leetcode_121': () => stockOp(),
      'leetcode_122': () => stockOp(),
      'leetcode_123': () => stockOp(),
      'leetcode_309': () => stockOp(),
      'leetcode_714': () => stockOp(),
      'leetcode_295': () => medianFinderOp(),
      'leetcode_47': () => permuteUniqueOp(),
      'leetcode_39': () => combinationSumOp(),
      'leetcode_77': () => combineOp(),
      'algorithm_dp_01knapsack': () => knapsack01Op(),
      'algorithm_dp_complete_knapsack': () => knapsackCompleteOp(),
      'leetcode_322': () => coinChangeOp(),
      'leetcode_518': () => coinChange518Op(),
      'leetcode_62': () => uniquePathsOp(),
      'graph_union_find': () => unionFindOp('reset'),
      'recursion_hanoi': () => hanoiOp(),
      'leetcode_20': () => validParenthesesOp(),
      'leetcode_206': () => reverseListOp(),
      'leetcode_21': () => mergeListOp(),
      'leetcode_141': () => cycleListOp(),
      'leetcode_232': () => stackQueueOp(),
      'leetcode_225': () => queueStackOp(),
      'sort_counting': () => countingSortOp(),
      'sort_bucket': () => bucketSortOp(),
      'sort_radix': () => radixSortOp(),
      'leetcode_35': () => searchInsertOp(),
      'leetcode_34': () => searchRangeOp(),
      'leetcode_344': () => reverseStringOp(),
      'leetcode_188': () => maxProfit4Op(),
      'leetcode_300': () => lengthOfLISOp(),
      'leetcode_198': () => houseRobberOp(),
      'leetcode_40': () => combinationSum2Op(),
      'leetcode_216': () => combinationSum3Op(),
      'ds_queue_linked': () => queueLinkedOp(),
      'ds_queue_array': () => queueArrayOp(),
      'ds_stack_linked': () => stackLinkedOp(),
      'ds_stack_array': () => stackArrayOp(),
      'ds_deque': () => dequeOp(),
      'dp_rod_cutting': () => rodCuttingOp(),
      'dp_lcs': () => lcsOp(),
      'dp_catalan': () => catalanOp(),
      'dc_quick_select': () => quickSelectOp(),
      'dc_fast_pow': () => fastPowOp(),
      'dc_sqrt': () => sqrtOp(),
      'greedy_activity': () => activitySelectionOp(),
      'greedy_fractional_knapsack': () => fractionalKnapsackOp(),
      _default: () => initArrayAlgorithm(),
    },
    linkedlist: {
      'leetcode_146': () => initLRUAlgorithm(),
      'ds_doubly_linked': () => doublyLinkedOp('reset'),
      'ds_floyd_cycle': () => floydCycleOp(),
      _default: () => initLinkedListAlgorithm(),
    },
    tree: {
      'recursion_fibonacci': () => fibOp(),
      'huffman': () => huffmanOp(),
      'leetcode_98': () => treeLeetCodeOp(),
      'leetcode_101': () => treeLeetCodeOp(),
      'leetcode_226': () => treeLeetCodeOp(),
      'leetcode_1008': () => treeLeetCodeOp(),
      'leetcode_104': () => maxDepthOp(),
      'leetcode_105': () => buildTreeOp(),
      'leetcode_111': () => minDepthOp(),
      _default: () => initTreeAlgorithm(),
    },
    hashtable: { _default: () => initHashTableAlgorithm() },
    cacheline: { _default: () => initCacheLineAlgorithm() },
    lock: { _default: () => initLockAlgorithm() },
    nqueens: { _default: () => nQueensOp() },
    sudoku: { _default: () => sudokuOp() },
  }

  function onP5Ready(p, type) {
    setP5(p)
    const typeRoutes = P5_ROUTES[type]
    if (!typeRoutes) return
    const handler = typeRoutes[algorithmKey.value] || typeRoutes._default
    if (handler) handler()
  }

  return {
    resetAllInstances,
    onP5Ready,
    onGraphReady,
    runGraphAlgo,
    resetGraph,
    hashtableOp,
    linkedListOp,
    lruOp,
    dynArrayOp,
    heapOp,
    bstOp,
    avlOp,
    rbOp,
    fibOp,
    fibShowDuplicateOp,
    huffmanOp,
    binaryOp,
    runTreeOp,
    resetTree,
    doublyLinkedOp,
    floydCycleOp,
    twothreeOp,
    btreeOp,
    cacheLineOp,
    lockOp,
    threeSumOp,
    trapRainOp,
    slidingWindowOp,
    nQueensOp,
    lfuOp,
    minStackOp,
    skipListOp,
    twitterOp,
    fourSumOp,
    twoSumOp,
    moveZeroesOp,
    longestCommonPrefixOp,
    minWindowOp,
    stockOp,
    medianFinderOp,
    permuteUniqueOp,
    combinationSumOp,
    combineOp,
    sudokuOp,
    treeLeetCodeOp,
    knapsack01Op,
    knapsackCompleteOp,
    coinChangeOp,
    coinChange518Op,
    uniquePathsOp,
    unionFindOp,
    hanoiOp,
    validParenthesesOp,
    maxDepthOp,
    reverseListOp,
    mergeListOp,
    cycleListOp,
    stackQueueOp,
    queueStackOp,
    buildTreeOp,
    minDepthOp,
    countingSortOp,
    bucketSortOp,
    radixSortOp,
    listInputVal,
    listInsertIdx,
    listRemoveIdx,
    lruKey,
    lruValue,
    dynArrayVal,
    dynArrayIdx,
    heapVal,
    bstVal,
    avlVal,
    rbVal,
    dllInputVal,
    dllInsertIdx,
    dllRemoveIdx,
    ttVal,
    btreeVal,
    htKey,
    htValue,
    htData,
    htConflictBegin,
    lfuKey,
    lfuValue,
    minStackVal,
    skipListVal,
    twUserId,
    twTweetId,
    twFollower,
    twFollowee,
    ufX,
    ufY,
    graphStateInfo,
    graphFrames,
    graphFrameIdx,
    graphPlaying,
    graphPlay,
    graphPause,
    graphStop,
    graphPrev,
    graphNext,
    graphGoTo,
  }
}
