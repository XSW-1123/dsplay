/**
 * 算法元数据：英文名、复杂度、参数中文标签、按钮提示与按钮动作配置。
 * 从 VisualizerPage.vue 抽取，便于统一维护（数据驱动 UI，模板零硬编码）。
 * @module data/algorithmMeta.js
 */

/**
 * 单个操作按钮/输入框的配置项（ALGORITHM_ACTIONS 的元素）。
 * @typedef {Object} ActionConfig
 * @property {'input'|'button'} type 控件类型
 * @property {string} [model] type=input 时绑定的响应式输入模型名（对应 VisualizerPage 的 inputModels）
 * @property {string} [placeholder] input 占位符
 * @property {'text'|'number'} [inputType] input 类型
 * @property {number} [width] input 宽度
 * @property {string} label type=button 时按钮文案
 * @property {string} handler type=button 时处理函数名（取 useAlgorithmOps 返回值中的同名方法）
 * @property {Array<string>} [args] 传给 handler 的参数
 */

export const EN_NAMES = {
  sort_bubble: 'Bubble Sort', sort_selection: 'Selection Sort', sort_insertion: 'Insertion Sort',
  sort_shell: 'Shell Sort', sort_merge: 'Merge Sort', sort_quick: 'Quick Sort', sort_heap: 'Heap Sort',
  search_binary: 'Binary Search', search_binary_left: 'Leftmost Binary Search', search_binary_right: 'Rightmost Binary Search',
  ds_dynamic_array: 'Dynamic Array', ds_linked_list: 'Singly Linked List', ds_doubly_linked: 'Doubly Linked List',
  ds_floyd_cycle: 'Floyd Cycle Detection', ds_heap_max: 'Max Heap', ds_pq_heap: 'Priority Queue', ds_hashtable: 'Hash Table', ds_heap_min: 'Min Heap',
  tree_binary: 'Binary Tree Traversal', tree_bst: 'Binary Search Tree', tree_avl: 'AVL Tree', tree_redblack: 'Red-Black Tree', tree_23: '2-3 Tree', tree_btree: 'B-Tree',
  graph_dijkstra: 'Dijkstra', graph_bellmanford: 'Bellman-Ford', graph_floyd: 'Floyd', graph_prim: 'Prim', graph_kruskal: 'Kruskal', graph_bfs: 'BFS', graph_dfs: 'DFS',
  leetcode_146: 'LRU Cache', leetcode_11: 'Container With Most Water', leetcode_46: 'Permutations', leetcode_28: 'KMP', leetcode_5: 'Longest Palindromic Substring',
  leetcode_15: '3Sum', leetcode_42: 'Trapping Rain Water', leetcode_239: 'Sliding Window Max', leetcode_51: 'N-Queens',
  leetcode_460: 'LFU Cache', leetcode_155: 'Min Stack', leetcode_1206: 'Skip List', leetcode_355: 'Merge K Sorted Lists',
  leetcode_18: '4Sum', leetcode_167: 'Two Sum II', leetcode_283: 'Move Zeroes', leetcode_14: 'Longest Common Prefix',
  leetcode_76: 'Minimum Window Substring', leetcode_121: 'Best Time to Buy and Sell Stock I',
  leetcode_122: 'Best Time to Buy and Sell Stock II', leetcode_123: 'Best Time to Buy and Sell Stock III',
  leetcode_309: 'Best Time to Buy and Sell Stock with Cooldown', leetcode_714: 'Best Time to Buy and Sell Stock with Fee',
  leetcode_295: 'Find Median from Data Stream', leetcode_47: 'Permutations II', leetcode_39: 'Combination Sum',
  leetcode_77: 'Combinations', leetcode_37: 'Sudoku Solver', leetcode_98: 'Validate BST',
  leetcode_101: 'Symmetric Tree', leetcode_226: 'Invert Binary Tree', leetcode_1008: 'BST from Preorder',
  leetcode_322: 'Coin Change', leetcode_518: 'Coin Change II', leetcode_62: 'Unique Paths',
  leetcode_20: 'Valid Parentheses', leetcode_104: 'Maximum Depth of Binary Tree',
  leetcode_206: 'Reverse Linked List', leetcode_21: 'Merge Two Sorted Lists', leetcode_141: 'Linked List Cycle',
  leetcode_232: 'Implement Queue using Stacks', leetcode_225: 'Implement Stack using Queues',
  leetcode_105: 'Construct Binary Tree from Preorder and Inorder', leetcode_111: 'Minimum Depth of Binary Tree',
  sort_counting: 'Counting Sort', sort_bucket: 'Bucket Sort', sort_radix: 'Radix Sort',
  algorithm_dp_01knapsack: '0-1 Knapsack', algorithm_dp_complete_knapsack: 'Complete Knapsack',
  graph_union_find: 'Union-Find', graph_topological_sort: 'Topological Sort',
  recursion_hanoi: 'Tower of Hanoi',
  recursion_fibonacci: 'Fibonacci', huffman: 'Huffman Tree', binary_operation: 'Binary Operation', cache_line: 'Cache Line', lock_mechanism: 'Monitor Lock',
  leetcode_35: 'Search Insert Position', leetcode_34: 'Find First and Last Position', leetcode_344: 'Reverse String',
  leetcode_188: 'Best Time to Buy and Sell Stock IV', leetcode_300: 'Longest Increasing Subsequence', leetcode_198: 'House Robber',
  leetcode_40: 'Combination Sum II', leetcode_216: 'Combination Sum III',
  ds_queue_linked: 'Queue (Linked List)', ds_queue_array: 'Queue (Circular Array)',
  ds_stack_linked: 'Stack (Linked List)', ds_stack_array: 'Stack (Array)', ds_deque: 'Deque',
  dp_rod_cutting: 'Rod Cutting', dp_lcs: 'Longest Common Subsequence', dp_catalan: 'Catalan Number',
  dc_quick_select: 'Quick Select', dc_fast_pow: 'Fast Power', dc_sqrt: 'Sqrt(x)',
  greedy_activity: 'Activity Selection', greedy_fractional_knapsack: 'Fractional Knapsack',
}

export const COMPLEXITY = {
  sort_bubble: { time: 'O(n²)', space: 'O(1)' }, sort_selection: { time: 'O(n²)', space: 'O(1)' }, sort_insertion: { time: 'O(n²)', space: 'O(1)' },
  sort_shell: { time: 'O(n log²n)', space: 'O(1)' }, sort_merge: { time: 'O(n log n)', space: 'O(n)' }, sort_quick: { time: 'O(n log n)', space: 'O(log n)' }, sort_heap: { time: 'O(n log n)', space: 'O(1)' },
  search_binary: { time: 'O(log n)', space: 'O(1)' }, search_binary_left: { time: 'O(log n)', space: 'O(1)' }, search_binary_right: { time: 'O(log n)', space: 'O(1)' },
  ds_dynamic_array: { time: 'O(1) amortized', space: 'O(n)' }, ds_linked_list: { time: 'O(n)', space: 'O(n)' }, ds_doubly_linked: { time: 'O(n)', space: 'O(n)' },
  ds_floyd_cycle: { time: 'O(n)', space: 'O(1)' }, ds_heap_max: { time: 'O(log n)', space: 'O(n)' }, ds_pq_heap: { time: 'O(log n)', space: 'O(n)' }, ds_hashtable: { time: 'O(1)', space: 'O(n)' }, ds_heap_min: { time: 'O(log n)', space: 'O(n)' },
  tree_binary: { time: 'O(n)', space: 'O(h)' }, tree_bst: { time: 'O(log n)', space: 'O(n)' }, tree_avl: { time: 'O(log n)', space: 'O(n)' }, tree_redblack: { time: 'O(log n)', space: 'O(n)' }, tree_23: { time: 'O(log n)', space: 'O(n)' }, tree_btree: { time: 'O(log n)', space: 'O(n)' },
  graph_dijkstra: { time: 'O(E + V log V)', space: 'O(V)' }, graph_bellmanford: { time: 'O(VE)', space: 'O(V)' }, graph_floyd: { time: 'O(V³)', space: 'O(V²)' }, graph_prim: { time: 'O(E log V)', space: 'O(V)' }, graph_kruskal: { time: 'O(E log E)', space: 'O(V)' }, graph_bfs: { time: 'O(V + E)', space: 'O(V)' }, graph_dfs: { time: 'O(V + E)', space: 'O(V)' },
  leetcode_146: { time: 'O(1)', space: 'O(capacity)' }, leetcode_11: { time: 'O(n)', space: 'O(1)' }, leetcode_46: { time: 'O(n!)', space: 'O(n)' }, leetcode_28: { time: 'O(n + m)', space: 'O(m)' }, leetcode_5: { time: 'O(n²)', space: 'O(1)' },
  leetcode_15: { time: 'O(n²)', space: 'O(1)' }, leetcode_42: { time: 'O(n)', space: 'O(n)' }, leetcode_239: { time: 'O(n)', space: 'O(k)' }, leetcode_51: { time: 'O(n!)', space: 'O(n)' },
  leetcode_460: { time: 'O(log n)', space: 'O(capacity)' }, leetcode_155: { time: 'O(1)', space: 'O(n)' }, leetcode_1206: { time: 'O(log n)', space: 'O(n)' }, leetcode_355: { time: 'O(n log k)', space: 'O(n)' },
  leetcode_18: { time: 'O(n³)', space: 'O(1)' }, leetcode_167: { time: 'O(n)', space: 'O(1)' }, leetcode_283: { time: 'O(n)', space: 'O(1)' }, leetcode_14: { time: 'O(S)', space: 'O(1)' },
  leetcode_76: { time: 'O(n)', space: 'O(k)' }, leetcode_121: { time: 'O(n)', space: 'O(1)' }, leetcode_122: { time: 'O(n)', space: 'O(1)' }, leetcode_123: { time: 'O(n)', space: 'O(1)' },
  leetcode_309: { time: 'O(n)', space: 'O(n)' }, leetcode_714: { time: 'O(n)', space: 'O(1)' }, leetcode_295: { time: 'O(log n)', space: 'O(n)' }, leetcode_47: { time: 'O(n!)', space: 'O(n)' },
  leetcode_39: { time: 'O(2ⁿ)', space: 'O(n)' }, leetcode_77: { time: 'O(C(n,k))', space: 'O(k)' }, leetcode_37: { time: 'O(9ⁿ)', space: 'O(n²)' }, leetcode_98: { time: 'O(n)', space: 'O(h)' },
  leetcode_101: { time: 'O(n)', space: 'O(h)' }, leetcode_226: { time: 'O(n)', space: 'O(h)' }, leetcode_1008: { time: 'O(n)', space: 'O(h)' },
  leetcode_322: { time: 'O(Sn)', space: 'O(n)' }, leetcode_518: { time: 'O(Sn)', space: 'O(Sn)' }, leetcode_62: { time: 'O(mn)', space: 'O(mn)' },
  leetcode_20: { time: 'O(n)', space: 'O(n)' }, leetcode_104: { time: 'O(n)', space: 'O(h)' },
  leetcode_206: { time: 'O(n)', space: 'O(1)' }, leetcode_21: { time: 'O(n+m)', space: 'O(1)' },
  leetcode_141: { time: 'O(n)', space: 'O(1)' }, leetcode_232: { time: 'O(1) amortized', space: 'O(n)' },
  leetcode_225: { time: 'O(n)', space: 'O(n)' }, leetcode_105: { time: 'O(n)', space: 'O(n)' },
  leetcode_111: { time: 'O(n)', space: 'O(h)' },
  sort_counting: { time: 'O(n+k)', space: 'O(n+k)' }, sort_bucket: { time: 'O(n+k)', space: 'O(n+k)' },
  sort_radix: { time: 'O(d(n+k))', space: 'O(n+k)' },
  algorithm_dp_01knapsack: { time: 'O(nW)', space: 'O(nW)' }, algorithm_dp_complete_knapsack: { time: 'O(nW)', space: 'O(nW)' },
  graph_union_find: { time: 'O(α(n))', space: 'O(n)' }, graph_topological_sort: { time: 'O(V+E)', space: 'O(V)' },
  recursion_hanoi: { time: 'O(2ⁿ)', space: 'O(n)' },
  recursion_fibonacci: { time: 'O(2ⁿ)', space: 'O(n)' }, huffman: { time: 'O(n log n)', space: 'O(n)' }, binary_operation: { time: 'O(1)', space: 'O(1)' }, cache_line: { time: '—', space: '—' }, lock_mechanism: { time: '—', space: '—' },
  leetcode_35: { time: 'O(log n)', space: 'O(1)' }, leetcode_34: { time: 'O(log n)', space: 'O(1)' }, leetcode_344: { time: 'O(n)', space: 'O(1)' },
  leetcode_188: { time: 'O(nk)', space: 'O(k)' }, leetcode_300: { time: 'O(n²)', space: 'O(n)' }, leetcode_198: { time: 'O(n)', space: 'O(n)' },
  leetcode_40: { time: 'O(2ⁿ)', space: 'O(n)' }, leetcode_216: { time: 'O(C(9,k))', space: 'O(k)' },
  ds_queue_linked: { time: 'O(1)', space: 'O(n)' }, ds_queue_array: { time: 'O(1)', space: 'O(n)' },
  ds_stack_linked: { time: 'O(1)', space: 'O(n)' }, ds_stack_array: { time: 'O(1)', space: 'O(n)' }, ds_deque: { time: 'O(1)', space: 'O(n)' },
  dp_rod_cutting: { time: 'O(n²)', space: 'O(n)' }, dp_lcs: { time: 'O(mn)', space: 'O(mn)' }, dp_catalan: { time: 'O(n²)', space: 'O(n)' },
  dc_quick_select: { time: 'O(n)', space: 'O(log n)' }, dc_fast_pow: { time: 'O(log n)', space: 'O(log n)' }, dc_sqrt: { time: 'O(log x)', space: 'O(1)' },
  greedy_activity: { time: 'O(n log n)', space: 'O(n)' }, greedy_fractional_knapsack: { time: 'O(n log n)', space: 'O(n)' },
}

export const PARAM_LABELS = {
  animate_speed: '动画速度',
  RECT_WIDTH: '矩形宽度',
  RECT_HEIGHT: '矩形高度',
  NEXT_WIDTH: 'next宽',
  PREV_WIDTH: 'prev宽',
  WIDTH: '桶宽',
  HEIGHT: '桶高',
  loadFactor: '负载因子',
  rehash: '自动扩容',
  updated: '更新值',
  data: '数据',
  target: '目标值',
  n: 'n 值',
  k: 'k 值',
  a: 'a 值',
  b: 'b 值',
  fee: '手续费',
  DIAMETER: '节点直径',
  treeDepth: '树深度',
  pattern: '匹配模式',
  enable_cache: '记忆化',
  capacity: '容量',
  strs: '字符串列表',
  weights: '重量数组',
  values: '价值数组',
  coins: '硬币面额',
  amount: '目标金额',
  m: '行数 m',
  operations: '操作序列',
  myString: '输入字符串',
}

// 纯交互式算法（每次操作仅1帧或操作后跳到最后一帧，无需帧动画回放）
export const INTERACTIVE_ONLY = new Set([
  'leetcode_146', 'leetcode_460', 'leetcode_155', 'leetcode_1206',
  'graph_union_find', 'ds_dynamic_array', 'lock_mechanism'
])

/**
 * 算法操作按钮配置（配置驱动渲染，替代模板中的 v-if 硬编码）
 * 每个算法 key 映射到一个 action 数组，action 类型：
 * - { type: 'input', model: 'refName', placeholder, inputType?, width? }
 * - { type: 'button', label, handler: 'opFuncName', args? }
 */

// 按钮悬停提示（按 label 匹配，通用描述）
// 注意：同 label 在不同算法语义可能不同，此处取通用描述
export const BUTTON_TIPS = {
  // 通用操作
  insert: '插入一个节点/元素',
  delete: '删除指定节点/元素',
  remove: '删除指定元素',
  get: '查找/访问指定元素',
  put: '插入/更新元素',
  add: '添加元素',
  addLast: '在末尾添加一个节点',
  addFirst: '在头部插入一个节点',
  search: '查找指定元素',
  erase: '删除指定元素',
  push: '压入元素到栈顶',
  pop: '弹出栈顶元素',
  重置: '重置为初始状态',
  保存: '保存当前参数配置',
  默认: '恢复默认参数',
  // 哈希表
  'put批': '批量插入数据（逗号分隔），触发扩容动画',
  '冲突key': '生成同一桶的7个冲突key',
  // BST
  min: '查找最小key（一路向左）',
  max: '查找最大key（一路向右）',
  predecessor: '查找指定key的前驱节点',
  successor: '查找指定key的后继节点',
  例1: '加载示例树1: [4,2,7,1,3,6,8,5]',
  例2: '加载示例树2: [5,2,7,1,3,6,8,4]',
  删1: '加载删除示例1: [3,4,7,6]，删除节点4',
  删2: '加载删除示例2: [6,4,2,1,3]，删除节点4',
  删3: '加载删除示例3: [7,4,2,5,1,3,6]，删除节点4',
  删4: '加载删除示例4: [4,2,8,7,9,5,6]，删除节点4',
  // AVL
  LL: 'LL失衡示例：右旋修复',
  'LL 1': 'LL失衡示例1：树={8,6}，插入3 → 右旋修复',
  'LL 2': 'LL失衡示例2：树={8,6,9,5,7}，插入2 → 右旋修复',
  LR: 'LR失衡示例：左右旋修复',
  RR: 'RR失衡示例：左旋修复',
  RL: 'RL失衡示例：右左旋修复',
  删LL1: '删除导致LL失衡的示例',
  删LR1: '删除导致LR失衡的示例1',
  删LR2: '删除导致LR失衡的示例2',
  删LL2: '大树删除9导致LL失衡的示例',
  不平衡: '加载一棵不平衡的树，便于演示旋转',
  左旋树: '加载适合演示左旋的树',
  右旋树: '加载适合演示右旋的树',
  左右旋树: '加载适合演示左右旋的树',
  右左旋树: '加载适合演示右左旋的树',
  左旋: '对当前根节点执行左旋',
  右旋: '对当前根节点执行右旋',
  左右旋: '对当前根节点执行左右旋（先左旋左子，再右旋根）',
  右左旋: '对当前根节点执行右左旋（先右旋右子，再左旋根）',
  // 红黑树
  判断1: '加载红黑树判断示例1',
  判断2: '加载红黑树判断示例2',
  判断3: '加载红黑树判断示例3',
  判断4: '加载红黑树判断示例4',
  c1: '插入修复case1示例（叔叔为红，变色上移）',
  c2: '插入修复case2示例（单旋）',
  c3_1: '插入修复case3示例1',
  c3_2: '插入修复case3示例2',
  'c4 LL': '插入修复case4 LL示例',
  'c4 LR': '插入修复case4 LR示例',
  'c3&c4 LL': '插入修复case3&case4 LL综合示例',
  'c4 RL': '插入修复case4 RL示例',
  'c4 RR': '插入修复case4 RR示例',
  c1_1: '删除修复case1示例1',
  c1_2: '删除修复case1示例2',
  c2_1: '删除修复case2示例1',
  c2_2: '删除修复case2示例2',
  'c3&c4': '删除修复case3&case4示例',
  c4_1: '删除修复case4示例1',
  c4_2: '删除修复case4示例2',
  c4_3: '删除修复case4示例3',
  'c5 RL 1': '删除修复case5 RL示例1',
  'c5 RL 2': '删除修复case5 RL示例2',
  'c5 RR 1': '删除修复case5 RR示例1',
  'c5 RR 2': '删除修复case5 RR示例2',
  'c5 LL 1': '删除修复case5 LL示例1',
  'c5 LL 2': '删除修复case5 LL示例2',
  'c5 LL 3': '删除修复case5 LL示例3',
  'c5 LR': '删除修复case5 LR示例',
  'c0&c4-1': '删除修复case0&case4综合示例1',
  'c0&c4-2': '删除修复case0&case4综合示例2',
  'c0&c4-3': '删除修复case0&case4综合示例3',
  'c4&c5': '删除修复case4&case5综合示例',
  '??': '删除修复综合示例',
  // B树
  'case1&2': 'B树删除case1&2示例（根节点删除+借位）',
  'case3&4': 'B树删除case3&4示例（叶子借位/合并）',
  'case5 1': 'B树删除case5示例1（合并）',
  'case5 2': 'B树删除case5示例2（合并）',
  'case5 3': 'B树删除case5示例3（合并）',
  'case5 4': 'B树删除case5示例4（合并）',
  'case6': 'B树删除case6示例',
  'case综合1': 'B树(t=2)删除综合示例1：逆序删除',
  'case综合2': 'B树(t=2)删除综合示例2：正序删除',
  'case综合3': 'B树(t=2)删除综合示例3：混合删除',
  // 树遍历
  前序: '前序遍历：根→左→右',
  中序: '中序遍历：左→根→右',
  后序: '后序遍历：左→右→根',
  '前序(非递归)': '非递归前序遍历（栈实现）',
  '中序(非递归)': '非递归中序遍历（栈实现）',
  '后序(非递归)': '非递归后序遍历（栈实现）',
  // 堆
  'heapify()': '堆化：从最后一个非叶子节点开始下浮',
  'heapsort()': '堆排序：反复取出堆顶并下沉',
  'insert()': '插入元素到堆末尾并上浮',
  'removed()': '移除堆顶元素（下沉调整）',
  'replaced()': '替换堆顶元素（先下沉后上浮）',
  // 图算法
  '运行 Dijkstra': '从v1开始计算单源最短路径',
  '运行 Floyd': '计算所有顶点对的最短路径',
  '运行 Prim': '从v1开始构建最小生成树',
  '运行 Kruskal': '按边权重排序构建最小生成树',
  '运行 BFS': '从v1开始广度优先搜索',
  '运行 DFS': '从v1开始深度优先搜索',
  '运行 Bellman-Ford': 'Bellman-Ford算法（支持负权边）',
  '运行拓扑排序': 'Kahn算法拓扑排序（入度法）',
  // 其他
  '运行递归': '递归计算斐波那契数',
  '显示重复': '展示递归树中的重复子问题',
  '检测环': 'Floyd判圈算法检测链表环',
  '演示锁升级': '展示锁升级过程',
  '反例(列遍历)': '按列遍历（缓存不友好）',
  '正例(行遍历)': '按行遍历（缓存友好）',
}

export const ALGORITHM_ACTIONS = {
  // 哈希表
  ds_hashtable: [
    { type: 'input', model: 'htData', placeholder: '数据(逗号分隔)' },
    { type: 'button', label: 'put批', handler: 'hashtableOp', args: ['putBatch'] },
    { type: 'input', model: 'htConflictBegin', placeholder: '冲突起始key', inputType: 'number', width: 80 },
    { type: 'button', label: '冲突key', handler: 'hashtableOp', args: ['conflict'] },
    { type: 'input', model: 'htKey', placeholder: 'key' },
    { type: 'button', label: 'put', handler: 'hashtableOp', args: ['put'] },
    { type: 'input', model: 'htValue', placeholder: 'value' },
    { type: 'button', label: 'get', handler: 'hashtableOp', args: ['get'] },
    { type: 'button', label: 'remove', handler: 'hashtableOp', args: ['remove'] },
    { type: 'button', label: '重置', handler: 'hashtableOp', args: ['reset'] },
  ],
  // 树遍历
  tree_binary: [
    { type: 'button', label: '前序', handler: 'runTreeOp', args: ['preorder'] },
    { type: 'button', label: '中序', handler: 'runTreeOp', args: ['inorder'] },
    { type: 'button', label: '后序', handler: 'runTreeOp', args: ['postorder'] },
    { type: 'button', label: '前序(非递归)', handler: 'runTreeOp', args: ['preorder_nonrec'] },
    { type: 'button', label: '中序(非递归)', handler: 'runTreeOp', args: ['inorder_nonrec'] },
    { type: 'button', label: '后序(非递归)', handler: 'runTreeOp', args: ['postorder_nonrec'] },
    { type: 'button', label: '重置', handler: 'resetTree' },
  ],
  // 红黑树
  tree_redblack: [
    { type: 'input', model: 'rbVal', placeholder: '值' },
    { type: 'button', label: 'insert', handler: 'rbOp', args: ['insert'] },
    { type: 'button', label: 'c1', handler: 'rbOp', args: ['e1'] },
    { type: 'button', label: 'c2', handler: 'rbOp', args: ['e2'] },
    { type: 'button', label: 'c3_1', handler: 'rbOp', args: ['e3_1'] },
    { type: 'button', label: 'c3_2', handler: 'rbOp', args: ['e3_2'] },
    { type: 'button', label: 'c4 LL', handler: 'rbOp', args: ['e4'] },
    { type: 'button', label: 'c4 LR', handler: 'rbOp', args: ['e5'] },
    { type: 'button', label: 'c3&c4 LL', handler: 'rbOp', args: ['e6'] },
    { type: 'button', label: 'c4 RL', handler: 'rbOp', args: ['e7'] },
    { type: 'button', label: 'c4 RR', handler: 'rbOp', args: ['e8'] },
    { type: 'button', label: 'delete', handler: 'rbOp', args: ['delete'] },
    { type: 'button', label: 'c1_1', handler: 'rbOp', args: ['d1_1'] },
    { type: 'button', label: 'c1_2', handler: 'rbOp', args: ['d1_2'] },
    { type: 'button', label: 'c2_1', handler: 'rbOp', args: ['d2_1'] },
    { type: 'button', label: 'c2_2', handler: 'rbOp', args: ['d2_2'] },
    { type: 'button', label: 'c3&c4', handler: 'rbOp', args: ['d3'] },
    { type: 'button', label: 'c4_1', handler: 'rbOp', args: ['d4_1'] },
    { type: 'button', label: 'c4_2', handler: 'rbOp', args: ['d4_2'] },
    { type: 'button', label: 'c4_3', handler: 'rbOp', args: ['d4_3'] },
    { type: 'button', label: 'c5 RL 1', handler: 'rbOp', args: ['d5_1'] },
    { type: 'button', label: 'c5 RL 2', handler: 'rbOp', args: ['d5_2'] },
    { type: 'button', label: 'c5 RR 1', handler: 'rbOp', args: ['d5_3'] },
    { type: 'button', label: 'c5 RR 2', handler: 'rbOp', args: ['d5_4'] },
    { type: 'button', label: 'c5 LL 1', handler: 'rbOp', args: ['d5_5'] },
    { type: 'button', label: 'c5 LL 2', handler: 'rbOp', args: ['d5_8'] },
    { type: 'button', label: 'c5 LL 3', handler: 'rbOp', args: ['d5_7'] },
    { type: 'button', label: 'c5 LR', handler: 'rbOp', args: ['d5_6'] },
    { type: 'button', label: 'c0&c4-1', handler: 'rbOp', args: ['d6_1'] },
    { type: 'button', label: 'c0&c4-2', handler: 'rbOp', args: ['d6_2'] },
    { type: 'button', label: 'c0&c4-3', handler: 'rbOp', args: ['d6_3'] },
    { type: 'button', label: 'c4&c5', handler: 'rbOp', args: ['d7'] },
    { type: 'button', label: '??', handler: 'rbOp', args: ['d8'] },
    { type: 'button', label: '判断1', handler: 'rbOp', args: ['i4'] },
    { type: 'button', label: '判断2', handler: 'rbOp', args: ['i2'] },
    { type: 'button', label: '判断3', handler: 'rbOp', args: ['i1'] },
    { type: 'button', label: '判断4', handler: 'rbOp', args: ['i3'] },
    { type: 'button', label: '重置', handler: 'rbOp', args: ['reset'] },
  ],
  // 双向链表
  ds_doubly_linked: [
    { type: 'input', model: 'dllInputVal', placeholder: '值' },
    { type: 'button', label: 'addLast', handler: 'doublyLinkedOp', args: ['addLast'] },
    { type: 'button', label: 'addFirst', handler: 'doublyLinkedOp', args: ['addFirst'] },
    { type: 'input', model: 'dllInsertIdx', placeholder: '索引', inputType: 'number', width: 40 },
    { type: 'button', label: 'insert', handler: 'doublyLinkedOp', args: ['insert'] },
    { type: 'input', model: 'dllRemoveIdx', placeholder: '索引', inputType: 'number', width: 40 },
    { type: 'button', label: 'remove', handler: 'doublyLinkedOp', args: ['remove'] },
    { type: 'button', label: '重置', handler: 'doublyLinkedOp', args: ['reset'] },
  ],
  // Floyd判圈
  ds_floyd_cycle: [
    { type: 'button', label: '检测环', handler: 'floydCycleOp', args: ['detect'] },
    { type: 'button', label: '重置', handler: 'floydCycleOp', args: ['reset'] },
  ],
  // 2-3树
  tree_23: [
    { type: 'input', model: 'ttVal', placeholder: '值' },
    { type: 'button', label: 'insert', handler: 'twothreeOp', args: ['insert'] },
    { type: 'input', model: 'htData', placeholder: '批量数据(逗号分隔)' },
    { type: 'button', label: 'put批', handler: 'twothreeOp', args: ['putBatch'] },
    { type: 'button', label: 'delete', handler: 'twothreeOp', args: ['delete'] },
    { type: 'button', label: '重置', handler: 'twothreeOp', args: ['reset'] },
  ],
  // B-树
  tree_btree: [
    { type: 'input', model: 'btreeVal', placeholder: '值' },
    { type: 'button', label: 'insert', handler: 'btreeOp', args: ['insert'] },
    { type: 'input', model: 'htData', placeholder: '批量数据(逗号分隔)' },
    { type: 'button', label: 'put批', handler: 'btreeOp', args: ['putBatch'] },
    { type: 'button', label: 'delete', handler: 'btreeOp', args: ['delete'] },
    { type: 'button', label: 'case1&2', handler: 'btreeOp', args: ['c3'] },
    { type: 'button', label: 'case3&4', handler: 'btreeOp', args: ['c4'] },
    { type: 'button', label: 'case5 1', handler: 'btreeOp', args: ['c52'] },
    { type: 'button', label: 'case5 2', handler: 'btreeOp', args: ['c51'] },
    { type: 'button', label: 'case5 3', handler: 'btreeOp', args: ['c53'] },
    { type: 'button', label: 'case5 4', handler: 'btreeOp', args: ['c54'] },
    { type: 'button', label: 'case6', handler: 'btreeOp', args: ['c6'] },
    { type: 'button', label: 'case综合1', handler: 'btreeOp', args: ['c61'] },
    { type: 'button', label: 'case综合2', handler: 'btreeOp', args: ['c62'] },
    { type: 'button', label: 'case综合3', handler: 'btreeOp', args: ['c63'] },
    { type: 'button', label: '重置', handler: 'btreeOp', args: ['reset'] },
  ],
  // 缓存行
  cache_line: [
    { type: 'button', label: '反例(列遍历)', handler: 'cacheLineOp', args: ['bad'] },
    { type: 'button', label: '正例(行遍历)', handler: 'cacheLineOp', args: ['good'] },
  ],
  // 锁机制
  lock_mechanism: [
    { type: 'button', label: '演示锁升级', handler: 'lockOp' },
  ],
  // 三数之和
  leetcode_15: [{ type: 'button', label: '运行三数之和', handler: 'threeSumOp' }],
  // 接雨水
  leetcode_42: [{ type: 'button', label: '运行接雨水', handler: 'trapRainOp' }],
  // 滑动窗口
  leetcode_239: [{ type: 'button', label: '运行滑动窗口', handler: 'slidingWindowOp' }],
  // N皇后
  leetcode_51: [{ type: 'button', label: '运行N皇后', handler: 'nQueensOp' }],
  // LFU缓存
  leetcode_460: [
    { type: 'input', model: 'lfuKey', placeholder: 'key' },
    { type: 'button', label: 'get', handler: 'lfuOp', args: ['get'] },
    { type: 'input', model: 'lfuValue', placeholder: 'value' },
    { type: 'button', label: 'put', handler: 'lfuOp', args: ['put'] },
    { type: 'button', label: '重置', handler: 'lfuOp', args: ['reset'] },
  ],
  // 最小栈
  leetcode_155: [
    { type: 'input', model: 'minStackVal', placeholder: '值' },
    { type: 'button', label: 'push', handler: 'minStackOp', args: ['push'] },
    { type: 'button', label: 'pop', handler: 'minStackOp', args: ['pop'] },
    { type: 'button', label: '重置', handler: 'minStackOp', args: ['reset'] },
  ],
  // 跳表
  leetcode_1206: [
    { type: 'input', model: 'skipListVal', placeholder: '值' },
    { type: 'button', label: 'add', handler: 'skipListOp', args: ['add'] },
    { type: 'button', label: 'search', handler: 'skipListOp', args: ['search'] },
    { type: 'button', label: 'erase', handler: 'skipListOp', args: ['erase'] },
    { type: 'button', label: '重置', handler: 'skipListOp', args: ['reset'] },
  ],
  // 多路归并
  leetcode_355: [{ type: 'button', label: '运行多路归并', handler: 'twitterOp' }],
  // 四数之和
  leetcode_18: [{ type: 'button', label: '运行四数之和', handler: 'fourSumOp' }],
  // 两数之和II
  leetcode_167: [{ type: 'button', label: '运行两数之和', handler: 'twoSumOp' }],
  // 移动零
  leetcode_283: [{ type: 'button', label: '运行移动零', handler: 'moveZeroesOp' }],
  // 最长公共前缀
  leetcode_14: [{ type: 'button', label: '运行LCP', handler: 'longestCommonPrefixOp' }],
  // 最小覆盖子串
  leetcode_76: [{ type: 'button', label: '运行最小覆盖', handler: 'minWindowOp' }],
  // 股票问题
  leetcode_121: [{ type: 'button', label: '运行', handler: 'stockOp' }],
  leetcode_122: [{ type: 'button', label: '运行', handler: 'stockOp' }],
  leetcode_123: [{ type: 'button', label: '运行', handler: 'stockOp' }],
  leetcode_309: [{ type: 'button', label: '运行', handler: 'stockOp' }],
  leetcode_714: [{ type: 'button', label: '运行', handler: 'stockOp' }],
  // 数据流中位数
  leetcode_295: [{ type: 'button', label: '运行', handler: 'medianFinderOp' }],
  // 全排列II
  leetcode_47: [{ type: 'button', label: '运行全排列II', handler: 'permuteUniqueOp' }],
  // 组合总和
  leetcode_39: [{ type: 'button', label: '运行组合总和', handler: 'combinationSumOp' }],
  // 组合
  leetcode_77: [{ type: 'button', label: '运行组合', handler: 'combineOp' }],
  // 解数独
  leetcode_37: [{ type: 'button', label: '运行解数独', handler: 'sudokuOp' }],
  // 树类LeetCode
  leetcode_98: [{ type: 'button', label: '运行', handler: 'treeLeetCodeOp' }],
  leetcode_101: [{ type: 'button', label: '运行', handler: 'treeLeetCodeOp' }],
  leetcode_226: [{ type: 'button', label: '运行', handler: 'treeLeetCodeOp' }],
  leetcode_1008: [{ type: 'button', label: '运行', handler: 'treeLeetCodeOp' }],
  // 链表
  ds_linked_list: [
    { type: 'input', model: 'listInputVal', placeholder: '值' },
    { type: 'button', label: 'addLast', handler: 'linkedListOp', args: ['addLast'] },
    { type: 'button', label: 'addFirst', handler: 'linkedListOp', args: ['addFirst'] },
    { type: 'input', model: 'listInsertIdx', placeholder: '索引', inputType: 'number', width: 40 },
    { type: 'button', label: 'insert', handler: 'linkedListOp', args: ['insert'] },
    { type: 'input', model: 'listRemoveIdx', placeholder: '索引', inputType: 'number', width: 40 },
    { type: 'button', label: 'remove', handler: 'linkedListOp', args: ['remove'] },
    { type: 'button', label: '重置', handler: 'linkedListOp', args: ['reset'] },
  ],
  // LRU
  leetcode_146: [
    { type: 'input', model: 'lruKey', placeholder: 'key' },
    { type: 'button', label: 'get', handler: 'lruOp', args: ['get'] },
    { type: 'input', model: 'lruValue', placeholder: 'value' },
    { type: 'button', label: 'put', handler: 'lruOp', args: ['put'] },
    { type: 'button', label: '重置', handler: 'lruOp', args: ['reset'] },
  ],
  // 动态数组
  ds_dynamic_array: [
    { type: 'input', model: 'dynArrayVal', placeholder: '值' },
    { type: 'button', label: 'addLast', handler: 'dynArrayOp', args: ['addLast'] },
    { type: 'input', model: 'dynArrayIdx', placeholder: '索引', inputType: 'number', width: 40 },
    { type: 'button', label: 'add', handler: 'dynArrayOp', args: ['add'] },
    { type: 'button', label: 'remove', handler: 'dynArrayOp', args: ['remove'] },
    { type: 'button', label: '重置', handler: 'dynArrayOp', args: ['reset'] },
  ],
  // 堆（大顶堆/小顶堆/优先级队列）
  ds_heap_max: [
    { type: 'button', label: 'heapify()', handler: 'heapOp', args: ['heapify'] },
    { type: 'button', label: 'heapsort()', handler: 'heapOp', args: ['heapsort'] },
    { type: 'input', model: 'heapVal', placeholder: '值' },
    { type: 'button', label: 'insert()', handler: 'heapOp', args: ['insert'] },
    { type: 'button', label: 'removed()', handler: 'heapOp', args: ['removed'] },
    { type: 'button', label: 'replaced()', handler: 'heapOp', args: ['replaced'] },
    { type: 'button', label: '重置', handler: 'heapOp', args: ['reset'] },
  ],
  ds_pq_heap: [
    { type: 'button', label: 'heapify()', handler: 'heapOp', args: ['heapify'] },
    { type: 'button', label: 'heapsort()', handler: 'heapOp', args: ['heapsort'] },
    { type: 'input', model: 'heapVal', placeholder: '值' },
    { type: 'button', label: 'insert()', handler: 'heapOp', args: ['insert'] },
    { type: 'button', label: 'removed()', handler: 'heapOp', args: ['removed'] },
    { type: 'button', label: 'replaced()', handler: 'heapOp', args: ['replaced'] },
    { type: 'button', label: '重置', handler: 'heapOp', args: ['reset'] },
  ],
  ds_heap_min: [
    { type: 'button', label: 'heapify()', handler: 'heapOp', args: ['heapify'] },
    { type: 'button', label: 'heapsort()', handler: 'heapOp', args: ['heapsort'] },
    { type: 'input', model: 'heapVal', placeholder: '值' },
    { type: 'button', label: 'insert()', handler: 'heapOp', args: ['insert'] },
    { type: 'button', label: 'removed()', handler: 'heapOp', args: ['removed'] },
    { type: 'button', label: 'replaced()', handler: 'heapOp', args: ['replaced'] },
    { type: 'button', label: '重置', handler: 'heapOp', args: ['reset'] },
  ],
  // BST
  tree_bst: [
    { type: 'input', model: 'bstVal', placeholder: '值' },
    { type: 'button', label: 'put', handler: 'bstOp', args: ['insert'] },
    { type: 'button', label: 'get', handler: 'bstOp', args: ['search'] },
    { type: 'button', label: 'delete', handler: 'bstOp', args: ['delete'] },
    { type: 'button', label: 'min', handler: 'bstOp', args: ['min'] },
    { type: 'button', label: 'max', handler: 'bstOp', args: ['max'] },
    { type: 'button', label: 'predecessor', handler: 'bstOp', args: ['predecessor'] },
    { type: 'button', label: 'successor', handler: 'bstOp', args: ['successor'] },
    { type: 'button', label: '例1', handler: 'bstOp', args: ['example1'] },
    { type: 'button', label: '例2', handler: 'bstOp', args: ['example2'] },
    { type: 'button', label: '删1', handler: 'bstOp', args: ['delete1'] },
    { type: 'button', label: '删2', handler: 'bstOp', args: ['delete2'] },
    { type: 'button', label: '删3', handler: 'bstOp', args: ['delete3'] },
    { type: 'button', label: '删4', handler: 'bstOp', args: ['delete4'] },
    { type: 'button', label: '重置', handler: 'bstOp', args: ['reset'] },
  ],
  // AVL
  tree_avl: [
    { type: 'input', model: 'avlVal', placeholder: '值' },
    { type: 'button', label: 'insert', handler: 'avlOp', args: ['insert'] },
    { type: 'button', label: 'delete', handler: 'avlOp', args: ['delete'] },
    { type: 'button', label: 'LL 1', handler: 'avlOp', args: ['example_ll1'] },
    { type: 'button', label: 'LL 2', handler: 'avlOp', args: ['example_ll2'] },
    { type: 'button', label: 'LR', handler: 'avlOp', args: ['example_lr'] },
    { type: 'button', label: 'RR', handler: 'avlOp', args: ['example_rr'] },
    { type: 'button', label: 'RL', handler: 'avlOp', args: ['example_rl'] },
    { type: 'button', label: '删LL1', handler: 'avlOp', args: ['delete_ll1'] },
    { type: 'button', label: '删LL2', handler: 'avlOp', args: ['delete_ll2'] },
    { type: 'button', label: '删LR1', handler: 'avlOp', args: ['delete_lr1'] },
    { type: 'button', label: '删LR2', handler: 'avlOp', args: ['delete_lr2'] },
    { type: 'button', label: '不平衡', handler: 'avlOp', args: ['rotate_unbalanced'] },
    { type: 'button', label: '左旋树', handler: 'avlOp', args: ['rotate_left_tree'] },
    { type: 'button', label: '右旋树', handler: 'avlOp', args: ['rotate_right_tree'] },
    { type: 'button', label: '左右旋树', handler: 'avlOp', args: ['rotate_lr_tree'] },
    { type: 'button', label: '右左旋树', handler: 'avlOp', args: ['rotate_rl_tree'] },
    { type: 'button', label: '左旋', handler: 'avlOp', args: ['rotate_left'] },
    { type: 'button', label: '右旋', handler: 'avlOp', args: ['rotate_right'] },
    { type: 'button', label: '左右旋', handler: 'avlOp', args: ['rotate_lr'] },
    { type: 'button', label: '右左旋', handler: 'avlOp', args: ['rotate_rl'] },
    { type: 'button', label: '重置', handler: 'avlOp', args: ['reset'] },
  ],
  // 斐波那契
  recursion_fibonacci: [
    { type: 'button', label: '运行递归', handler: 'fibOp' },
    { type: 'button', label: '显示重复', handler: 'fibShowDuplicateOp' },
  ],
  // Huffman
  huffman: [{ type: 'button', label: '构建 Huffman 树', handler: 'huffmanOp' }],
  // 二进制
  binary_operation: [{ type: 'button', label: '运行', handler: 'binaryOp' }],
  // 图算法
  graph_dijkstra: [
    { type: 'button', label: '运行 Dijkstra', handler: 'runGraphAlgo', args: ['dijkstra'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_bellmanford: [
    { type: 'button', label: '运行 Bellman-Ford', handler: 'runGraphAlgo', args: ['bellmanford'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_floyd: [
    { type: 'button', label: '运行 Floyd', handler: 'runGraphAlgo', args: ['floyd'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_prim: [
    { type: 'button', label: '运行 Prim', handler: 'runGraphAlgo', args: ['prim'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_kruskal: [
    { type: 'button', label: '运行 Kruskal', handler: 'runGraphAlgo', args: ['kruskal'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_bfs: [
    { type: 'button', label: '运行 BFS', handler: 'runGraphAlgo', args: ['bfs'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_dfs: [
    { type: 'button', label: '运行 DFS', handler: 'runGraphAlgo', args: ['dfs'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  graph_topological_sort: [
    { type: 'button', label: '运行拓扑排序', handler: 'runGraphAlgo', args: ['topological'] },
    { type: 'button', label: '重置', handler: 'resetGraph' },
  ],
  // 并查集
  graph_union_find: [
    { type: 'input', model: 'ufX', placeholder: 'x' },
    { type: 'input', model: 'ufY', placeholder: 'y' },
    { type: 'button', label: 'union', handler: 'unionFindOp', args: ['union'] },
    { type: 'button', label: 'find', handler: 'unionFindOp', args: ['find'] },
    { type: 'button', label: 'connected', handler: 'unionFindOp', args: ['connected'] },
    { type: 'button', label: '重置', handler: 'unionFindOp', args: ['reset'] },
  ],
  // 0-1背包
  algorithm_dp_01knapsack: [{ type: 'button', label: '运行 0-1背包', handler: 'knapsack01Op' }],
  // 完全背包
  algorithm_dp_complete_knapsack: [{ type: 'button', label: '运行 完全背包', handler: 'knapsackCompleteOp' }],
  // 零钱兑换
  leetcode_322: [{ type: 'button', label: '运行零钱兑换', handler: 'coinChangeOp' }],
  // 零钱兑换 II
  leetcode_518: [{ type: 'button', label: '运行零钱兑换II', handler: 'coinChange518Op' }],
  // 不同路径
  leetcode_62: [{ type: 'button', label: '运行不同路径', handler: 'uniquePathsOp' }],
  // 汉诺塔
  recursion_hanoi: [{ type: 'button', label: '运行汉诺塔', handler: 'hanoiOp' }],
  // 有效的括号
  leetcode_20: [{ type: 'button', label: '运行有效括号', handler: 'validParenthesesOp' }],
  // 二叉树最大深度
  leetcode_104: [{ type: 'button', label: '运行', handler: 'maxDepthOp' }],
  // 反转链表
  leetcode_206: [{ type: 'button', label: '运行反转链表', handler: 'reverseListOp' }],
  // 合并有序链表
  leetcode_21: [{ type: 'button', label: '运行合并', handler: 'mergeListOp' }],
  // 环形链表
  leetcode_141: [{ type: 'button', label: '运行检测环', handler: 'cycleListOp' }],
  // 双栈模拟队列
  leetcode_232: [{ type: 'button', label: '运行双栈队列', handler: 'stackQueueOp' }],
  // 单队列模拟栈
  leetcode_225: [{ type: 'button', label: '运行队列栈', handler: 'queueStackOp' }],
  // 前序中序构造二叉树
  leetcode_105: [{ type: 'button', label: '运行构造', handler: 'buildTreeOp' }],
  // 二叉树最小深度
  leetcode_111: [{ type: 'button', label: '运行', handler: 'minDepthOp' }],
  // 计数排序
  sort_counting: [{ type: 'button', label: '运行计数排序', handler: 'countingSortOp' }],
  // 桶排序
  sort_bucket: [{ type: 'button', label: '运行桶排序', handler: 'bucketSortOp' }],
  // 基数排序
  sort_radix: [{ type: 'button', label: '运行基数排序', handler: 'radixSortOp' }],
}

/**
 * LeetCode 题目链接映射表
 * key 为算法 key（leetcode_*），value 为 LeetCode 中国站对应题目 URL
 * 用于在可视化页顶部信息栏展示外链按钮，便于用户跳转到原题练习
 */
export const LEETCODE_LINKS = {
  leetcode_146: 'https://leetcode.cn/problems/lru-cache/description/',
  leetcode_11: 'https://leetcode.cn/problems/container-with-most-water/description/',
  leetcode_46: 'https://leetcode.cn/problems/permutations/description/',
  leetcode_28: 'https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/description/',
  leetcode_5: 'https://leetcode.cn/problems/longest-palindromic-substring/description/',
  leetcode_15: 'https://leetcode.cn/problems/3sum/description/',
  leetcode_42: 'https://leetcode.cn/problems/trapping-rain-water/description/',
  leetcode_239: 'https://leetcode.cn/problems/sliding-window-maximum/description/',
  leetcode_51: 'https://leetcode.cn/problems/n-queens/description/',
  leetcode_460: 'https://leetcode.cn/problems/lfu-cache/description/',
  leetcode_155: 'https://leetcode.cn/problems/min-stack/description/',
  leetcode_1206: 'https://leetcode.cn/problems/design-skiplist/description/',
  leetcode_355: 'https://leetcode.cn/problems/design-twitter/description/',
  leetcode_18: 'https://leetcode.cn/problems/4sum/description/',
  leetcode_167: 'https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/description/',
  leetcode_283: 'https://leetcode.cn/problems/move-zeroes/description/',
  leetcode_14: 'https://leetcode.cn/problems/longest-common-prefix/description/',
  leetcode_76: 'https://leetcode.cn/problems/minimum-window-substring/description/',
  leetcode_121: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/description/',
  leetcode_122: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/description/',
  leetcode_123: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/description/',
  leetcode_309: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/',
  leetcode_714: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/',
  leetcode_295: 'https://leetcode.cn/problems/find-median-from-data-stream/description/',
  leetcode_47: 'https://leetcode.cn/problems/permutations-ii/description/',
  leetcode_39: 'https://leetcode.cn/problems/combination-sum/description/',
  leetcode_77: 'https://leetcode.cn/problems/combinations/description/',
  leetcode_37: 'https://leetcode.cn/problems/sudoku-solver/description/',
  leetcode_98: 'https://leetcode.cn/problems/validate-binary-search-tree/description/',
  leetcode_101: 'https://leetcode.cn/problems/symmetric-tree/description/',
  leetcode_226: 'https://leetcode.cn/problems/invert-binary-tree/description/',
  leetcode_1008: 'https://leetcode.cn/problems/construct-binary-search-tree-from-preorder-traversal/description/',
  leetcode_322: 'https://leetcode.cn/problems/coin-change/description/',
  leetcode_518: 'https://leetcode.cn/problems/coin-change-ii/description/',
  leetcode_62: 'https://leetcode.cn/problems/unique-paths/description/',
  leetcode_20: 'https://leetcode.cn/problems/valid-parentheses/description/',
  leetcode_104: 'https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/',
  leetcode_206: 'https://leetcode.cn/problems/reverse-linked-list/description/',
  leetcode_21: 'https://leetcode.cn/problems/merge-two-sorted-lists/description/',
  leetcode_141: 'https://leetcode.cn/problems/linked-list-cycle/description/',
  leetcode_232: 'https://leetcode.cn/problems/implement-queue-using-stacks/description/',
  leetcode_225: 'https://leetcode.cn/problems/implement-stack-using-queues/description/',
  leetcode_105: 'https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/',
  leetcode_111: 'https://leetcode.cn/problems/minimum-depth-of-binary-tree/description/',
  leetcode_35: 'https://leetcode.cn/problems/search-insert-position/description/',
  leetcode_34: 'https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/',
  leetcode_344: 'https://leetcode.cn/problems/reverse-string/description/',
  leetcode_188: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/description/',
  leetcode_300: 'https://leetcode.cn/problems/longest-increasing-subsequence/description/',
  leetcode_198: 'https://leetcode.cn/problems/house-robber/description/',
  leetcode_40: 'https://leetcode.cn/problems/combination-sum-ii/description/',
  leetcode_216: 'https://leetcode.cn/problems/combination-sum-iii/description/',
}
