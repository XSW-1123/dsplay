/**
 * 导航/分类菜单数据 —— 定义各分类及其算法条目（驱动侧边栏与首页）。
 * @module data/menuData.js
 */

/**
 * @typedef {Object} MenuItem 单个算法条目
 * @property {string} key 算法 key（与 algorithmConfigs / ALGORITHM_ACTIONS / P5_ROUTES 对应）
 * @property {string} title 展示标题
 * @property {string} desc 一句话描述（用于首页/分类卡片）
 */

/**
 * @typedef {Object} MenuCategory 分类节点
 * @property {string} key 分类 key（如 sort/search/tree…）
 * @property {string} icon 分类图标（emoji）
 * @property {string} title 分类标题
 * @property {MenuItem[]} items 该分类下的算法条目
 */

export const menuData = [
  {
    key: 'sort',
    title: '排序',
    icon: '📊',
    items: [
      { key: 'sort_bubble', title: '冒泡排序', desc: '基础冒泡排序' },
      { key: 'sort_selection', title: '选择排序', desc: '选择最小元素' },
      { key: 'sort_insertion', title: '插入排序', desc: '插入合适位置' },
      { key: 'sort_shell', title: '希尔排序', desc: '缩小增量排序' },
      { key: 'sort_merge', title: '归并排序', desc: '分治合并' },
      { key: 'sort_quick', title: '快速排序', desc: '单边快排' },
      { key: 'sort_heap', title: '堆排序', desc: '大顶堆排序' },
      { key: 'sort_counting', title: '计数排序', desc: '非比较排序' },
      { key: 'sort_bucket', title: '桶排序', desc: '分桶排序' },
      { key: 'sort_radix', title: '基数排序', desc: '按位排序' }
    ]
  },
  {
    key: 'search',
    title: '查找',
    icon: '🔍',
    items: [
      { key: 'search_binary', title: '二分查找', desc: '基础版二分查找' },
      { key: 'search_binary_left', title: '二分查找Leftmost', desc: '返回最左位置' },
      { key: 'search_binary_right', title: '二分查找Rightmost', desc: '返回最右位置' }
    ]
  },
  {
    key: 'ds',
    title: '数据结构',
    icon: '📦',
    items: [
      { key: 'ds_dynamic_array', title: '动态数组', desc: '自动扩容' },
      { key: 'ds_linked_list', title: '单向链表', desc: '增删改查' },
      { key: 'ds_doubly_linked', title: '双向链表(哨兵)', desc: '双向操作' },
      { key: 'ds_floyd_cycle', title: 'Floyd判圈', desc: '龟兔赛跑' },
      { key: 'ds_heap_max', title: '大顶堆', desc: '堆操作' },
      { key: 'ds_pq_heap', title: '优先级队列(堆)', desc: '堆实现' },
      { key: 'ds_hashtable', title: '哈希表', desc: '拉链法' },
      { key: 'ds_heap_min', title: '小顶堆', desc: '堆操作' },
      { key: 'ds_queue_linked', title: '队列(链表)', desc: '链表实现' },
      { key: 'ds_queue_array', title: '队列(环形数组)', desc: '环形数组实现' },
      { key: 'ds_stack_linked', title: '栈(链表)', desc: '链表实现' },
      { key: 'ds_stack_array', title: '栈(数组)', desc: '数组实现' },
      { key: 'ds_deque', title: '双端队列', desc: '环形数组实现' }
    ]
  },
  {
    key: 'tree',
    title: '二叉树',
    icon: '🌳',
    items: [
      { key: 'tree_binary', title: '二叉树遍历', desc: '前中后序遍历' },
      { key: 'tree_bst', title: '二叉搜索树', desc: '增删查操作' },
      { key: 'tree_avl', title: 'AVL树', desc: '平衡二叉搜索树' },
      { key: 'tree_redblack', title: '红黑树', desc: '自平衡二叉搜索树' },
      { key: 'tree_23', title: '2-3树', desc: '多路平衡搜索树' },
      { key: 'tree_btree', title: 'B-树(t=3)', desc: '广义B树' }
    ]
  },
  {
    key: 'graph',
    title: '图算法',
    icon: '🕸',
    items: [
      { key: 'graph_dijkstra', title: 'Dijkstra', desc: '单源最短路径' },
      { key: 'graph_bellmanford', title: 'Bellman-Ford', desc: '负权边最短路径' },
      { key: 'graph_floyd', title: 'Floyd', desc: '多源最短路径' },
      { key: 'graph_prim', title: 'Prim', desc: '最小生成树' },
      { key: 'graph_kruskal', title: 'Kruskal', desc: '最小生成树' },
      { key: 'graph_bfs', title: 'BFS遍历', desc: '广度优先搜索' },
      { key: 'graph_dfs', title: 'DFS遍历', desc: '深度优先搜索' },
      { key: 'graph_union_find', title: '并查集', desc: '路径压缩+按秩合并' },
      { key: 'graph_topological_sort', title: '拓扑排序', desc: 'Kahn算法' }
    ]
  },
  {
    key: 'leetcode',
    title: 'LeetCode',
    icon: '⚡',
    items: [
      { key: 'leetcode_146', title: 'LeetCode 146 - LRU缓存', desc: '设计题' },
      { key: 'leetcode_460', title: 'LeetCode 460 - LFU缓存', desc: '设计题' },
      { key: 'leetcode_155', title: 'LeetCode 155 - 最小栈', desc: '栈' },
      { key: 'leetcode_1206', title: 'LeetCode 1206 - 跳表', desc: '设计题' },
      { key: 'leetcode_355', title: 'LeetCode 355 - 多路归并', desc: '多路归并' },
      { key: 'leetcode_11', title: 'LeetCode 11 - 盛最多水的容器', desc: '双指针' },
      { key: 'leetcode_15', title: 'LeetCode 15 - 三数之和', desc: '双指针' },
      { key: 'leetcode_18', title: 'LeetCode 18 - 四数之和', desc: '双指针' },
      { key: 'leetcode_167', title: 'LeetCode 167 - 两数之和II', desc: '双指针' },
      { key: 'leetcode_283', title: 'LeetCode 283 - 移动零', desc: '双指针' },
      { key: 'leetcode_28', title: 'LeetCode 28 - 字符串匹配', desc: 'KMP' },
      { key: 'leetcode_14', title: 'LeetCode 14 - 最长公共前缀', desc: '字符串' },
      { key: 'leetcode_76', title: 'LeetCode 76 - 最小覆盖子串', desc: '滑动窗口' },
      { key: 'leetcode_5', title: 'LeetCode 5 - 最长回文子串', desc: '动态规划' },
      { key: 'leetcode_42', title: 'LeetCode 42 - 接雨水', desc: '单调栈' },
      { key: 'leetcode_239', title: 'LeetCode 239 - 滑动窗口最大值', desc: '单调队列' },
      { key: 'leetcode_121', title: 'LeetCode 121 - 买卖股票I', desc: '一次交易' },
      { key: 'leetcode_122', title: 'LeetCode 122 - 买卖股票II', desc: '多次交易' },
      { key: 'leetcode_123', title: 'LeetCode 123 - 买卖股票III', desc: '两次交易' },
      { key: 'leetcode_309', title: 'LeetCode 309 - 买卖股票(冷冻期)', desc: '动态规划' },
      { key: 'leetcode_714', title: 'LeetCode 714 - 买卖股票(手续费)', desc: '动态规划' },
      { key: 'leetcode_295', title: 'LeetCode 295 - 数据流中位数', desc: '堆' },
      { key: 'leetcode_46', title: 'LeetCode 46 - 全排列', desc: '回溯' },
      { key: 'leetcode_47', title: 'LeetCode 47 - 全排列II', desc: '回溯' },
      { key: 'leetcode_39', title: 'LeetCode 39 - 组合总和', desc: '回溯' },
      { key: 'leetcode_77', title: 'LeetCode 77 - 组合', desc: '回溯' },
      { key: 'leetcode_51', title: 'LeetCode 51 - N皇后', desc: '回溯' },
      { key: 'leetcode_37', title: 'LeetCode 37 - 解数独', desc: '回溯' },
      { key: 'leetcode_98', title: 'LeetCode 98 - 验证BST', desc: '二叉树' },
      { key: 'leetcode_101', title: 'LeetCode 101 - 对称二叉树', desc: '二叉树' },
      { key: 'leetcode_226', title: 'LeetCode 226 - 翻转二叉树', desc: '二叉树' },
      { key: 'leetcode_1008', title: 'LeetCode 1008 - 前序构造BST', desc: '二叉树' },
      { key: 'leetcode_104', title: 'LeetCode 104 - 二叉树最大深度', desc: '二叉树' },
      { key: 'leetcode_111', title: 'LeetCode 111 - 二叉树最小深度', desc: '二叉树' },
      { key: 'leetcode_105', title: 'LeetCode 105 - 前序中序构造二叉树', desc: '二叉树' },
      { key: 'leetcode_206', title: 'LeetCode 206 - 反转链表', desc: '链表' },
      { key: 'leetcode_21', title: 'LeetCode 21 - 合并有序链表', desc: '链表' },
      { key: 'leetcode_141', title: 'LeetCode 141 - 环形链表', desc: '链表' },
      { key: 'leetcode_232', title: 'LeetCode 232 - 双栈模拟队列', desc: '栈' },
      { key: 'leetcode_225', title: 'LeetCode 225 - 单队列模拟栈', desc: '队列' },
      { key: 'leetcode_20', title: 'LeetCode 20 - 有效的括号', desc: '栈' },
      { key: 'leetcode_322', title: 'LeetCode 322 - 零钱兑换', desc: '动态规划' },
      { key: 'leetcode_518', title: 'LeetCode 518 - 零钱兑换II', desc: '动态规划' },
      { key: 'leetcode_62', title: 'LeetCode 62 - 不同路径', desc: '动态规划' },
      { key: 'leetcode_35', title: 'LeetCode 35 - 搜索插入位置', desc: '二分查找' },
      { key: 'leetcode_34', title: 'LeetCode 34 - 搜索开始结束位置', desc: '二分查找' },
      { key: 'leetcode_344', title: 'LeetCode 344 - 反转字符串', desc: '双指针' },
      { key: 'leetcode_188', title: 'LeetCode 188 - 买卖股票IV', desc: '动态规划' },
      { key: 'leetcode_300', title: 'LeetCode 300 - 最长上升子序列', desc: '动态规划' },
      { key: 'leetcode_198', title: 'LeetCode 198 - 打家劫舍', desc: '动态规划' },
      { key: 'leetcode_40', title: 'LeetCode 40 - 组合总和II', desc: '回溯' },
      { key: 'leetcode_216', title: 'LeetCode 216 - 组合总和III', desc: '回溯' }
    ]
  },
  {
    key: 'dp',
    title: '动态规划',
    icon: '🧮',
    items: [
      { key: 'algorithm_dp_01knapsack', title: '0-1背包', desc: '二维DP表' },
      { key: 'algorithm_dp_complete_knapsack', title: '完全背包', desc: '可重复选' },
      { key: 'dp_rod_cutting', title: '钢条切割', desc: '一维DP' },
      { key: 'dp_lcs', title: '最长公共子序列', desc: '二维DP' },
      { key: 'dp_catalan', title: 'Catalan数', desc: '组合数学' }
    ]
  },
  {
    key: 'dc',
    title: '分治算法',
    icon: '⚖',
    items: [
      { key: 'dc_quick_select', title: '快速选择', desc: '第k小元素' },
      { key: 'dc_fast_pow', title: '快速幂', desc: 'LeetCode 50' },
      { key: 'dc_sqrt', title: '平方根整数部分', desc: 'LeetCode 69' }
    ]
  },
  {
    key: 'greedy',
    title: '贪心算法',
    icon: '🎯',
    items: [
      { key: 'greedy_activity', title: '活动选择', desc: '区间调度' },
      { key: 'greedy_fractional_knapsack', title: '分数背包', desc: '可分割背包' }
    ]
  },
  {
    key: 'other',
    title: '其他',
    icon: '🔧',
    items: [
      { key: 'recursion_fibonacci', title: '斐波那契', desc: '递归' },
      { key: 'recursion_hanoi', title: '汉诺塔', desc: '递归' },
      { key: 'huffman', title: 'Huffman树', desc: '贪心' },
      { key: 'binary_operation', title: '二进制运算', desc: '位运算' },
      { key: 'cache_line', title: '缓存行', desc: 'CPU缓存机制' },
      { key: 'lock_mechanism', title: 'Monitor锁', desc: 'Java锁机制' }
    ]
  }
]
