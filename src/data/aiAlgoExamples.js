/**
 * AI 助手 few-shot 示例库
 * @module data/aiAlgoExamples.js
 *
 * 从 DSPlay 已有算法中精选典型示例，作为 LLM 的学习样本。
 * 每个示例包含「用户原始代码」和「DSPlay 风格的可视化代码」对照，
 * 让 AI 学习帧推入的节奏、字段使用、行号对齐等风格。
 */

/**
 * 从 DSPlay 项目算法实现中总结的帧推入风格规律
 * 这些规律直接嵌入 prompt，让 AI 在生成代码时遵循
 */
export const STYLE_RULES = `# DSPlay 帧推入风格规律（从项目已有算法中总结）

## 何时推帧
- **比较前**：标记参与比较的指针位置（pointers + highlights）
- **交换/移动前**：先推一帧展示"即将交换"的状态（highlights 标记交换双方）
- **交换/移动后**：立即推一帧展示结果
- **循环每轮结束**：推一帧更新边界（unsorted/sorted）或状态
- **关键里程碑**：推 keyframe:true（如每轮排序结束、找到目标、递归返回）
- **递归入口/返回**：推一帧标记当前递归范围

## 字段搭配模式
- 排序类（冒泡/选择/插入）：array + pointers + highlights + unsorted/sorted + lineNumber + keyframe
- 分治类（快排/归并）：array + pointers（多指针）+ sorts（已排序集合）+ highlights + lineNumber
- 查找类（二分）：array + pointers（L/R/M）+ highlights + data.label（说明文字）+ lineNumber
- 树类（BST）：cloned: clone(root) + 节点 status 位掩码 + lineNumber
- LeetCode 数组题：cloned: clone({array, i, j, ...自定义字段, msg, done?}) + lineNumber
- 纯计算/数学/字符串遍历类：rows: [{name, value}] + highlights: [idx] + msg + lineNumber（visualizerType='table'）
  - rows 每行一个变量，{name: 变量名, value: 当前值}
  - highlights 标记当前变化的变量行索引
  - 适用于：没有数组交换/链表操作/树遍历，纯变量累加/计算/字符串遍历的代码
  - inputData 传字符的 charCode 数组（避免字符串拆分问题），代码内用 String.fromCharCode 转回字符

## keyframe 使用节奏
- **使用 keyframe 的算法**：冒泡（每轮结束）、选择（交换后）、归并（合并完成）、堆排（swap 后）
- **不用 keyframe 的算法**：快排（用 sorts 集合代替）、二分查找、BST 操作
- 规律：keyframe 标记"阶段性里程碑"，不是每帧都标

## 指针命名约定
- 单层循环：i, j
- 双指针：left/right 或 L/R
- 二分查找：i, j, m（或 left, right, mid）
- 快排分区：low, high, i, j（或 left, right, i, j）
- 选择排序：i, min（或 right, max）
- 插入排序：i, j, t（t 是待插入值）

## data.label 的使用
- 查找类：显示 target 值和比较结果（如 "7 < 9，向左找"）
- 排序类：一般不用 data.label，用 unsorted/sorted 边界即可
- LeetCode 题：用 cloned 对象里的 msg 字段代替 data.label

## 链表类字段搭配模式
- 单链表操作（visualizerType='linkedlist'）：cloned: [{value, next}] + highlights:[idx] + msg + lineNumber
  - cloned 是拍平数组，每个元素 {value, next}，next 是下一个节点的 value（不是引用），末节点 next 为 null
  - highlights 是节点索引数组
  - msg 字符串描述当前操作
- 多链表操作（visualizerType='linkedlist'）：cloned + cloned2 + merged + highlights + msg + lineNumber
  - cloned 是第一条链表，cloned2 是第二条，merged 是合并结果
  - highlights 标记当前操作的节点索引（对应 cloned 或 cloned2 中的位置）
  - 用 msg 说明比较和连接操作

## 通用链表处理模式（适用于任意链表代码，必须遵循）
链表代码可视化的核心难点在于：修改 next 指针会破坏链表结构，导致 cloneList 丢失节点。
以下是经过验证的通用模式，处理任意链表算法时都必须遵循：

### 必须实现的三个辅助函数（写法固定，不要改）
\`\`\`js
// 1. createList: 从数组构建链表，返回头节点
function createList(arr) {
  if (!arr || arr.length === 0) return null
  const nodes = arr.map(v => ({ value: v, next: null }))
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
  return nodes[0]
}
// 2. cloneList: 拍平链表为数组，从指定头节点遍历到末尾
function cloneList(head) {
  if (!head) return []
  const result = []
  let curr = head
  while (curr != null) {
    result.push({ value: curr.value, next: curr.next ? curr.next.value : null })
    curr = curr.next
  }
  return result
}
// 3. findIdx: 查找节点在链表中的索引（用 === 引用比较，不要用值比较）
function findIdx(head, node) {
  if (!node) return -1
  let curr = head, idx = 0
  while (curr != null) {
    if (curr === node) return idx
    curr = curr.next; idx++
  }
  return -1
}
\`\`\`

### 推帧时序原则（关键，违反会导致动画错误）
1. **先保存 next，再修改指针**：任何修改 curr.next 的操作前，必须先 const nextNode = curr.next
   - 错误：curr.next = prev; curr = curr.next  // BUG！curr.next 已变成 prev
   - 正确：const nextNode = curr.next; curr.next = prev; curr = nextNode
2. **修改结构后立即推帧**：每次修改 next 指针后，立即 d.add 推一帧展示新结构
3. **用双链表视图避免节点丢失**：
   - 单链表反转/修改场景：用 cloned 显示"未处理部分"，cloned2 显示"已处理部分"
   - 这样节点不会丢失，且能清晰看到节点从一部分"移动"到另一部分
4. **多链表合并场景：不修改原链表**：
   - merged 链表用新建节点 { value, next: null }，不要直接拼接原链表节点
   - 否则原链表结构被破坏，cloned/cloned2 推帧会混乱

### 常见错误警告
- 错误1：cloneList 用值比较找节点 → 重复值会找错。必须用 === 引用比较
- 错误2：findIdx 在修改 next 后调用 → 找不到节点或索引错乱。必须在修改前保存 nextNode
- 错误3：mergeTwoLists 直接 tail.next = aPtr → 原链表被破坏。应 tail.next = { value: aPtr.value, next: null }
- 错误4：反转链表只展示从 head 开始的部分 → head 后的节点会丢失。必须用双链表视图`

/**
 * 精选示例：覆盖排序、查找、树、LeetCode 四大类别
 */
export const ALGO_EXAMPLES = [
  {
    name: '冒泡排序（交换排序类典型）',
    userCode: `function bubbleSort(arr) {
  const n = arr.length
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        const t = arr[j]
        arr[j] = arr[j + 1]
        arr[j + 1] = t
      }
    }
  }
  return arr
}`,
    visualizerType: 'array',
    inputData: [5, 3, 8, 1, 9, 2, 7],
    explanation: '学习要点：1) 用 unsorted 标记已排序边界；2) pointers 标记 i/j；3) highlights 标记比较和交换的元素；4) 每轮结束打 keyframe；5) 交换前后各推一帧',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const n = a.length - 1
  d.add({ array: a, unsorted: n, lineNumber: 1 }, frameRenderer)
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < n - i; j++) {
      d.add({ array: a, pointers: [{ index: j, text: 'j' }, { index: j + 1, text: 'j+1' }], unsorted: n - i, lineNumber: 3 }, frameRenderer)
      if (a[j] > a[j + 1]) {
        d.add({ array: a, pointers: [{ index: j, text: 'j' }, { index: j + 1, text: 'j+1' }], highlights: [j, j + 1], unsorted: n - i, lineNumber: 4 }, frameRenderer)
        const t = a[j]
        a[j] = a[j + 1]
        a[j + 1] = t
        d.add({ array: a, pointers: [{ index: j, text: 'j' }, { index: j + 1, text: 'j+1' }], highlights: [j, j + 1], unsorted: n - i, lineNumber: 5 }, frameRenderer)
      }
    }
    d.add({ array: a, unsorted: n - i - 1, lineNumber: 7, keyframe: true }, frameRenderer)
  }
  d.add({ array: a, unsorted: -1, lineNumber: 9, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '快速排序（分治类典型，用 sorts 集合）',
    userCode: `function quickSort(arr, low, high) {
  if (low < high) {
    const pi = partition(arr, low, high)
    quickSort(arr, low, pi - 1)
    quickSort(arr, pi + 1, high)
  }
}
function partition(arr, low, high) {
  const pivot = arr[high]
  let i = low - 1
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++
      [arr[i], arr[j]] = [arr[j], arr[i]]
    }
  }
  [arr[i+1], arr[high]] = [arr[high], arr[i+1]]
  return i + 1
}`,
    visualizerType: 'array',
    inputData: [5, 3, 8, 1, 9, 2, 7],
    explanation: '学习要点：1) 用 sorts 数组累积记录已排序位置（而非 unsorted 边界）；2) partition 时四指针 low/high/i/j 同时显示；3) 每次比较和交换都推帧；4) 分区完成后把 pivot 位置加入 sorts；5) 快排不用 keyframe，用 sorts 集合代替',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const sortedSet = new Set()
  function partition(low, high) {
    const pivot = a[high]
    d.add({ array: a, pointers: [{ index: low, text: 'low' }, { index: high, text: 'high' }, { index: high, text: 'pivot' }], sorts: [...sortedSet], lineNumber: 8 }, frameRenderer)
    let i = low - 1
    for (let j = low; j < high; j++) {
      d.add({ array: a, pointers: [{ index: low, text: 'low' }, { index: high, text: 'high' }, { index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [j, high], sorts: [...sortedSet], lineNumber: 11 }, frameRenderer)
      if (a[j] < pivot) {
        i++
        d.add({ array: a, pointers: [{ index: low, text: 'low' }, { index: high, text: 'high' }, { index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [i, j], sorts: [...sortedSet], lineNumber: 13 }, frameRenderer)
        const t = a[i]; a[i] = a[j]; a[j] = t
        d.add({ array: a, pointers: [{ index: low, text: 'low' }, { index: high, text: 'high' }, { index: i, text: 'i' }, { index: j, text: 'j' }], highlights: [i, j], sorts: [...sortedSet], lineNumber: 14 }, frameRenderer)
      }
    }
    const t = a[i + 1]; a[i + 1] = a[high]; a[high] = t
    sortedSet.add(i + 1)
    d.add({ array: a, pointers: [{ index: i + 1, text: 'pi' }], highlights: [i + 1], sorts: [...sortedSet], lineNumber: 17 }, frameRenderer)
    return i + 1
  }
  function quickSort(low, high) {
    if (low >= high) {
      if (low === high) sortedSet.add(low)
      d.add({ array: a, sorts: [...sortedSet], lineNumber: 2 }, frameRenderer)
      return
    }
    d.add({ array: a, pointers: [{ index: low, text: 'low' }, { index: high, text: 'high' }], sorts: [...sortedSet], lineNumber: 3, keyframe: true }, frameRenderer)
    const pi = partition(low, high)
    quickSort(low, pi - 1)
    quickSort(pi + 1, high)
  }
  d.add({ array: a, lineNumber: 1 }, frameRenderer)
  quickSort(0, a.length - 1)
  d.add({ array: a, sorts: [...sortedSet], lineNumber: 6, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '二分查找（查找类典型，固定高度柱）',
    userCode: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1
  while (left <= right) {
    const mid = (left + right) >> 1
    if (arr[mid] === target) return mid
    else if (arr[mid] < target) left = mid + 1
    else right = mid - 1
  }
  return -1
}`,
    visualizerType: 'array',
    inputData: [1, 3, 5, 7, 9, 11, 13, 15],
    explanation: '学习要点：1) 查找类用固定高度柱（不需要 unsorted/sorted）；2) pointers 同时标记 left/right/mid 三个指针；3) 命中时用 highlights 标记找到的位置；4) 每次更新 left/right 后都推帧；5) 用 data.label 显示当前比较结果',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const target = 7
  d.add({ array: a, data: { label: 'target = ' + target }, lineNumber: 1 }, frameRenderer)
  let left = 0, right = a.length - 1
  while (left <= right) {
    d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], lineNumber: 3 }, frameRenderer)
    const mid = (left + right) >>> 1
    d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }, { index: mid, text: 'M' }], lineNumber: 4 }, frameRenderer)
    if (a[mid] === target) {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }, { index: mid, text: 'M' }], highlights: [mid], data: { label: '找到了！' }, lineNumber: 5, keyframe: true }, frameRenderer)
      return mid
    } else if (a[mid] < target) {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }, { index: mid, text: 'M' }], highlights: [mid], data: { label: a[mid] + ' < ' + target + '，向右找' }, lineNumber: 6 }, frameRenderer)
      left = mid + 1
    } else {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }, { index: mid, text: 'M' }], highlights: [mid], data: { label: a[mid] + ' > ' + target + '，向左找' }, lineNumber: 8 }, frameRenderer)
      right = mid - 1
    }
  }
  d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], data: { label: '未找到' }, lineNumber: 11, keyframe: true }, frameRenderer)
  return -1
}`
  },
  {
    name: '两数之和（LeetCode 数组题典型，cloned 快照模式）',
    userCode: `function twoSum(nums, target) {
  let left = 0, right = nums.length - 1
  while (left < right) {
    const sum = nums[left] + nums[right]
    if (sum === target) return [left, right]
    else if (sum < target) left++
    else right--
  }
  return []
}`,
    visualizerType: 'array',
    inputData: [2, 7, 11, 15],
    explanation: '学习要点：1) LeetCode 题可以用 cloned: clone({自定义字段}) 封装复合状态；2) 但简单数组题也可以直接用 array+pointers+highlights+data.label；3) 这里用后者更简洁；4) 命中时推 keyframe',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const target = 9
  d.add({ array: a, data: { label: 'target = ' + target }, lineNumber: 1, keyframe: true }, frameRenderer)
  let left = 0, right = a.length - 1
  while (left < right) {
    const sum = a[left] + a[right]
    d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], highlights: [left, right], data: { label: a[left] + '+' + a[right] + '=' + sum }, lineNumber: 4 }, frameRenderer)
    if (sum === target) {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], highlights: [left, right], data: { label: '找到解 [' + left + ',' + right + ']' }, lineNumber: 5, keyframe: true }, frameRenderer)
      return [left, right]
    } else if (sum < target) {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], data: { label: sum + ' < ' + target + '，L右移' }, lineNumber: 6 }, frameRenderer)
      left++
    } else {
      d.add({ array: a, pointers: [{ index: left, text: 'L' }, { index: right, text: 'R' }], data: { label: sum + ' > ' + target + '，R左移' }, lineNumber: 7 }, frameRenderer)
      right--
    }
  }
  d.add({ array: a, data: { label: '无解' }, lineNumber: 9, keyframe: true }, frameRenderer)
  return []
}`
  },
  {
    name: 'BST 插入（树类典型，cloned + status 位掩码）',
    userCode: `public TreeNode insert(TreeNode node, int key) {
  if (node == null) return new TreeNode(key);
  if (key < node.key) node.left = insert(node.left, key);
  else if (key > node.key) node.right = insert(node.right, key);
  return node;
}`,
    visualizerType: 'tree',
    inputData: [5, 3, 8, 1, 4, null, 9],
    explanation: '学习要点：1) 树类用 cloned: clone(root) 推帧，root 是根节点对象；2) 节点结构 {txt, left, right, status, highlight}；3) status 位掩码：2=向左走, 4=向右走, 1=找到；4) 每次方向决策都推帧；5) buildTree 从层序数组构建树',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  function buildTree(arr) {
    if (!arr || arr.length === 0) return null
    const nodes = arr.map(v => v == null ? null : { txt: String(v), left: null, right: null, status: 0, highlight: false })
    for (let i = 0; i < arr.length; i++) {
      if (nodes[i] == null) continue
      const li = 2 * i + 1, ri = 2 * i + 2
      if (li < arr.length) nodes[i].left = nodes[li]
      if (ri < arr.length) nodes[i].right = nodes[ri]
    }
    return nodes[0]
  }
  function insert(node, key) {
    if (node == null) return { txt: String(key), left: null, right: null, status: 0, highlight: true }
    node.highlight = true
    d.add({ cloned: clone(root), lineNumber: 2 }, frameRenderer)
    if (key < parseInt(node.txt)) {
      node.status = 2
      d.add({ cloned: clone(root), lineNumber: 3 }, frameRenderer)
      node.status = 0
      node.left = insert(node.left, key)
    } else if (key > parseInt(node.txt)) {
      node.status = 4
      d.add({ cloned: clone(root), lineNumber: 4 }, frameRenderer)
      node.status = 0
      node.right = insert(node.right, key)
    }
    node.highlight = false
    return node
  }
  const root = buildTree(a)
  d.add({ cloned: clone(root), lineNumber: 1, keyframe: true }, frameRenderer)
  insert(root, 6)
  d.add({ cloned: clone(root), lineNumber: 6, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '反转链表（单链表 LeetCode 题典型，双链表视图）',
    userCode: `function reverseList(head) {
  let prev = null, curr = head
  while (curr != null) {
    const next = curr.next
    curr.next = prev
    prev = curr
    curr = next
  }
  return prev
}`,
    visualizerType: 'linkedlist',
    inputData: [1, 2, 3, 4, 5],
    explanation: '学习要点：1) 用双链表视图避免节点丢失：cloned=未反转部分(从curr遍历), cloned2=已反转部分(从prev遍历)；2) 关键时序：先 const nextNode = curr.next 保存，再 curr.next = prev 修改，最后 curr = nextNode 前进；3) 反转过程中 head 指向的链表会断开，所以不能只克隆 head；4) 每次修改 next 后立即推帧展示新结构；5) highlights:[0] 标记未反转部分的头节点(即当前操作节点)',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  function createList(arr) {
    if (!arr || arr.length === 0) return null
    const nodes = arr.map(v => ({ value: v, next: null }))
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
    return nodes[0]
  }
  function cloneList(head) {
    if (!head) return []
    const result = []
    let curr = head
    while (curr != null) {
      result.push({ value: curr.value, next: curr.next ? curr.next.value : null })
      curr = curr.next
    }
    return result
  }
  const head = createList(a)
  d.add({ cloned: cloneList(head), cloned2: [], highlights: [0], msg: '初始: prev=null, curr=head', lineNumber: 1 }, frameRenderer)
  let prev = null, curr = head
  while (curr != null) {
    const nextNode = curr.next
    d.add({ cloned: cloneList(curr), cloned2: cloneList(prev), highlights: [0], msg: '保存 next = curr.next', lineNumber: 3 }, frameRenderer)
    curr.next = prev
    d.add({ cloned: cloneList(nextNode), cloned2: cloneList(curr), highlights: [], msg: '翻转: curr.next = prev', lineNumber: 4 }, frameRenderer)
    prev = curr
    curr = nextNode
    d.add({ cloned: cloneList(curr), cloned2: cloneList(prev), highlights: [], msg: '前进: prev=curr, curr=next', lineNumber: 5 }, frameRenderer)
  }
  d.add({ cloned: [], cloned2: cloneList(prev), highlights: [], msg: '完成: 新 head = prev', lineNumber: 8, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '合并两个有序链表（多链表 LeetCode 题典型，不修改原链表）',
    userCode: `public ListNode mergeTwoLists(ListNode a, ListNode b) {
    if (a == null || b == null) {
        return a != null ? a : b;
    }
    ListNode head = new ListNode(0);
    ListNode tail = head, aPtr = a, bPtr = b;
    while (aPtr != null && bPtr != null) {
        if (aPtr.val < bPtr.val) {
            tail.next = aPtr;
            aPtr = aPtr.next;
        } else {
            tail.next = bPtr;
            bPtr = bPtr.next;
        }
        tail = tail.next;
    }
    tail.next = (aPtr != null ? aPtr : bPtr);
    return head.next;
}`,
    visualizerType: 'linkedlist',
    inputData: [1, 2, 4],
    explanation: '学习要点：1) 多链表用 cloned(剩余list1) + cloned2(剩余list2) + merged(已合并) 三字段同时推帧；2) 关键原则：merged 用新建节点 { value, next: null }，绝不直接 tail.next = aPtr，否则原链表被破坏；3) cloned 显示从 aPtr 开始的剩余部分，节点"移动"到 merged 时从 cloned 消失；4) highlights:[0] 同时高亮两条链表的头节点(参与比较的节点)；5) 拼接剩余部分时也用新建节点循环复制',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  function createList(arr) {
    if (!arr || arr.length === 0) return null
    const nodes = arr.map(v => ({ value: v, next: null }))
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
    return nodes[0]
  }
  function cloneList(head) {
    if (!head) return []
    const result = []
    let curr = head
    while (curr != null) {
      result.push({ value: curr.value, next: curr.next ? curr.next.value : null })
      curr = curr.next
    }
    return result
  }
  const list1 = createList(a)
  const list2 = createList([1, 3, 4])
  const dummy = { value: 0, next: null }
  let tail = dummy, aPtr = list1, bPtr = list2
  d.add({ cloned: cloneList(aPtr), cloned2: cloneList(bPtr), merged: [], highlights: [0], msg: '初始化: tail=dummy, aPtr=a, bPtr=b', lineNumber: 1 }, frameRenderer)
  while (aPtr != null && bPtr != null) {
    if (aPtr.value < bPtr.value) {
      d.add({ cloned: cloneList(aPtr), cloned2: cloneList(bPtr), merged: cloneList(dummy.next), highlights: [0], msg: aPtr.value + ' < ' + bPtr.value + '，取 aPtr', lineNumber: 8 }, frameRenderer)
      tail.next = { value: aPtr.value, next: null }
      aPtr = aPtr.next
    } else {
      d.add({ cloned: cloneList(aPtr), cloned2: cloneList(bPtr), merged: cloneList(dummy.next), highlights: [0], msg: aPtr.value + ' >= ' + bPtr.value + '，取 bPtr', lineNumber: 11 }, frameRenderer)
      tail.next = { value: bPtr.value, next: null }
      bPtr = bPtr.next
    }
    tail = tail.next
    d.add({ cloned: cloneList(aPtr), cloned2: cloneList(bPtr), merged: cloneList(dummy.next), highlights: [], msg: 'tail 前进', lineNumber: 14 }, frameRenderer)
  }
  let remain = aPtr != null ? aPtr : bPtr
  while (remain != null) {
    tail.next = { value: remain.value, next: null }
    tail = tail.next
    remain = remain.next
  }
  d.add({ cloned: cloneList(aPtr), cloned2: cloneList(bPtr), merged: cloneList(dummy.next), highlights: [], msg: '拼接剩余部分', lineNumber: 16, keyframe: true }, frameRenderer)
  d.add({ cloned: [], cloned2: [], merged: cloneList(dummy.next), highlights: [], msg: '完成合并', lineNumber: 17, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '计算按键次数（纯计算类典型，table 变量状态表）',
    userCode: `class Solution {
    public int minimumPushes(String word) {
        int n = word.length();
        int ans = 0;
        for (int i = 0; i < n; i++) {
            ans += i / 8 + 1;
        }
        return ans;
    }
}`,
    visualizerType: 'table',
    inputData: [97, 108, 105, 99, 101],
    explanation: '学习要点：1) 纯计算/数学/字符串遍历类代码用 table 变量状态表，不要强行套数组；2) 帧字段：rows: [{name, value}] + highlights: [idx] + msg + lineNumber；3) rows 每行一个变量，highlights 标记当前变化的变量行索引；4) 每次循环推一帧，展示所有变量的当前值；5) inputData 传字符的 charCode 数组（避免字符串拆分问题）；6) 代码内把 charCode 转回字符显示',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const word = a.map(c => String.fromCharCode(c)).join('')
  const n = word.length
  let ans = 0
  d.add({ rows: [{name:'n', value:n},{name:'ans', value:0},{name:'i', value:'-'},{name:'char', value:'-'},{name:'push', value:'-'},{name:'word', value:word}], highlights: [1], msg: '初始化: ans=0, n=' + n, lineNumber: 2 }, frameRenderer)
  for (let i = 0; i < n; i++) {
    const push = Math.floor(i / 8) + 1
    d.add({ rows: [{name:'n', value:n},{name:'ans', value:ans},{name:'i', value:i},{name:'char', value:word[i]},{name:'push', value:push},{name:'word', value:word}], highlights: [2,3,4], msg: 'i=' + i + ', char=' + word[i] + ', push=' + push, lineNumber: 5 }, frameRenderer)
    ans += push
    d.add({ rows: [{name:'n', value:n},{name:'ans', value:ans},{name:'i', value:i},{name:'char', value:word[i]},{name:'push', value:push},{name:'word', value:word}], highlights: [1], msg: 'ans += ' + push + ' → ans=' + ans, lineNumber: 6 }, frameRenderer)
  }
  d.add({ rows: [{name:'n', value:n},{name:'ans', value:ans},{name:'i', value:'-'},{name:'char', value:'-'},{name:'push', value:'-'},{name:'word', value:word}], highlights: [1], msg: '完成: ans=' + ans, lineNumber: 8, keyframe: true }, frameRenderer)
  return ans
}`
  },
  {
    name: '并查集 union-find（array 类型，展示 fa 数组变化）',
    userCode: `class Solution {
    private int[] fa;
    private int find(int x) {
        if (fa[x] != x) {
            fa[x] = find(fa[x]);
        }
        return fa[x];
    }
    private void union(int x, int y) {
        x = find(x);
        y = find(y);
        if (x == y) return;
        fa[y] = x;
    }
    public int countComponents(int n, int[][] edges) {
        fa = new int[n];
        for (int i = 0; i < n; i++) fa[i] = i;
        for (int[] e : edges) union(e[0], e[1]);
        int ans = 0;
        for (int i = 0; i < n; i++) {
            if (fa[i] == i) ans++;
        }
        return ans;
    }
}`,
    visualizerType: 'array',
    inputData: [0, 1, 2, 3, 4],
    explanation: '学习要点：1) 并查集用 array 类型，展示 fa[] 数组的变化；2) inputData 传 [0,1,2,3,4] 表示初始每个节点自成一族；3) edges 在代码内硬编码，不通过 inputData 传；4) find 路径压缩：递归返回后高亮 fa[x] 被更新的位置；5) union 合并：合并前后各推一帧，pointers 标记 x/y 根节点，highlights 标记 fa[y]=x；6) 简化原则：只展示核心步骤，跳过 Java 的 class/Map 等语法',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  const n = a.length
  const fa = a.slice()
  const edges = [[0,1],[2,3],[1,3]]
  function find(x) {
    if (fa[x] !== x) {
      const root = find(fa[x])
      fa[x] = root
      d.add({ array: fa.slice(), pointers: [{index: x, text: 'x'}, {index: root, text: 'root'}], highlights: [x], msg: '路径压缩: fa[' + x + '] = ' + root, lineNumber: 5 }, frameRenderer)
      return root
    }
    return x
  }
  d.add({ array: fa.slice(), msg: '初始化: fa[i]=i', lineNumber: 2, keyframe: true }, frameRenderer)
  for (const e of edges) {
    const x = find(e[0])
    const y = find(e[1])
    d.add({ array: fa.slice(), pointers: [{index: x, text: 'x'}, {index: y, text: 'y'}], highlights: [x, y], msg: 'union(' + e[0] + ',' + e[1] + '): root_x=' + x + ', root_y=' + y, lineNumber: 8 }, frameRenderer)
    if (x !== y) {
      fa[y] = x
      d.add({ array: fa.slice(), pointers: [{index: x, text: 'x'}, {index: y, text: 'y'}], highlights: [y], msg: 'fa[' + y + '] = ' + x, lineNumber: 11, keyframe: true }, frameRenderer)
    } else {
      d.add({ array: fa.slice(), highlights: [x], msg: '同根，跳过', lineNumber: 10 }, frameRenderer)
    }
  }
  let ans = 0
  for (let i = 0; i < n; i++) {
    if (fa[i] === i) ans++
    d.add({ array: fa.slice(), pointers: [{index: i, text: 'i'}], highlights: fa[i] === i ? [i] : [], msg: 'fa[' + i + ']=' + fa[i] + (fa[i] === i ? ' → 根，ans=' + ans : ''), lineNumber: 14 }, frameRenderer)
  }
  d.add({ array: fa.slice(), msg: '连通分量数: ' + ans, lineNumber: 17, keyframe: true }, frameRenderer)
  return ans
}`
  },
  {
    name: '模式匹配替换 replaceAll1（朴素逐个比较，三行视图）',
    userCode: `public void replaceAll1(SinglyList<T> pattern, SinglyList<T> list) {
    if (pattern == null || list == null)
        throw new NullPointerException("pattern 或 list 不能为 null");
    if (pattern.isEmpty()) return;
    Node<T> front = this.head;
    while (front.next != null) {
        Node<T> p = front.next;
        Node<T> q = pattern.head.next;
        while (p != null && q != null && p.data.equals(q.data)) {
            p = p.next;
            q = q.next;
        }
        if (q == null) {
            Node<T> after = p;
            Node<T> rear = front;
            for (Node<T> r = list.head.next; r != null; r = r.next) {
                rear.next = new Node<>(r.data, null);
                rear = rear.next;
            }
            rear.next = after;
            front = rear;
        } else {
            front = front.next;
        }
    }
}`,
    visualizerType: 'linkedlist',
    inputData: [1, 2, 3, 2, 3, 5],
    explanation: '学习要点：1) 模式匹配替换用三行视图 cloned=原链表, cloned2=pattern, merged=替换结果；2) labels 给三行命名 原链表/pattern/结果；3) 匹配段用 markers/markers2 标红，替换插入用 markers3 标红，最终 mergedDone:true 变绿；4) 只有原链表来自 inputData(a)，pattern 与替换内容硬编码；5) 匹配成功/失败各推一帧；6) 替换结果新建节点深拷贝，不改原链表',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  function createList(arr) {
    if (!arr || arr.length === 0) return null
    const nodes = arr.map(v => ({ value: v, next: null }))
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
    return nodes[0]
  }
  function cloneList(head) {
    if (!head) return []
    const result = []
    let curr = head
    while (curr != null) {
      result.push({ value: curr.value, next: curr.next ? curr.next.value : null })
      curr = curr.next
    }
    return result
  }
  const pattern = [2, 3]
  const replacement = [8, 9]
  const labels = ['原链表', 'pattern', '结果']
  const head = createList(a)
  const dummy = { value: 0, next: head }
  const resultHead = { value: 0, next: null }
  let resultTail = resultHead
  let front = dummy
  d.add({ cloned: cloneList(front.next), cloned2: cloneList(createList(pattern)), merged: [], labels, msg: '初始化: front=head, pattern=[' + pattern + ']', lineNumber: 1, keyframe: true }, frameRenderer)
  while (front.next != null) {
    let p = front.next, q = 0, ok = true
    while (p != null && q < pattern.length && p.value === pattern[q]) { p = p.next; q++ }
    ok = (q === pattern.length)
    const seg = ok ? pattern.map((_, k) => k) : []
    d.add({ cloned: cloneList(front.next), cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, highlights: [0], markers: seg, markers2: seg, mergedDone: false, msg: ok ? '匹配成功: 原链表前 ' + pattern.length + ' 位 == pattern' : '匹配失败: front 右移一位', lineNumber: 5 }, frameRenderer)
    if (ok) {
      for (const v of replacement) { resultTail.next = { value: v, next: null }; resultTail = resultTail.next }
      front = { next: p }
      d.add({ cloned: cloneList(front.next), cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, markers3: replacement.map((_, k) => k), mergedDone: false, msg: '替换: 追加 [' + replacement + ']，front 跳到匹配段之后', lineNumber: 8 }, frameRenderer)
    } else {
      resultTail.next = { value: front.next.value, next: null }
      resultTail = resultTail.next
      front = front.next
      d.add({ cloned: cloneList(front.next), cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, markers3: [cloneList(resultHead.next).length - 1], mergedDone: false, msg: '不匹配: 复制当前节点到结果, front 右移', lineNumber: 12 }, frameRenderer)
    }
  }
  d.add({ cloned: [], cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, mergedDone: true, msg: '完成替换', lineNumber: 15, keyframe: true }, frameRenderer)
}`
  },
  {
    name: '模式匹配替换 replaceAll2（KMP，next 数组 + isStart 重建）',
    userCode: `public void replaceAll2(SinglyList<T> pattern, SinglyList<T> list) {
    if (pattern == null || list == null)
        throw new NullPointerException("pattern 或 list 不能为 null");
    int m = pattern.size();
    if (m == 0) return;
    int n = this.size();
    T[] text = (T[]) new Object[n];
    Node<T> p = this.head.next;
    for (int i = 0; i < n; i++) { text[i] = p.data; p = p.next; }
    T[] pat = (T[]) new Object[m];
    Node<T> q = pattern.head.next;
    for (int i = 0; i < m; i++) { pat[i] = q.data; q = q.next; }
    int[] next = new int[m];
    next[0] = 0;
    for (int i = 1, j = 0; i < m; ) {
        if (pat[i].equals(pat[j])) { next[i++] = ++j; }
        else if (j > 0) { j = next[j - 1]; }
        else { next[i++] = 0; }
    }
    boolean[] isStart = new boolean[n];
    int i = 0, j = 0;
    while (i < n) {
        if (text[i].equals(pat[j])) {
            i++; j++;
            if (j == m) { isStart[i - m] = true; j = 0; }
        } else if (j > 0) { j = next[j - 1]; }
        else { i++; }
    }
    Node<T> newHead = new Node<>();
    Node<T> rear = newHead;
    i = 0;
    while (i < n) {
        if (isStart[i]) {
            for (Node<T> r = list.head.next; r != null; r = r.next) {
                rear.next = new Node<>(r.data, null);
                rear = rear.next;
            }
            i += m;
        } else {
            rear.next = new Node<>(text[i], null);
            rear = rear.next;
            i++;
        }
    }
    this.head.next = newHead.next;
}`,
    visualizerType: 'linkedlist',
    inputData: [1, 2, 3, 2, 3, 5],
    explanation: '学习要点：1) KMP 替换先用 highlights2 标 pattern 上的 i/j 展示 next 数组计算，msg 写 next 值；2) 再按 isStart 标记重建：命中处跳过 m 位并深拷贝替换内容，否则复制原节点；3) 三行视图 labels=原链表/pattern/结果，markers3 标刚插入节点，最终 mergedDone:true；4) 只有原链表来自 inputData(a)，pattern 与替换内容硬编码',
    visualCode: `function generatedAlgo(d, a, frameRenderer) {
  function createList(arr) {
    if (!arr || arr.length === 0) return null
    const nodes = arr.map(v => ({ value: v, next: null }))
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
    return nodes[0]
  }
  function cloneList(head) {
    if (!head) return []
    const result = []
    let curr = head
    while (curr != null) {
      result.push({ value: curr.value, next: curr.next ? curr.next.value : null })
      curr = curr.next
    }
    return result
  }
  const pattern = [2, 3]
  const replacement = [8, 9]
  const labels = ['原链表', 'pattern', '结果']
  const text = a.slice()
  const m = pattern.length, n = text.length
  const next = new Array(m).fill(0)
  for (let i = 1, j = 0; i < m; ) {
    d.add({ cloned: cloneList(createList(a)), cloned2: cloneList(createList(pattern)), merged: [], labels, highlights2: [i, j], msg: 'next[' + i + ']: pat[' + i + '] vs pat[' + j + ']', lineNumber: 8 }, frameRenderer)
    if (pattern[i] === pattern[j]) { next[i++] = ++j }
    else if (j > 0) { j = next[j - 1] }
    else { next[i++] = 0 }
  }
  const isStart = new Array(n).fill(false)
  let i = 0, j = 0
  while (i < n) {
    if (text[i] === pattern[j]) {
      i++; j++
      if (j === m) { isStart[i - m] = true; j = 0 }
    } else if (j > 0) { j = next[j - 1] }
    else { i++ }
  }
  const resultHead = { value: 0, next: null }
  let tail = resultHead
  i = 0
  d.add({ cloned: cloneList(createList(a)), cloned2: cloneList(createList(pattern)), merged: [], labels, msg: 'next=' + JSON.stringify(next) + ', 按 isStart 重建', lineNumber: 12, keyframe: true }, frameRenderer)
  while (i < n) {
    if (isStart[i]) {
      for (const v of replacement) { tail.next = { value: v, next: null }; tail = tail.next }
      d.add({ cloned: cloneList(createList(a.slice(i + m))), cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, markers: text.slice(i, i + m).map((_, k) => k), markers3: replacement.map((_, k) => k), mergedDone: false, msg: 'isStart[' + i + ']=true, 跳过 ' + m + ' 位并插入 [' + replacement + ']', lineNumber: 16 }, frameRenderer)
      i += m
    } else {
      tail.next = { value: text[i], next: null }; tail = tail.next
      d.add({ cloned: cloneList(createList(a.slice(i + 1))), cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, markers3: [cloneList(resultHead.next).length - 1], mergedDone: false, msg: 'isStart[' + i + ']=false, 复制 ' + text[i], lineNumber: 18 }, frameRenderer)
      i++
    }
  }
  d.add({ cloned: [], cloned2: cloneList(createList(pattern)), merged: cloneList(resultHead.next), labels, mergedDone: true, msg: '完成重建 (KMP)', lineNumber: 20, keyframe: true }, frameRenderer)
}`
  }
]

/**
 * 把示例和风格规律格式化为 prompt 中的学习材料
 * @returns {string} 拼接好的文本
 */
export function formatExamplesForPrompt() {
  const examplesText = ALGO_EXAMPLES.map((ex, idx) => {
    return `## 示例 ${idx + 1}：${ex.name}
${ex.explanation}

用户输入代码：
\`\`\`
${ex.userCode}
\`\`\`

对应的 DSPlay 可视化代码（visualizerType="${ex.visualizerType}", inputData=${JSON.stringify(ex.inputData)}）：
\`\`\`js
${ex.visualCode}
\`\`\`
`
  }).join('\n---\n\n')

  return STYLE_RULES + '\n\n---\n\n# 具体示例\n\n' + examplesText
}
