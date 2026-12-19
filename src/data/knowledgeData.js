/**
 * 理论知识内容 —— 导出各知识点的理论说明、复杂度与关联章节。
 * @module data/knowledgeData.js
 */

/**
 * 单个算法的理论卡片数据。
 * @typedef {Object} KnowledgeEntry
 * @property {string} summary 一句话原理概述
 * @property {string[]} [keyPoints] 关键要点列表
 * @property {string} [complexity] 复杂度说明（文本，结构化数据见 algorithmMeta.COMPLEXITY）
 * @property {string[]} [relatedChapters] 关联章节 id 列表（对应 chapters 的 section.id）
 */

export const algorithmKnowledge = {
  sort_bubble: {
    summary: '每轮冒泡不断比较相邻两个元素，逆序则交换。每轮结束后，最大元素"冒泡"到末尾。',
    keyPoints: [
      '比较相邻元素，逆序则交换位置',
      '每轮可调整未排序右边界，减少不必要比较',
      '优化：记录最后一次交换位置作为新右边界',
      '最好情况 O(n)，最坏情况 O(n²)',
      '稳定排序'
    ],
    complexity: '最好 O(n) | 最坏 O(n²) | 平均 O(n²) | 空间 O(1) | 稳定',
    relatedChapters: ['ch1-algorithm', 'ch3-sort']
  },
  sort_selection: {
    summary: '每轮选出最大（或最小）元素，交换到合适的位置。',
    keyPoints: [
      '每轮找出未排序区域的最大/最小值',
      '交换到正确位置，交换次数一般少于冒泡',
      '时间复杂度恒为 O(n²)，不随数据有序度变化',
      '不稳定排序'
    ],
    complexity: '最好 O(n²) | 最坏 O(n²) | 平均 O(n²) | 空间 O(1) | 不稳定',
    relatedChapters: ['ch3-sort']
  },
  sort_insertion: {
    summary: '将每个元素插入到已排序部分的正确位置，类似整理扑克牌。',
    keyPoints: [
      '对近乎有序的数据处理速度快，复杂度有所下降',
      '可以提前结束内层循环（找到合适位置即停）',
      '最好情况 O(n)（已有序），最坏 O(n²)',
      '稳定排序'
    ],
    complexity: '最好 O(n) | 最坏 O(n²) | 平均 O(n²) | 空间 O(1) | 稳定',
    relatedChapters: ['ch3-sort']
  },
  sort_shell: {
    summary: '分组插入排序，逐步缩小增量（gap），最终 gap=1 完成排序。',
    keyPoints: [
      '选择合适的 gap 序列是关键',
      '不同 gap 序列复杂度不同',
      '最后一轮 gap=1 等价于插入排序，但此时数组已基本有序',
      '不稳定排序'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n²) | 平均 O(n log n) | 空间 O(1) | 不稳定',
    relatedChapters: ['ch3-sort']
  },
  sort_merge: {
    summary: '分治法：递归地将数组对半分，分别排序后合并。',
    keyPoints: [
      '分治思想：分解 → 解决 → 合并',
      '需要额外 O(n) 的存储空间',
      '时间复杂度稳定为 O(n log n)',
      '稳定排序，适合外部排序'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n log n) | 平均 O(n log n) | 空间 O(n) | 稳定',
    relatedChapters: ['ch3-sort', 'ch4-divideconquer']
  },
  sort_quick: {
    summary: '分治法：选取基准（pivot），分区后递归排序左右两部分。',
    keyPoints: [
      '分治思想：选基准 → 分区 → 递归',
      '基准选择影响性能，尽量随机化避免最坏情况',
      '最坏情况 O(n²)（如已有序且选首元素为基准）',
      '平均性能 O(n log n)，常数因子小',
      '不稳定排序'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n²) | 平均 O(n log n) | 空间 O(log n) | 不稳定',
    relatedChapters: ['ch3-sort', 'ch4-divideconquer']
  },
  sort_heap: {
    summary: '先建立大顶堆，反复将堆顶元素与末尾交换并重新堆化。',
    keyPoints: [
      '堆是完全二叉树，用数组存储',
      '建堆时间 O(n)，每次堆化 O(log n)',
      '父节点索引 = floor((子-1)/2)',
      '左孩子 = 父*2+1，右孩子 = 父*2+2',
      '不稳定排序'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n log n) | 平均 O(n log n) | 空间 O(1) | 不稳定',
    relatedChapters: ['ch2-heap', 'ch3-sort']
  },
  sort_counting: {
    summary: '非比较排序：统计每个值出现次数，再按统计结果回填原数组。适合值域集中的整数。',
    keyPoints: [
      '先求最大、最小值，确定计数数组长度 k = max - min + 1',
      '统计每个元素出现次数 count[v - min]++',
      '稳定版本：对 count 做前缀和，再逆序遍历原数组回填',
      '时间 O(n+k)，空间 O(n+k)，k 为值域大小',
      '稳定排序，但对浮点数和稀疏值域不适用'
    ],
    complexity: '最好 O(n+k) | 最坏 O(n+k) | 平均 O(n+k) | 空间 O(n+k) | 稳定',
    relatedChapters: ['ch3-sort']
  },
  sort_bucket: {
    summary: '将元素按范围分到若干桶，每桶内单独排序后依次回填。适合均匀分布的数据。',
    keyPoints: [
      '桶个数与数据范围相关，常按 (v - min) / range 分桶',
      '桶内通常用插入排序（小规模且近乎有序）',
      '数据均匀分布时接近 O(n)，最坏退化为 O(n²)',
      '空间 O(n+k)，k 为桶数',
      '稳定排序（取决于桶内排序算法）'
    ],
    complexity: '最好 O(n+k) | 最坏 O(n²) | 平均 O(n+k) | 空间 O(n+k) | 稳定',
    relatedChapters: ['ch3-sort']
  },
  sort_radix: {
    summary: '按位（个位、十位…）依次做稳定计数排序，从低位到高位完成整体排序。',
    keyPoints: [
      '基于稳定计数排序，按每位数字分桶（0-9）',
      '从最低位开始，逐位进行计数排序',
      '稳定性是关键：高位排序不会打乱低位已排好的相对顺序',
      '时间 O(d*(n+k))，d 为最大位数，k 为基数（通常 10）',
      '稳定排序，适合非负整数或等长字符串'
    ],
    complexity: '最好 O(d(n+k)) | 最坏 O(d(n+k)) | 平均 O(d(n+k)) | 空间 O(n+k) | 稳定',
    relatedChapters: ['ch3-sort']
  },
  search_binary: {
    summary: '在有序数组中，每次比较中间元素，将搜索范围缩小一半。',
    keyPoints: [
      '前提：数组必须有序',
      '搜索区间 [i, j]，i≤j 表示还有未比较元素',
      '中间索引 m = (i + j) >>> 1',
      '时间复杂度 O(log n)，空间 O(1)',
      '最坏情况：O(log n)，最好情况：O(1)（恰在中央）'
    ],
    complexity: '最好 O(1) | 最坏 O(log n) | 平均 O(log n) | 空间 O(1)',
    relatedChapters: ['ch1-algorithm', 'ch1-binary-search']
  },
  search_binary_left: {
    summary: '返回目标值的最左侧位置（即 < target 的元素个数）。',
    keyPoints: [
      'leftmost 返回值含义：< target 的元素个数',
      '小于等于中间值都向左找：target ≤ a[m] 时 j = m - 1',
      '可用于求排名：leftmost(target) + 1',
      '可用于求前任：leftmost(target) - 1',
      '范围查询：x < target → [0, leftmost(target)-1]'
    ],
    complexity: '时间 O(log n) | 空间 O(1)',
    relatedChapters: ['ch1-binary-search']
  },
  search_binary_right: {
    summary: '返回目标值的最右侧位置。',
    keyPoints: [
      '大于等于中间值都向右找：target ≥ a[m] 时 i = m + 1',
      '返回 i - 1 作为最右位置',
      '可用于求后任：rightmost(target) + 1',
      '范围查询：x ≤ target → [0, rightmost(target)]',
      '范围查询：target₁ ≤ x ≤ target₂ → [leftmost(t₁), rightmost(t₂)]'
    ],
    complexity: '时间 O(log n) | 空间 O(1)',
    relatedChapters: ['ch1-binary-search']
  },
  ds_dynamic_array: {
    summary: '基于数组实现，当容量不足时自动扩容（通常 1.5 倍或 2 倍）。',
    keyPoints: [
      '连续存储，随机访问 O(1)',
      '地址公式：BaseAddress + i × size',
      '扩容策略：capacity += capacity >> 1（1.5倍）',
      '插入/删除需要移动元素，最坏 O(n)',
      'addLast 均摊时间 O(1)'
    ],
    complexity: '访问 O(1) | 插入末尾 O(1)均摊 | 插入中间 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-array']
  },
  ds_linked_list: {
    summary: '节点通过 next 指针连接，不连续存储，动态分配。',
    keyPoints: [
      '每个节点 = 数据 + next 指针',
      '随机访问 O(n)，需要从头遍历',
      '头部插入/删除 O(1)',
      '不需要扩容，按需分配',
      '额外空间存储指针'
    ],
    complexity: '访问 O(n) | 头部插入 O(1) | 末尾插入 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-linkedlist']
  },
  ds_doubly_linked: {
    summary: '每个节点有 prev 和 next 两个指针，带哨兵节点简化边界处理。',
    keyPoints: [
      '哨兵节点（sentinel）的 prev 和 next 都指向自己',
      '哨兵.next = 头节点，哨兵.prev = 尾节点',
      '无需特判头尾边界，代码更简洁',
      '双向遍历，删除节点 O(1)（已知节点位置时）',
      '额外空间存储两个指针'
    ],
    complexity: '访问 O(n) | 插入 O(1) | 删除 O(1) | 空间 O(n)',
    relatedChapters: ['ch2-linkedlist']
  },
  ds_hashtable: {
    summary: '通过哈希函数将 key 映射到数组索引，冲突用拉链法（链表）解决。',
    keyPoints: [
      '哈希函数：hash(key) = key % table.length',
      '拉链法：每个桶挂一个链表',
      '理想情况 O(1) 查找，最坏 O(n)（全部冲突）',
      '负载因子 = 元素数/桶数，超过阈值需扩容',
      'hashCode 生成：多项式法 × 31'
    ],
    complexity: '查找 O(1)平均 | 插入 O(1)平均 | 最坏 O(n) | 空间 O(n)',
    relatedChapters: ['ch3-hashtable']
  },
  ds_heap_max: {
    summary: '大顶堆：父节点 ≥ 子节点的完全二叉树，用数组存储。',
    keyPoints: [
      '完全二叉树，数组存储',
      '父节点 ≥ 左孩子 且 父节点 ≥ 右孩子',
      '插入：上浮（sift-up），O(log n)',
      '删除堆顶：末尾替换 + 下沉（sift-down），O(log n)',
      '父 = floor((子-1)/2)，左 = 父*2+1，右 = 父*2+2'
    ],
    complexity: '插入 O(log n) | 删除 O(log n) | 查最大 O(1) | 建堆 O(n)',
    relatedChapters: ['ch2-heap']
  },
  ds_heap_min: {
    summary: '小顶堆：父节点 ≤ 子节点的完全二叉树。',
    keyPoints: [
      '与大顶堆结构相同，比较方向相反',
      '父节点 ≤ 左孩子 且 父节点 ≤ 右孩子',
      '常用于优先级队列（每次取最小）',
      'Top-K 问题：维护大小为 K 的小顶堆'
    ],
    complexity: '插入 O(log n) | 删除 O(log n) | 查最小 O(1) | 建堆 O(n)',
    relatedChapters: ['ch2-heap']
  },
  ds_pq_heap: {
    summary: '优先级队列基于堆实现，每次出队优先级最高（或最低）的元素。',
    keyPoints: [
      'offer：插入元素到堆末尾，然后上浮',
      'poll：取出堆顶，末尾替换，然后下沉',
      '大顶堆 → 最大优先出队',
      '小顶堆 → 最小优先出队',
      'Java PriorityQueue 默认小顶堆'
    ],
    complexity: '入队 O(log n) | 出队 O(log n) | 查看队首 O(1)',
    relatedChapters: ['ch2-heap', 'ch2-priority-queue']
  },
  ds_floyd_cycle: {
    summary: '龟兔赛跑算法：快慢指针检测链表是否有环，并找到环入口。',
    keyPoints: [
      '快指针每次走2步，慢指针每次走1步',
      '若有环，快慢指针必在环内相遇',
      '相遇后，慢指针回到头部，两者同速前进',
      '再次相遇点即为环入口',
      '时间 O(n)，空间 O(1)'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch2-linkedlist']
  },
  tree_binary: {
    summary: '二叉树遍历：前序（根左右）、中序（左根右）、后序（左右根）。',
    keyPoints: [
      '前序遍历：根 → 左 → 右',
      '中序遍历：左 → 根 → 右（BST 中序为升序）',
      '后序遍历：左 → 右 → 根',
      '广度优先（层序遍历）：用队列实现',
      '深度优先：用栈（或递归）实现'
    ],
    complexity: '时间 O(n) | 空间 O(h)（h为树高）',
    relatedChapters: ['ch2-tree']
  },
  tree_bst: {
    summary: '二叉搜索树：左子树 < 根 < 右子树，中序遍历为升序。',
    keyPoints: [
      '左子树所有节点 < 根节点 < 右子树所有节点',
      '中序遍历得到升序序列',
      '查找/插入/删除平均 O(log n)',
      '最坏情况退化为链表 O(n)',
      '删除节点：无子节点直接删；一个子节点替换；两个子节点用后继替换'
    ],
    complexity: '查找/插入/删除 O(log n)平均 | 最坏 O(n) | 空间 O(n)',
    relatedChapters: ['ch3-bst']
  },
  tree_avl: {
    summary: 'AVL树：自平衡二叉搜索树，任意节点左右子树高度差 ≤ 1。',
    keyPoints: [
      '平衡因子 = 左子树高 - 右子树高，取值 {-1, 0, 1}',
      '插入后失衡四种情况：LL、RR、LR、RL',
      'LL → 右旋，RR → 左旋',
      'LR → 先左旋左孩子再右旋根',
      'RL → 先右旋右孩子再左旋根',
      '严格平衡，查找效率高，插入/删除旋转较多'
    ],
    complexity: '查找/插入/删除 O(log n) | 空间 O(n)',
    relatedChapters: ['ch3-avl']
  },
  tree_redblack: {
    summary: '红黑树：弱平衡二叉搜索树，通过颜色约束保持近似平衡。',
    keyPoints: [
      '五条性质：根黑、叶黑、红不连续、黑高相同、新节点为红',
      '插入修复：叔叔红 → 变色上溢；叔叔黑 → 旋转+变色',
      '比 AVL 旋转少，插入/删除更快',
      'Java TreeMap、HashMap 链表转树使用红黑树',
      '最长路径 ≤ 2 × 最短路径'
    ],
    complexity: '查找/插入/删除 O(log n) | 空间 O(n)',
    relatedChapters: ['ch3-redblack']
  },
  tree_23: {
    summary: '2-3树：多路平衡搜索树，节点可含1或2个key。',
    keyPoints: [
      '2节点：1个key，2个孩子',
      '3节点：2个key，3个孩子',
      '所有叶子在同一层（完美平衡）',
      '插入满节点时分裂，中间key上浮',
      '是B树的特例（t=2）',
      '红黑树是2-3树的等价表示'
    ],
    complexity: '查找/插入/删除 O(log n) | 空间 O(n)',
    relatedChapters: ['ch3-btree']
  },
  tree_btree: {
    summary: 'B树：多路平衡搜索树，每个节点最多 2t-1 个key。',
    keyPoints: [
      't为最小度数，每个节点最多 2t-1 个key',
      '根节点至少1个key，非根至少 t-1 个key',
      '插入满节点先分裂再插入',
      '所有叶子在同一层',
      '磁盘IO友好，常用于数据库索引'
    ],
    complexity: '查找/插入/删除 O(log n) | 空间 O(n)',
    relatedChapters: ['ch3-btree']
  },
  graph_dijkstra: {
    summary: 'Dijkstra算法：单源最短路径，不能处理负权边。',
    keyPoints: [
      '贪心策略：每次选距源点最近的未访问节点',
      '用优先级队列（小顶堆）优化',
      '松弛操作：if dist[u]+w < dist[v] then 更新',
      '不能处理负权边',
      '时间 O(E + V log V)（堆优化）'
    ],
    complexity: '时间 O(E + V log V) | 空间 O(V)',
    relatedChapters: ['ch4-graph', 'ch4-greedy']
  },
  graph_bellmanford: {
    summary: 'Bellman-Ford：单源最短路径，可处理负权边，能检测负环。',
    keyPoints: [
      '对所有边进行 V-1 轮松弛',
      '第 k 轮松弛得到最多经过 k 条边的最短路径',
      '第 V 轮若仍能松弛 → 存在负环',
      '时间 O(VE)，比 Dijkstra 慢但更通用'
    ],
    complexity: '时间 O(VE) | 空间 O(V)',
    relatedChapters: ['ch4-graph', 'ch4-dp']
  },
  graph_floyd: {
    summary: 'Floyd：多源最短路径，动态规划，可处理负权边但不能有负环。',
    keyPoints: [
      '动态规划：dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j])',
      '三重循环，k 为中间节点',
      '可处理负权边，不能处理负环',
      '时间 O(V³)，适合稠密图'
    ],
    complexity: '时间 O(V³) | 空间 O(V²)',
    relatedChapters: ['ch4-graph', 'ch4-dp']
  },
  graph_prim: {
    summary: 'Prim：从某点出发，逐步将最近的点加入MST。',
    keyPoints: [
      '贪心策略：每次选横切边中权重最小的',
      '从起点开始，维护已访问集合',
      '用优先级队列选择最小边',
      '适合稠密图',
      '时间 O(E log V)'
    ],
    complexity: '时间 O(E log V) | 空间 O(V)',
    relatedChapters: ['ch4-graph', 'ch4-greedy']
  },
  graph_kruskal: {
    summary: 'Kruskal：按边权排序，依次加入不构成环的边。',
    keyPoints: [
      '贪心策略：按边权从小到大排序',
      '用并查集判断是否构成环',
      'find(u) ≠ find(v) 则加入MST并union',
      '适合稀疏图',
      '时间 O(E log E)'
    ],
    complexity: '时间 O(E log E) | 空间 O(V)',
    relatedChapters: ['ch4-graph', 'ch4-greedy']
  },
  graph_bfs: {
    summary: 'BFS：广度优先搜索，用队列，逐层扩展。',
    keyPoints: [
      '用队列实现，FIFO',
      '访问起点 → 入队 → 循环出队 → 访问未访问邻居 → 入队',
      '可求无权图最短路径',
      '时间 O(V + E)'
    ],
    complexity: '时间 O(V + E) | 空间 O(V)',
    relatedChapters: ['ch4-graph']
  },
  graph_dfs: {
    summary: 'DFS：深度优先搜索，用栈（或递归），深入到底再回溯。',
    keyPoints: [
      '递归或显式栈实现',
      '访问起点 → 递归访问未访问邻居',
      '适合连通性判断、拓扑排序、环检测',
      '时间 O(V + E)'
    ],
    complexity: '时间 O(V + E) | 空间 O(V)',
    relatedChapters: ['ch4-graph']
  },
  recursion_fibonacci: {
    summary: '斐波那契数列：f(n) = f(n-1) + f(n-2)，经典递归案例。',
    keyPoints: [
      '递推关系：f(n) = f(n-1) + f(n-2)',
      '基准条件：f(0)=0, f(1)=1',
      '朴素递归 O(2ⁿ)，大量重复计算',
      '记忆化（缓存）优化后 O(n)',
      '尾递归优化：将中间结果作为参数传递'
    ],
    complexity: '朴素 O(2ⁿ) | 记忆化 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-recursion', 'ch4-dp']
  },
  huffman: {
    summary: 'Huffman树：贪心构建最优二叉树，用于数据压缩。',
    keyPoints: [
      '贪心策略：每次选频率最低的两个节点合并',
      '用优先级队列（小顶堆）维护频率',
      '频率高的字符编码短，频率低的编码长',
      '前缀码：任何字符的编码不是另一个的前缀',
      'WPL（带权路径长度）最小'
    ],
    complexity: '时间 O(n log n) | 空间 O(n)',
    relatedChapters: ['ch4-greedy', 'ch2-heap']
  },
  binary_operation: {
    summary: '二进制位运算：直接对整数的二进制位进行操作，高效且底层。',
    keyPoints: [
      '与 (&)：两位都为1结果为1，常用于掩码取特定位',
      '或 (|)：任一位为1结果为1，常用于置位',
      '异或 (^)：两位不同结果为1，常用于翻转位、不用临时变量交换',
      '非 (~)：0变1，1变0，注意有符号数的补码表示',
      '左移 (<<)：高位丢弃，低位补0，相当于 ×2',
      '右移 (>>)：算术右移高位补符号位，逻辑右移 (>>>) 高位补0',
      '常见技巧：n & (n-1) 去掉最低位1，判断2的幂 (n & (n-1)) == 0',
      '异或性质：a ^ a = 0, a ^ 0 = a, 交换律结合律'
    ],
    complexity: '时间 O(1) | 空间 O(1)',
    relatedChapters: ['ch1-binary-op']
  },
  cache_line: {
    summary: 'CPU缓存行：利用局部性原理，按行遍历比按列遍历快得多。',
    keyPoints: [
      '局部性原理：空间局部性 + 时间局部性',
      '缓存行通常 64 字节',
      '按行遍历：缓存命中率高',
      '按列遍历：大量缓存未命中',
      '对性能影响可达数倍'
    ],
    complexity: '—',
    relatedChapters: ['ch2-array']
  },
  lock_mechanism: {
    summary: '阻塞队列用锁保证线程安全：ReentrantLock 配合条件变量实现线程间协调。',
    keyPoints: [
      'Java 中用锁防止代码段交错执行：synchronized 或 ReentrantLock',
      'ReentrantLock 功能更丰富，配合 Condition 条件变量使用',
      '条件变量底层是个队列，存储需要等待的线程',
      '队列满时将 offer 线程加入条件队列并暂时释放锁',
      '队列不满时用 signal() 唤醒等待线程，被唤醒线程再次抢锁继续执行'
    ],
    complexity: '—',
    relatedChapters: ['ch2-blockqueue']
  },
  leetcode_146: {
    summary: 'LRU缓存：哈希表 + 双向链表，O(1) get/put。',
    keyPoints: [
      '哈希表存储 key → Node 映射，O(1) 查找',
      '双向链表维护访问顺序，最近访问在头部',
      'get/put 时将节点移到头部',
      '容量满时淘汰尾部节点（最久未使用）',
      '带哨兵节点简化链表操作'
    ],
    complexity: 'get O(1) | put O(1) | 空间 O(capacity)',
    relatedChapters: ['ch4-design', 'ch2-linkedlist']
  },
  leetcode_460: {
    summary: 'LFU缓存：频率相同时淘汰最久未使用的。',
    keyPoints: [
      '两个哈希表：keyMap + freqMap',
      'freqMap：频率 → LinkedHashSet<Node>',
      '访问时频率+1，移动到新频率层',
      '淘汰时从 minFreq 层选最旧节点',
      '同频率内按 LRU 淘汰'
    ],
    complexity: 'get O(log n) | put O(log n) | 空间 O(capacity)',
    relatedChapters: ['ch4-design', 'ch2-linkedlist']
  },
  leetcode_155: {
    summary: '最小栈：辅助栈同步记录当前最小值。',
    keyPoints: [
      '主栈存数据，辅助栈存当前最小值',
      'push 时同时更新辅助栈最小值',
      'pop 时两个栈同步弹出',
      'getMin 直接返回辅助栈顶',
      '空间换时间'
    ],
    complexity: 'push O(1) | pop O(1) | getMin O(1) | 空间 O(n)',
    relatedChapters: ['ch4-design', 'ch2-stack']
  },
  leetcode_1206: {
    summary: '跳表：多层链表，期望 O(log n) 查找/插入/删除。',
    keyPoints: [
      '多层索引链表，底层包含所有节点',
      '查找从最高层开始，逐层下降',
      '插入时随机决定层数（抛硬币）',
      '期望空间 O(n)，最坏 O(n log n)',
      'Redis 有序集合使用跳表'
    ],
    complexity: '查找/插入/删除 O(log n)期望 | 空间 O(n)',
    relatedChapters: ['ch4-design', 'ch2-linkedlist']
  },
  leetcode_355: {
    summary: 'Twitter设计：推文流 + 关注关系 + 合并K个有序链表。',
    keyPoints: [
      '推文用时间戳标记',
      'getNewsFeed：合并关注者最近的推文',
      '用优先级队列合并K个有序推文列表',
      'follow/unfollow 用 Set 存储',
      '每人推文链表只保留最近10条'
    ],
    complexity: 'postTweet O(1) | getNewsFeed O(n log k) | 空间 O(n)',
    relatedChapters: ['ch4-design', 'ch2-heap']
  },
  leetcode_11: {
    summary: '盛最多水的容器：双指针从两端向内收缩。',
    keyPoints: [
      '面积 = min(height[l], height[r]) × (r - l)',
      '双指针从两端出发',
      '移动较矮的一端（收缩宽度换高度）',
      '贪心：较矮端不可能获得更大面积'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer']
  },
  leetcode_15: {
    summary: '三数之和：排序 + 双指针，固定一个数找两数之和。',
    keyPoints: [
      '先排序，固定 nums[i]',
      '双指针 l=i+1, r=n-1',
      'sum=0 记录结果，跳过重复值',
      'sum<0 则 l++，sum>0 则 r--',
      '去重：跳过相同的 nums[i]、nums[l]、nums[r]'
    ],
    complexity: '时间 O(n²) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer', 'ch3-sort']
  },
  leetcode_18: {
    summary: '四数之和：排序 + 双重循环 + 双指针。',
    keyPoints: [
      '排序后两层循环固定 nums[i] 和 nums[j]',
      '双指针 l=j+1, r=n-1',
      '去重与三数之和类似',
      '注意溢出：用 long 存储 sum'
    ],
    complexity: '时间 O(n³) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer', 'ch3-sort']
  },
  leetcode_167: {
    summary: '两数之和II：有序数组，双指针。',
    keyPoints: [
      '数组已升序排序',
      '双指针 l=0, r=n-1',
      'sum=target 返回 [l+1, r+1]',
      'sum<target 则 l++，sum>target 则 r--'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer', 'ch1-binary-search']
  },
  leetcode_283: {
    summary: '移动零：双指针，快慢指针分区。',
    keyPoints: [
      '快指针遍历，慢指针指向下一个非零位置',
      '遇到非零元素则与慢指针位置交换',
      '快指针走到末尾后，慢指针之后全为0',
      '保持非零元素相对顺序'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer']
  },
  leetcode_28: {
    summary: 'KMP字符串匹配：利用 next 数组避免回溯。',
    keyPoints: [
      'next数组：最长公共前后缀长度',
      '不匹配时 j = next[j]，主串不回溯',
      '构建next数组 O(m)，匹配 O(n)',
      '比暴力法 O(nm) 更高效'
    ],
    complexity: '时间 O(n + m) | 空间 O(m)',
    relatedChapters: ['ch4-string']
  },
  leetcode_5: {
    summary: '最长回文子串：中心扩展法，从每个位置向两侧扩展。',
    keyPoints: [
      '回文中心可以是1个字符（奇数长度）或2个字符（偶数长度）',
      '对每个位置尝试两种扩展',
      'expand(s, i, j) 向两侧扩展直到不匹配',
      '记录最长回文的起始位置和长度'
    ],
    complexity: '时间 O(n²) | 空间 O(1)',
    relatedChapters: ['ch4-string']
  },
  leetcode_42: {
    summary: '接雨水：单调栈，维护递减高度序列。',
    keyPoints: [
      '单调递减栈存储索引',
      '遇到比栈顶高的柱子时弹出并计算',
      '水量 = min(左边界, 右边界) - 底部高度 × 宽度',
      '也可用左右最大值数组解法 O(n) O(n)'
    ],
    complexity: '时间 O(n) | 空间 O(n)',
    relatedChapters: ['ch4-monotonic', 'ch2-stack']
  },
  leetcode_239: {
    summary: '滑动窗口最大值：单调递减队列。',
    keyPoints: [
      '双端队列存储索引，保持对应值递减',
      '队首过期（超出窗口）则移除',
      '新元素从队尾弹出比它小的',
      '队首即为当前窗口最大值'
    ],
    complexity: '时间 O(n) | 空间 O(k)',
    relatedChapters: ['ch4-monotonic', 'ch2-queue']
  },
  leetcode_76: {
    summary: '最小覆盖子串：滑动窗口，右扩展左收缩。',
    keyPoints: [
      'need 和 window 两个哈希表',
      'right 扩展窗口，left 收缩窗口',
      'valid 记录满足条件的字符数',
      '当 valid == need.size 时收缩 left',
      '收缩时记录最小窗口'
    ],
    complexity: '时间 O(n) | 空间 O(k)（k为字符集）',
    relatedChapters: ['ch4-string', 'ch3-hashtable']
  },
  leetcode_51: {
    summary: 'N皇后：回溯法，逐行放置皇后。',
    keyPoints: [
      '逐行放置，每行一个皇后',
      'isValid：检查列、对角线冲突',
      '回溯：放置 → 递归 → 撤销',
      '剪枝：提前终止不合法的分支'
    ],
    complexity: '时间 O(n!) | 空间 O(n)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_37: {
    summary: '解数独：回溯法，逐格尝试1-9。',
    keyPoints: [
      '遍历每个空格',
      '尝试填入1-9，检查行列宫是否合法',
      '递归求解，失败则回溯',
      'isValid 检查行、列、3×3宫格'
    ],
    complexity: '时间 O(9ⁿ)（n为空格数） | 空间 O(n²)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_46: {
    summary: '全排列：回溯法，used数组标记已选元素。',
    keyPoints: [
      'path 记录当前排列',
      'used 数组标记已使用的元素',
      'path.size == nums.length 时记录结果',
      '回溯：选择 → 递归 → 撤销选择'
    ],
    complexity: '时间 O(n!) | 空间 O(n)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_47: {
    summary: '全排列II：有重复元素，需剪枝去重。',
    keyPoints: [
      '先排序使重复元素相邻',
      '剪枝条件：i>0 && nums[i]==nums[i-1] && !used[i-1]',
      '同一层中相同元素只选第一个',
      'used 数组 + 排序去重'
    ],
    complexity: '时间 O(n!) | 空间 O(n)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_39: {
    summary: '组合总和：回溯法，元素可重复使用。',
    keyPoints: [
      '先排序便于剪枝',
      'start 参数控制不回头选择',
      'candidates[i] > remain 时 break 剪枝',
      '元素可重复使用，下一层 start = i（非 i+1）'
    ],
    complexity: '时间 O(2ⁿ) | 空间 O(n)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_77: {
    summary: '组合：回溯法，从1到n中选k个数的所有组合。',
    keyPoints: [
      'start 控制选择范围（不回头）',
      'path.size == k 时记录结果',
      '剪枝：剩余元素不足以凑齐k个时提前终止',
      'for (i = start; i <= n - (k - path.size) + 1; i++)'
    ],
    complexity: '时间 O(C(n,k)) | 空间 O(k)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_14: {
    summary: '最长公共前缀：以第一个字符串为基准，逐字符比较。',
    keyPoints: [
      'prefix = strs[0]',
      '依次与每个字符串比较',
      'indexOf(prefix) != 0 则截短 prefix',
      'prefix 为空则提前返回'
    ],
    complexity: '时间 O(S)（S为所有字符串总长度） | 空间 O(1)',
    relatedChapters: ['ch4-string']
  },
  leetcode_121: {
    summary: '买卖股票I：一次交易，双指针或DP。',
    keyPoints: [
      '双指针：i 买 j 卖',
      '盈利为正则 j++，盈利为负则 i=j, j++',
      '记录最大利润',
      'DP：dp = max(dp, price - minPrice)'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-stock']
  },
  leetcode_122: {
    summary: '买卖股票II：多次交易，贪心累加所有正利润。',
    keyPoints: [
      '只要今天比昨天贵就卖出',
      '贪心：累加所有 prices[i] - prices[i-1] > 0',
      '等价于所有上涨段的利润之和'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-stock']
  },
  leetcode_123: {
    summary: '买卖股票III：最多两次交易，四个状态变量。',
    keyPoints: [
      'buy1 = max(buy1, -price) 第一次买入最大利润',
      'sell1 = max(sell1, buy1+price) 第一次卖出',
      'buy2 = max(buy2, sell1-price) 第二次买入',
      'sell2 = max(sell2, buy2+price) 第二次卖出',
      'sell2 即为最终结果'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-stock']
  },
  leetcode_309: {
    summary: '买卖股票(冷冻期)：DP三状态。',
    keyPoints: [
      'dp[i][0] = hold 持有股票',
      'dp[i][1] = sold 刚卖出（冷冻期）',
      'dp[i][2] = rest 不持有且非冷冻',
      'hold = max(hold, rest - price)',
      'sold = hold + price',
      'rest = max(rest, sold)'
    ],
    complexity: '时间 O(n) | 空间 O(n)（可优化为O(1)）',
    relatedChapters: ['ch4-stock']
  },
  leetcode_714: {
    summary: '买卖股票(手续费)：每次卖出扣手续费。',
    keyPoints: [
      'hold = max(hold, cash - price)',
      'cash = max(cash, hold + price - fee)',
      '在卖出时扣除手续费 fee',
      '贪心或DP均可'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-stock']
  },
  leetcode_295: {
    summary: '数据流中位数：大顶堆+小顶堆。',
    keyPoints: [
      '大顶堆存左半部分（较小的一半）',
      '小顶堆存右半部分（较大的一半）',
      '两堆大小差 ≤ 1',
      'addNum：先入大顶堆，再把大顶堆顶给小顶堆，平衡大小',
      'findMedian：堆顶平均或大顶堆顶'
    ],
    complexity: 'addNum O(log n) | findMedian O(1) | 空间 O(n)',
    relatedChapters: ['ch2-heap']
  },
  leetcode_98: {
    summary: '验证BST：递归验证每个节点在合法范围内。',
    keyPoints: [
      '每个节点值必须在 (min, max) 范围内',
      '左子树的上界 = 当前节点值',
      '右子树的下界 = 当前节点值',
      '初始 min=null, max=null 表示无界',
      '中序遍历应严格递增'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch3-bst']
  },
  leetcode_101: {
    summary: '对称二叉树：递归比较左右子树是否镜像。',
    keyPoints: [
      'check(a, b)：a 和 b 是否镜像对称',
      'a.val == b.val',
      'check(a.left, b.right) && check(a.right, b.left)',
      '根的左右子树互为镜像'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch2-tree']
  },
  leetcode_226: {
    summary: '翻转二叉树：递归交换每个节点的左右子树。',
    keyPoints: [
      '交换 node.left 和 node.right',
      '递归翻转左子树和右子树',
      '后序处理：先翻转子树再交换',
      '前序处理：先交换再翻转子树'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch2-tree']
  },
  leetcode_1008: {
    summary: '前序构造BST：利用前序遍历 + 值域约束。',
    keyPoints: [
      '前序遍历第一个元素是根',
      'idx 全局指针，按前序顺序构造',
      'build(min, max)：若 val 不在范围内返回 null',
      'val 在范围内则创建节点，idx++',
      '递归构造左子树(min, val) 和右子树(val, max)'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch3-bst']
  },
  leetcode_35: {
    summary: '在有序数组中查找目标值，若不存在则返回应插入的位置。',
    keyPoints: [
      '二分查找的变体',
      '当未找到时，left指针即为应插入位置',
      '时间复杂度 O(log n)'
    ],
    complexity: '最好 O(1) | 最坏 O(log n) | 平均 O(log n) | 空间 O(1)',
    relatedChapters: ['ch1-binary-search']
  },
  leetcode_34: {
    summary: '在有序数组中查找目标值的第一个和最后一个位置。',
    keyPoints: [
      '两次二分查找：一次找左边界，一次找右边界',
      '左边界：相等时继续向左找 j=m-1',
      '右边界：相等时继续向右找 i=m+1',
      '时间复杂度 O(log n)'
    ],
    complexity: '最好 O(1) | 最坏 O(log n) | 平均 O(log n) | 空间 O(1)',
    relatedChapters: ['ch1-binary-search']
  },
  leetcode_344: {
    summary: '原地反转字符数组，使用双指针对向交换。',
    keyPoints: [
      '双指针：left=0, right=n-1',
      '交换后left++, right--',
      '当left>=right时停止',
      '时间复杂度 O(n)，空间 O(1)'
    ],
    complexity: '最好 O(n) | 最坏 O(n) | 平均 O(n) | 空间 O(1)',
    relatedChapters: ['ch4-two-pointer']
  },
  leetcode_188: {
    summary: '最多进行k次交易求最大利润，使用动态规划。',
    keyPoints: [
      '状态定义：dp[t].buy 和 dp[t].sell 表示第t次交易的买入/卖出最大利润',
      '若k>n/2等价于无限次交易',
      '状态转移：buy=max(buy, sell-price), sell=max(sell, buy+price)',
      '时间复杂度 O(nk)'
    ],
    complexity: '最好 O(nk) | 最坏 O(nk) | 平均 O(nk) | 空间 O(k)',
    relatedChapters: ['ch4-stock', 'ch4-dp']
  },
  leetcode_300: {
    summary: '求最长严格递增子序列的长度，使用动态规划。',
    keyPoints: [
      'dp[i]表示以a[i]结尾的LIS长度',
      '对所有j<i，若a[j]<a[i]则dp[i]=max(dp[i],dp[j]+1)',
      '结果为max(dp)',
      '时间复杂度 O(n²)，可优化到O(n log n)'
    ],
    complexity: '最好 O(n²) | 最坏 O(n²) | 平均 O(n²) | 空间 O(n)',
    relatedChapters: ['ch4-dp']
  },
  leetcode_198: {
    summary: '不能偷相邻房屋，求最大金额，使用动态规划。',
    keyPoints: [
      'dp[i]表示前i个房屋能偷的最大金额',
      '状态转移：dp[i]=max(dp[i-1], dp[i-2]+a[i])',
      '初始化：dp[0]=a[0], dp[1]=max(a[0],a[1])',
      '可优化空间到O(1)'
    ],
    complexity: '最好 O(n) | 最坏 O(n) | 平均 O(n) | 空间 O(n)',
    relatedChapters: ['ch4-dp']
  },
  leetcode_40: {
    summary: '候选数组有重复元素，每个元素只能用一次，找出所有和为target的唯一组合。',
    keyPoints: [
      '回溯+剪枝',
      '先排序便于去重',
      '去重：i>start且candidates[i]==candidates[i-1]时跳过',
      '剪枝：candidates[i]>remain时break'
    ],
    complexity: '最好 O(2ⁿ) | 最坏 O(2ⁿ) | 平均 O(2ⁿ) | 空间 O(n)',
    relatedChapters: ['ch4-backtracking']
  },
  leetcode_216: {
    summary: '用1-9的数字，选k个使其和为n，找出所有组合。',
    keyPoints: [
      '回溯：从start开始尝试每个数字',
      'path长度等于k时检查和是否为n',
      '剪枝：i>remain时break',
      '数字只能用一次，下一层从i+1开始'
    ],
    complexity: '最好 O(C(9,k)) | 最坏 O(C(9,k)) | 平均 O(C(9,k)) | 空间 O(k)',
    relatedChapters: ['ch4-backtracking']
  },
  ds_queue_linked: {
    summary: '使用带头尾哨兵节点的单链表实现队列，FIFO先进先出。',
    keyPoints: [
      'offer在尾节点追加，O(1)',
      'poll从头部删除，O(1)',
      '尾指针tail避免遍历到尾部',
      '空队列时head.next=null'
    ],
    complexity: '入队 O(1) | 出队 O(1) | 查找 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-list', 'ch2-queue']
  },
  ds_queue_array: {
    summary: '使用环形数组实现队列，通过取模运算复用空间。',
    keyPoints: [
      'head和tail指针循环移动：tail=(tail+1)%capacity',
      'size字段区分队空和队满',
      '当size==capacity时队满',
      '相比非环形数组，出队后空间可复用'
    ],
    complexity: '入队 O(1) | 出队 O(1) | 查找 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-queue']
  },
  ds_stack_linked: {
    summary: '使用带头哨兵节点的单链表实现栈，LIFO后进先出。',
    keyPoints: [
      'push在头部插入，O(1)',
      'pop从头部删除，O(1)',
      'head.next指向栈顶元素',
      '空栈时head.next=null'
    ],
    complexity: '入栈 O(1) | 出栈 O(1) | 查找 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-list', 'ch2-stack']
  },
  ds_stack_array: {
    summary: '使用数组实现栈，top指针指示栈顶位置。',
    keyPoints: [
      'push：array[++top]=value',
      'pop：value=array[top--]',
      'top=-1表示空栈',
      'top+1==capacity表示栈满'
    ],
    complexity: '入栈 O(1) | 出栈 O(1) | 查找 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-stack']
  },
  ds_deque: {
    summary: '两端都可插入删除的队列，使用环形数组实现。',
    keyPoints: [
      'offerFirst/offerLast在两端插入',
      'pollFirst/pollLast在两端删除',
      'head=(head-1+capacity)%capacity 实现首部插入',
      'JDK中ArrayDeque即采用此实现'
    ],
    complexity: '首尾操作 O(1) | 查找 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-queue', 'ch2-stack']
  },
  dp_rod_cutting: {
    summary: '长度为n的钢条，不同长度价格不同，求最大收益。',
    keyPoints: [
      'dp[i]表示长度i的最大收益',
      '状态转移：dp[i]=max(prices[j]+dp[i-j]) (1<=j<=i)',
      'dp[0]=0为初始条件',
      '时间复杂度 O(n²)'
    ],
    complexity: '最好 O(n²) | 最坏 O(n²) | 平均 O(n²) | 空间 O(n)',
    relatedChapters: ['ch4-dp']
  },
  dp_lcs: {
    summary: '求两个字符串的最长公共子序列长度。',
    keyPoints: [
      'dp[i][j]表示s1前i个字符与s2前j个字符的LCS长度',
      '匹配时：dp[i][j]=dp[i-1][j-1]+1',
      '不匹配时：dp[i][j]=max(dp[i-1][j], dp[i][j-1])',
      '第0行第0列为0'
    ],
    complexity: '最好 O(mn) | 最坏 O(mn) | 平均 O(mn) | 空间 O(mn)',
    relatedChapters: ['ch4-dp']
  },
  dp_catalan: {
    summary: '组合数学中常见的数列，C(0)=1, C(n)=ΣC(i)*C(n-1-i)。',
    keyPoints: [
      'C[0]=1为初始条件',
      '递推：C[n]=ΣC[i]*C[n-1-i] (0<=i<n)',
      '应用：括号匹配、二叉树形态、出栈序列等',
      '时间复杂度 O(n²)'
    ],
    complexity: '最好 O(n²) | 最坏 O(n²) | 平均 O(n²) | 空间 O(n)',
    relatedChapters: ['ch4-dp', 'ch1-recursion']
  },
  dc_quick_select: {
    summary: '在无序数组中找第k小的元素，基于快排的分区思想。',
    keyPoints: [
      '选取pivot进行分区',
      '若pivot位置等于k-1则找到',
      '若pivot位置<k-1在右半部分找',
      '若pivot位置>k-1在左半部分找',
      '平均O(n)，最坏O(n²)'
    ],
    complexity: '最好 O(n) | 最坏 O(n²) | 平均 O(n) | 空间 O(log n)',
    relatedChapters: ['ch4-divideconquer']
  },
  dc_fast_pow: {
    summary: '高效计算x^n，利用分治思想将O(n)优化到O(log n)。',
    keyPoints: [
      '递归：pow(x,n)=pow(x,n/2)²',
      'n为奇数时再乘以x',
      'n为负数时取倒数',
      '时间复杂度 O(log n)'
    ],
    complexity: '最好 O(log n) | 最坏 O(log n) | 平均 O(log n) | 空间 O(log n)',
    relatedChapters: ['ch4-divideconquer']
  },
  dc_sqrt: {
    summary: '计算x的平方根的整数部分，使用二分查找。',
    keyPoints: [
      '在[0, x]范围内二分查找',
      'mid*mid<=x时left=mid，否则right=mid-1',
      '使用mid=(left+right+1)/2避免死循环',
      '时间复杂度 O(log x)'
    ],
    complexity: '最好 O(1) | 最坏 O(log x) | 平均 O(log x) | 空间 O(1)',
    relatedChapters: ['ch1-binary-search', 'ch4-divideconquer']
  },
  greedy_activity: {
    summary: '每个活动有开始和结束时间，求最多能安排多少不冲突的活动。',
    keyPoints: [
      '贪心策略：按结束时间排序',
      '选择结束最早且与已选活动不冲突的',
      '每次选择后更新lastEnd',
      '贪心选择可证明最优',
      '时间复杂度 O(n log n)（排序）'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n log n) | 平均 O(n log n) | 空间 O(n)',
    relatedChapters: ['ch4-greedy']
  },
  greedy_fractional_knapsack: {
    summary: '物品可分割的背包问题，按性价比贪心选择。',
    keyPoints: [
      '计算每个物品的性价比value/weight',
      '按性价比降序排序',
      '优先装入性价比高的物品',
      '装不下时按比例分割',
      '与0-1背包不同，分数背包可用贪心求最优'
    ],
    complexity: '最好 O(n log n) | 最坏 O(n log n) | 平均 O(n log n) | 空间 O(n)',
    relatedChapters: ['ch4-greedy']
  },
  graph_union_find: {
    summary: '并查集：用数组记录每个元素的根，支持 find（找根）和 union（合并集合）。',
    keyPoints: [
      's[x] = x 表示 x 是根节点（自身即为老大）',
      'find(x)：递归找到 x 的根，路径压缩让查找路径上的节点直接指向根',
      'union(x, y)：让 y 的根指向 x 的根，实现集合合并',
      'Union By Size：小集合合并到大集合，避免树退化成链表',
      '路径压缩 + 按大小合并，平均每次操作接近 O(α(n)) ≈ O(1)',
      '应用：连通分量、Kruskal 最小生成树、环检测'
    ],
    complexity: 'find O(α(n)) | union O(α(n)) | 空间 O(n)',
    relatedChapters: ['ch4-graph']
  },
  graph_topological: {
    summary: '拓扑排序：对 DAG（有向无环图）排序，使每条边 u→v 中 u 在 v 之前。',
    keyPoints: [
      'Kahn 算法：每次选入度为 0 的顶点入队，出队时减少后继入度',
      'DFS 算法：递归访问后压栈，最终栈顶到栈底即为拓扑序',
      '若结果顶点数 ≠ 图中顶点数，说明存在环',
      '仅适用于有向无环图（DAG）',
      '应用：编译依赖、课程安排、任务调度'
    ],
    complexity: '时间 O(V + E) | 空间 O(V)',
    relatedChapters: ['ch4-graph']
  },
  graph_topological_sort: {
    summary: '拓扑排序：对有向无环图（DAG）进行线性排序，使得每条边 u→v 中 u 在 v 之前。常用于编译依赖、课程安排、任务调度。',
    keyPoints: [
      'Kahn 算法（BFS）：统计入度，将入度为0的顶点入队，出队时减少后继入度，入度减到0则入队',
      'DFS 算法：递归访问后压栈，最终栈顶到栈底即为拓扑序；遇到"访问中"状态说明有环',
      '顶点状态：0-未访问 1-访问中 2-访问过，用于环检测',
      '若结果顶点数 ≠ 图中顶点数，说明存在环',
      '仅适用于有向无环图（DAG）',
      '应用：207 课程表、210 课程表 II、任务调度、编译顺序'
    ],
    complexity: '时间 O(V + E) | 空间 O(V)',
    relatedChapters: ['ch4-graph']
  },
  leetcode_104: {
    summary: '二叉树最大深度：后序遍历，max(左深, 右深) + 1。',
    keyPoints: [
      '后序遍历典型应用：先得到左右子树深度，再加一',
      '递归基准：node == null 返回 0',
      '深度定义：从根到最远叶子节点的边数（力扣定义为节点数）',
      '也可用层序遍历：层数即最大深度',
      '非递归后序：栈的最大高度即为最大深度'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch2-tree']
  },
  leetcode_111: {
    summary: '二叉树最小深度：根到最近叶子节点的深度。',
    keyPoints: [
      '与最大深度不同：当某子树为空时，不能返回 0 参与比较',
      '左空返回右深+1，右空返回左深+1',
      '左右均非空返回 min(左深, 右深) + 1',
      '层序遍历优化：遇到的第一个叶子节点所在层即为最小深度',
      '层序解法效率更高，找到即返回'
    ],
    complexity: '时间 O(n) | 空间 O(h)',
    relatedChapters: ['ch2-tree']
  },
  leetcode_105: {
    summary: '前序+中序构造二叉树：前序定根，中序切分左右子树。',
    keyPoints: [
      '前序遍历第一个元素即为根节点',
      '在中序遍历中找到根的位置，左边为左子树，右边为右子树',
      '递归构造左子树和右子树',
      '可优化：用 HashMap 存储中序值到索引的映射，避免每次线性查找',
      '类似题：106 中序+后序，1008 前序构造 BST'
    ],
    complexity: '时间 O(n²) | 可优化 O(n) | 空间 O(h)',
    relatedChapters: ['ch2-tree']
  },
  leetcode_206: {
    summary: '反转链表：迭代或递归，逐个翻转 next 指针。',
    keyPoints: [
      '迭代：prev/curr 双指针，暂存 next，翻转 curr.next=prev，前进',
      '递归：先反转后面的链表，再让 head.next.next = head，head.next = null',
      '递归基准：head == null || head.next == null',
      '时间 O(n)，空间 O(1)（迭代）或 O(n)（递归）',
      '变体：反转链表 II（92）、K 个一组反转（25）'
    ],
    complexity: '时间 O(n) | 空间 O(1)迭代/O(n)递归',
    relatedChapters: ['ch2-linkedlist']
  },
  leetcode_21: {
    summary: '合并两个有序链表：双指针比较，小的先接上。',
    keyPoints: [
      '创建哨兵节点 dummy，用 tail 指针追尾',
      '比较 l1.val 和 l2.val，小的接到 tail 后面',
      '一方遍历完，直接接上另一方剩余部分',
      '递归：比较头部小的节点，其 next 指向递归合并结果',
      '哨兵节点简化头指针处理'
    ],
    complexity: '时间 O(n + m) | 空间 O(1)迭代/O(n+m)递归',
    relatedChapters: ['ch2-linkedlist']
  },
  leetcode_141: {
    summary: '环形链表：快慢指针，快走2步慢走1步，相遇即有环。',
    keyPoints: [
      'Floyd 判圈算法（龟兔赛跑）',
      '快指针每次走2步，慢指针每次走1步',
      '若有环，快慢指针必在环内相遇',
      '若无环，快指针先到达 null',
      '进阶 142：相遇后慢指针回头部，两者同速前进，再次相遇即环入口'
    ],
    complexity: '时间 O(n) | 空间 O(1)',
    relatedChapters: ['ch2-linkedlist']
  },
  leetcode_232: {
    summary: '栈实现队列：两个栈，入队压入 in 栈，出队从 out 栈弹出。',
    keyPoints: [
      'push：直接压入 inStack',
      'pop/peek：若 outStack 为空，将 inStack 全部倒入 outStack 再操作',
      '倒入时 inStack 逐个弹出压入 outStack，顺序反转',
      '均摊时间复杂度 O(1)，每个元素最多入栈出栈各两次',
      '空队列条件：inStack 和 outStack 均为空'
    ],
    complexity: 'push O(1) | pop 均摊 O(1) | 空间 O(n)',
    relatedChapters: ['ch2-stack', 'ch2-queue']
  },
  leetcode_225: {
    summary: '队列实现栈：两个队列，入栈直接入队，出栈把前面的全部倒出只剩最后一个。',
    keyPoints: [
      'push：直接入队到主队列',
      'pop：将主队列前 n-1 个元素依次出队入到辅助队列，剩下的最后一个即为栈顶',
      '交换主队列和辅助队列',
      'top：类似 pop 但最后把元素放回',
      '也可用一个队列：push 时先入队，再把前面 n-1 个出队重新入队'
    ],
    complexity: 'push O(n)单队列/O(1)双队列 | pop O(n) | 空间 O(n)',
    relatedChapters: ['ch2-queue', 'ch2-stack']
  },
  leetcode_20: {
    summary: '有效括号：栈匹配，左括号入栈，右括号检查栈顶是否匹配。',
    keyPoints: [
      '遇到左括号 ( [ { 入栈',
      '遇到右括号 ) ] } 检查栈顶是否为对应左括号',
      '栈空时遇到右括号，或栈顶不匹配，返回 false',
      '遍历结束后栈应为空',
      '用 HashMap 存储右括号到左括号的映射，代码更简洁'
    ],
    complexity: '时间 O(n) | 空间 O(n)',
    relatedChapters: ['ch2-stack']
  },
  leetcode_322: {
    summary: '零钱兑换：完全背包求最少硬币数，dp[j] = min(dp[j], dp[j-coin]+1)。',
    keyPoints: [
      '完全背包问题：每种硬币可无限使用',
      'dp[j] 表示凑成金额 j 的最少硬币数',
      '初始化 dp[0] = 0，其余为 amount + 1（表示不可达）',
      '状态转移：dp[j] = min(dp[j], dp[j - coin] + 1)',
      '内层循环正序（完全背包特点），若倒序则变为 0-1 背包',
      '最后 dp[amount] > amount 表示无解，返回 -1'
    ],
    complexity: '时间 O(amount × n) | 空间 O(amount)',
    relatedChapters: ['ch4-dp']
  },
  leetcode_518: {
    summary: '零钱兑换 II：完全背包求组合数，dp[j] += dp[j-coin]。',
    keyPoints: [
      '求组合数（不区分顺序），完全背包变体',
      'dp[j] 表示凑成金额 j 的组合数',
      '初始化 dp[0] = 1（金额为 0 有一种凑法：什么都不选）',
      '外层遍历硬币，内层正序遍历金额 → 组合数',
      '若外层遍历金额，内层遍历硬币 → 排列数（LeetCode 377）',
      '组合数不区分顺序，排列数区分顺序'
    ],
    complexity: '时间 O(amount × n) | 空间 O(amount)',
    relatedChapters: ['ch4-dp']
  },
  leetcode_62: {
    summary: '不同路径：网格DP，dp[i][j] = dp[i-1][j] + dp[i][j-1]。',
    keyPoints: [
      '从左上角到右下角，每次只能向右或向下走一步',
      'dp[i][j] 表示到达 (i,j) 的路径数',
      '第一行和第一列均为 1（只有一种走法）',
      '状态转移：dp[i][j] = dp[i-1][j] + dp[i][j-1]',
      '可降维到一维：dp[j] += dp[j-1]',
      '组合数学解法：C(m+n-2, m-1)'
    ],
    complexity: '时间 O(m × n) | 空间 O(n)降维',
    relatedChapters: ['ch4-dp']
  },
  dp_knapsack01: {
    summary: '0-1背包：每件物品只能拿或不拿，dp[i][j] = max(不拿, 拿)。',
    keyPoints: [
      'dp[i][j] 表示前 i 件物品在容量 j 下的最大价值',
      '状态转移：dp[i][j] = max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])',
      '初始化：dp[0][j] = (j >= w[0]) ? v[0] : 0',
      '降维到一维：内层循环必须倒序，避免 dp[j-w[i]] 被提前覆盖',
      '降维后：dp[j] = max(dp[j], dp[j-w[i]] + v[i])，j 从 total 到 w[i] 倒序',
      '不能用贪心，贪心只适用于分数背包'
    ],
    complexity: '时间 O(n × W) | 空间 O(W)降维',
    relatedChapters: ['ch4-dp']
  },
  algorithm_dp_01knapsack: {
    summary: '0-1背包：n个物品有重量和价值，容量W的背包，每件物品只能拿或不拿，求最大价值。动态规划求解。',
    keyPoints: [
      'dp[i][j] 表示前 i 件物品在容量 j 下的最大价值',
      '状态转移：dp[i][j] = max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])',
      '  - x = dp[i-1][j]：不拿第i件物品',
      '  - y = dp[i-1][j-w[i]] + v[i]：拿第i件物品（剩余空间能装下的最大价值 + 当前物品价值）',
      '初始化：dp[0][j] = (j >= w[0]) ? v[0] : 0',
      '降维到一维：内层循环必须倒序（j 从 total 到 w[i]），避免 dp[j-w[i]] 被提前覆盖',
      '降维后：dp[j] = max(dp[j], dp[j-w[i]] + v[i])',
      '不能用贪心（贪心只适用于分数背包），需动态规划求最优解'
    ],
    complexity: '时间 O(n × W) | 空间 O(n×W) 或 O(W)降维',
    relatedChapters: ['ch4-dp']
  },
  dp_knapsack_complete: {
    summary: '完全背包：每件物品可无限件使用，dp[i][j] = max(不拿, 拿)。',
    keyPoints: [
      '与 0-1 背包区别：每件物品可重复使用',
      'dp[i][j] = max(dp[i-1][j], dp[i][j-w[i]] + v[i])',
      '注意是 dp[i][j-w[i]] 而非 dp[i-1][j-w[i]]，因为可以重复拿',
      '降维到一维：内层循环必须正序，因为同一物品可多次使用',
      '降维后：dp[j] = max(dp[j], dp[j-w[i]] + v[i])，j 从 w[i] 到 total 正序',
      '零钱兑换是求"最少硬币数"的完全背包变体'
    ],
    complexity: '时间 O(n × W) | 空间 O(W)降维',
    relatedChapters: ['ch4-dp']
  },
  algorithm_dp_complete_knapsack: {
    summary: '完全背包：n个物品有重量和价值，容量W的背包，每件物品可无限件使用，求最大价值。',
    keyPoints: [
      '与 0-1 背包区别：每件物品可重复使用',
      'dp[i][j] = max(dp[i-1][j], dp[i][j-w[i]] + v[i])',
      '  - x = dp[i-1][j]：不拿第i件物品',
      '  - y = dp[i][j-w[i]] + v[i]：拿第i件物品（注意是 dp[i] 不是 dp[i-1]，因为可重复拿）',
      '降维到一维：内层循环必须正序（j 从 w[i] 到 total），因为同一物品可多次使用',
      '降维后：dp[j] = max(dp[j], dp[j-w[i]] + v[i])',
      '零钱兑换是求"最少硬币数"的完全背包变体',
      '钢条切割本质是完全背包问题：背包容量=钢条总长度'
    ],
    complexity: '时间 O(n × W) | 空间 O(n×W) 或 O(W)降维',
    relatedChapters: ['ch4-dp']
  },
  recursion_hanoi: {
    summary: '汉诺塔：多路递归，n 个圆盘从 a 借助 b 移到 c。',
    keyPoints: [
      '规则：一次只能移动一个圆盘，大盘不能压在小盘上',
      '递归思路：把 n-1 个从 a 借 c 移到 b，把第 n 个从 a 移到 c，把 n-1 个从 b 借 a 移到 c',
      '函数签名：h(n, a, b, c) 表示把 n 个盘从 a 借 b 移到 c',
      '递归基准：n == 0 直接返回',
      '移动次数：2ⁿ - 1，时间复杂度 O(2ⁿ)',
      '是多路递归（分治）的经典案例'
    ],
    complexity: '时间 O(2ⁿ) | 空间 O(n)',
    relatedChapters: ['ch2-recursion']
  }
}

export const chapters = [
  {
    id: 'ch1',
    title: '初识算法',
    icon: '01',
    sections: [
      {
        id: 'ch1-algorithm',
        title: '什么是算法与数据结构',
        content: [
          { type: 'heading', text: '什么是算法' },
          { type: 'text', text: '在数学和计算机科学领域，算法是一系列有限的严谨指令，通常用于解决一类特定问题或执行计算。' },
          { type: 'quote', text: 'In mathematics and computer science, an algorithm is a finite sequence of rigorous instructions, typically used to solve a class of specific problems or to perform a computation.' },
          { type: 'text', text: '不正式地说，算法就是任何定义优良的计算过程：接收一些值作为输入，在有限的时间内，产生一些值作为输出。' },
          { type: 'heading', text: '什么是数据结构' },
          { type: 'text', text: '在计算机科学领域，数据结构是一种数据组织、管理和存储格式，通常被选择用来高效访问数据。' },
          { type: 'text', text: '数据结构是一种存储和组织数据的方式，旨在便于访问和修改。' },
          { type: 'quote', text: '程序 = 数据结构 + 算法' },
          { type: 'text', text: '它们是每一位程序员的基本功。下来我们通过对一个非常著名的二分查找算法的讲解来认识一下算法。' }
        ]
      },
      {
        id: 'ch1-binary-search',
        title: '二分查找',
        content: [
          { type: 'text', text: '二分查找（折半查找）是工作于有序数组的高效查找算法。核心思想：每次比较中间元素，将搜索范围缩小一半。' },
          { type: 'heading', text: '基础版' },
          { type: 'code', lang: 'java', text: 'public static int binarySearch(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) j = m - 1;\n    else if (a[m] < target) i = m + 1;\n    else return m;\n  }\n  return -1;\n}' },
          { type: 'text', text: '搜索区间 [i, j] 是闭区间，i ≤ j 表示还有未比较元素。中间索引 m = (i + j) >>> 1 使用无符号右移避免溢出。' },
          { type: 'heading', text: '改变版（左闭右开）' },
          { type: 'code', lang: 'java', text: 'public static int binarySearch(int[] a, int target) {\n  int i = 0, j = a.length;\n  while (i < j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) j = m;\n    else if (a[m] < target) i = m + 1;\n    else return m;\n  }\n  return -1;\n}' },
          { type: 'heading', text: '平衡版' },
          { type: 'text', text: '左闭右开区间 [i, j)，循环条件 j - i > 1，循环内仅一次比较。循环结束后检查 a[i] == target。平均比较次数更少，时间复杂度 Θ(log n)。' },
          { type: 'code', lang: 'java', text: 'public static int binarySearch(int[] a, int target) {\n  int i = 0, j = a.length;\n  while (1 < j - i) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) j = m;\n    else i = m;\n  }\n  return a[i] == target ? i : -1;\n}' },
          { type: 'heading', text: 'Leftmost 与 Rightmost' },
          { type: 'text', text: 'Leftmost 返回目标的最左位置（即 < target 的元素个数）。Rightmost 返回最右位置。可用于范围查询、求排名、求前任和后任。' },
          { type: 'code', lang: 'java', text: 'public static int leftmost(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target <= a[m]) j = m - 1;\n    else i = m + 1;\n  }\n  return i;\n}' },
          { type: 'code', lang: 'java', text: 'public static int rightmost(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) j = m - 1;\n    else i = m + 1;\n  }\n  return i - 1;\n}' },
          { type: 'heading', text: 'Leftmost 应用' },
          { type: 'list', items: [
            '求排名：leftmost(target) + 1',
            '求前任：a[leftmost(target) - 1]',
            '范围查询：x < target → [0, leftmost(target)-1]'
          ]},
          { type: 'heading', text: 'Rightmost 应用' },
          { type: 'list', items: [
            '求后任：a[rightmost(target) + 1]',
            '范围查询：x ≤ target → [0, rightmost(target)]',
            '范围查询：t1 ≤ x ≤ t2 → [leftmost(t1), rightmost(t2)]'
          ]},
          { type: 'heading', text: 'Java 版' },
          { type: 'text', text: 'Java Arrays.binarySearch 返回值若为负数，表示 -(插入点+1)。插入点即第一个大于 target 的元素索引。' },
          { type: 'code', lang: 'java', text: 'int index = Arrays.binarySearch(arr, target);\nif (index < 0) {\n  int insertIndex = -index - 1;\n}' },
          { type: 'heading', text: '时间复杂度' },
          { type: 'text', text: '每次循环搜索范围减半，总比较次数 log₂(n)。最坏 O(log n)，最好 O(1)（恰在中央），空间 O(1)。' }
        ]
      },
      {
        id: 'ch1-complexity',
        title: '衡量算法好坏',
        content: [
          { type: 'text', text: '时间复杂度衡量算法执行随数据规模增长的时间成本，不依赖于环境因素。' },
          { type: 'heading', text: '大 O 表示法' },
          { type: 'text', text: '渐进上界 O(g(n))：从某常数 n₀ 开始，c·g(n) 总位于 f(n) 上方，代表最差情况。' },
          { type: 'text', text: '渐进下界 Ω(g(n))：从某常数 n₀ 开始，c·g(n) 总位于 f(n) 下方，代表最好情况。' },
          { type: 'text', text: '渐进紧界 Θ(g(n))：同时满足 O 和 Ω，即上界与下界同阶。' },
          { type: 'heading', text: '常见复杂度' },
          { type: 'list', items: [
            'O(1) — 常量时间',
            'O(log n) — 对数时间',
            'O(n) — 线性时间',
            'O(n log n) — 拟线性时间',
            'O(n²) — 平方时间',
            'O(2ⁿ) — 指数时间',
            'O(n!) — 阶乘时间'
          ]},
          { type: 'heading', text: '化简规则' },
          { type: 'list', items: [
            '省略相乘常量：O(2n) → O(n)',
            '省略低次项：O(n² + n) → O(n²)',
            '不同底数对数可统一为 log n',
            'O(log₂n) = O(log₁₀n) = O(log n)'
          ]},
          { type: 'heading', text: '空间复杂度' },
          { type: 'text', text: '空间复杂度类似，衡量额外空间成本。二分查找仅需常数个指针 i, j, m，空间 O(1)。' },
          { type: 'heading', text: '二分查找复杂度' },
          { type: 'text', text: '二分查找最坏 O(log n)，空间 O(1)。普通线性查找最坏 O(n)。对于 n=10⁹，二分查找最多 30 次比较。' }
        ]
      },
      {
        id: 'ch1-ex-time-complexity',
        title: 'E01. 时间复杂度估算',
        content: [
          { type: 'text', text: '用函数 f(n) 表示算法效率与数据规模的关系，假设每次解决问题需要 1 微秒（10⁻⁶ 秒），进行估算：' },
          { type: 'list', items: [
            '如果 f(n) = n² 那么 1 秒能解决多少次问题？1 天呢？',
            '如果 f(n) = log₂(n) 那么 1 秒能解决多少次问题？1 天呢？',
            '如果 f(n) = n! 那么 1 秒能解决多少次问题？1 天呢？'
          ]},
          { type: 'heading', text: '参考解答' },
          { type: 'list', items: [
            '1 秒 √10⁶ = 1000 次，1 天 √(10⁶ × 3600 × 24) ≈ 293938 次',
            '1 秒 2¹⁰⁰⁰⁰⁰⁰ 次，1 天 2⁸⁶⁴⁰⁰⁰⁰⁰⁰⁰',
            '10! = 3628800，1 秒能解决 1000000 次，因此次数为 9 次；14! = 87178291200，一天能解决 86400000000 次，因此次数为 13 次'
          ]}
        ]
      },
      {
        id: 'ch1-ex-time-estimation',
        title: 'E02. 耗时估算',
        content: [
          { type: 'text', text: '一台机器对 200 个单词进行排序花了 200 秒（使用冒泡排序），那么花费 800 秒，大概可以对多少个单词进行排序？' },
          { type: 'list', items: [
            'a. 400',
            'b. 600',
            'c. 800',
            'd. 1600'
          ]},
          { type: 'heading', text: '答案' },
          { type: 'text', text: 'a. 400' },
          { type: 'heading', text: '解释' },
          { type: 'list', items: [
            '冒泡排序时间复杂度是 O(N²)',
            '时间增长 4 倍，因此能处理的数据量是原来的 √4 = 2 倍'
          ]}
        ]
      },
      {
        id: 'ch1-ex-704',
        title: 'E03. 二分查找 - Leetcode 704',
        content: [
          { type: 'text', text: '要点：减而治之，可以用递归或非递归实现。' },
          { type: 'text', text: '给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target，写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。' },
          { type: 'heading', text: '示例' },
          { type: 'code', lang: 'java', text: '输入: nums = [-1,0,3,5,9,12], target = 9\n输出: 4\n解释: 9 出现在 nums 中并且下标为 4\n\n输入: nums = [-1,0,3,5,9,12], target = 2\n输出: -1\n解释: 2 不存在 nums 中因此返回 -1' },
          { type: 'quote', text: '参考答案：略，可以用讲过的任意一种二分求解。' }
        ]
      },
      {
        id: 'ch1-ex-35',
        title: 'E04. 搜索插入位置 - Leetcode 35',
        content: [
          { type: 'text', text: '要点：理解谁代表插入位置。' },
          { type: 'text', text: '给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。' },
          { type: 'heading', text: '示例' },
          { type: 'code', lang: 'java', text: '输入: nums = [1,3,5,6], target = 5\n输出: 2\n\n输入: nums = [1,3,5,6], target = 2\n输出: 1\n\n输入: nums = [1,3,5,6], target = 7\n输出: 4' },
          { type: 'heading', text: '参考答案1：基础版改写' },
          { type: 'text', text: '基础版中，找到返回 m，没找到 i 代表插入点。' },
          { type: 'code', lang: 'java', text: 'public int searchInsert(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) {\n      j = m - 1;\n    } else if (a[m] < target) {\n      i = m + 1;\n    } else {\n      return m;\n    }\n  }\n  return i;\n}' },
          { type: 'heading', text: '参考答案2：平衡版改写' },
          { type: 'text', text: '如果 target == a[i] 返回 i 表示找到；如果 target < a[i]，在 i 位置插入；如果 a[i] < target，在 i+1 位置插入。' },
          { type: 'code', lang: 'java', text: 'public static int searchInsert(int[] a, int target) {\n  int i = 0, j = a.length;\n  while (1 < j - i) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) {\n      j = m;\n    } else {\n      i = m;\n    }\n  }\n  return (target <= a[i]) ? i : i + 1;\n}' },
          { type: 'heading', text: '参考答案3：leftmost 版本' },
          { type: 'text', text: '返回值即为插入位置（并能处理元素重复的情况）。' },
          { type: 'code', lang: 'java', text: 'public int searchInsert(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target <= a[m]) {\n      j = m - 1;\n    } else {\n      i = m + 1;\n    }\n  }\n  return i;\n}' }
        ]
      },
      {
        id: 'ch1-ex-34',
        title: 'E05. 搜索开始结束位置 - Leetcode 34',
        content: [
          { type: 'text', text: '给你一个按照非递减顺序排列的整数数组 nums，和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。' },
          { type: 'text', text: '如果数组中不存在目标值 target，返回 [-1, -1]。' },
          { type: 'quote', text: '必须设计并实现时间复杂度为 O(log n) 的算法解决此问题。' },
          { type: 'heading', text: '示例' },
          { type: 'code', lang: 'java', text: '输入：nums = [5,7,7,8,8,10], target = 8\n输出：[3,4]\n\n输入：nums = [5,7,7,8,8,10], target = 6\n输出：[-1,-1]\n\n输入：nums = [], target = 0\n输出：[-1,-1]' },
          { type: 'heading', text: '参考答案' },
          { type: 'code', lang: 'java', text: 'public static int left(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  int candidate = -1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) {\n      j = m - 1;\n    } else if (a[m] < target) {\n      i = m + 1;\n    } else {\n      candidate = m;\n      j = m - 1;\n    }\n  }\n  return candidate;\n}\n\npublic static int right(int[] a, int target) {\n  int i = 0, j = a.length - 1;\n  int candidate = -1;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (target < a[m]) {\n      j = m - 1;\n    } else if (a[m] < target) {\n      i = m + 1;\n    } else {\n      candidate = m;\n      i = m + 1;\n    }\n  }\n  return candidate;\n}\n\npublic static int[] searchRange(int[] nums, int target) {\n  int x = left(nums, target);\n  if (x == -1) {\n    return new int[] {-1, -1};\n  } else {\n    return new int[] {x, right(nums, target)};\n  }\n}' }
        ]
      },
      {
        id: 'ch1-binary-op',
        title: '二进制位运算',
        content: [
          { type: 'text', text: '位运算直接对整数的二进制位进行操作，是最底层的运算方式，常用于性能优化、状态压缩、权限控制等场景。' },
          { type: 'heading', text: '基本运算符' },
          { type: 'list', items: [
            '&（与）：两位都为1结果为1，常用于掩码取特定位',
            '|（或）：任一位为1结果为1，常用于置位',
            '^（异或）：两位不同结果为1，常用于翻转位',
            '~（非）：0变1，1变0（注意有符号数补码）',
            '<<（左移）：高位丢弃低位补0，相当于 ×2',
            '>>（算术右移）：高位补符号位',
            '>>>（逻辑右移）：高位补0'
          ]},
          { type: 'heading', text: '与运算（&）' },
          { type: 'text', text: '常用于掩码：取出一个数的某些位。例如 n & 0xFF 取低8位。' },
          { type: 'code', lang: 'java', text: 'int a = 0b1100;  // 12\nint b = 0b1010;  // 10\nint c = a & b;   // 0b1000 = 8\n// 掩码：判断第 k 位是否为1\nboolean isSet = (n & (1 << k)) != 0;' },
          { type: 'heading', text: '或运算（|）' },
          { type: 'text', text: '常用于置位：把一个数的某些位设为1。' },
          { type: 'code', lang: 'java', text: 'int a = 0b1100;  // 12\nint b = 0b1010;  // 10\nint c = a | b;   // 0b1110 = 14\n// 置位：把第 k 位设为1\nn |= (1 << k);' },
          { type: 'heading', text: '异或运算（^）' },
          { type: 'text', text: '异或性质：a ^ a = 0, a ^ 0 = a, 满足交换律和结合律。常用于翻转位、不用临时变量交换、找唯一数。' },
          { type: 'code', lang: 'java', text: 'int a = 0b1100;  // 12\nint b = 0b1010;  // 10\nint c = a ^ b;   // 0b0110 = 6\n\n// 不用临时变量交换\na = a ^ b;\nb = a ^ b;  // (a^b)^b = a\na = a ^ b;  // (a^b)^a = b\n\n// 找数组中唯一出现一次的数（其他都出现两次）\nint single = 0;\nfor (int x : nums) single ^= x;' },
          { type: 'heading', text: '移位运算' },
          { type: 'code', lang: 'java', text: 'int a = 4;          // 0b0100\nint left = a << 1;   // 0b1000 = 8  (×2)\nint right = a >> 1;  // 0b0010 = 2  (÷2)\nint uright = a >>> 1; // 逻辑右移，无符号数' },
          { type: 'heading', text: '常见技巧' },
          { type: 'list', items: [
            'n & (n-1)：去掉 n 最低位的1',
            '判断2的幂：(n & (n-1)) == 0',
            '判断奇偶：(n & 1) == 1 为奇数',
            'n & (-n)：取 n 最低位的1（lowbit）',
            '交换两数：a^=b; b^=a; a^=b;',
            '不用+求和：while(b!=0){ int c=a^b; b=(a&b)<<1; a=c; }'
          ]},
          { type: 'heading', text: '应用场景' },
          { type: 'list', items: [
            '权限控制：Linux 文件权限 rwx 用3位二进制表示',
            '状态压缩DP：TSP问题用二进制位表示已访问集合',
            '布隆过滤器：多个哈希函数用位运算映射',
            '位图（Bitmap）：用每一位表示一个数是否存在',
            'Redis 的 SDS、Java BitSet 都基于位运算'
          ]}
        ]
      }
    ]
  },
  {
    id: 'ch2',
    title: '基础数据结构',
    icon: '02',
    sections: [
      {
        id: 'ch2-data-structure',
        title: '数据结构概述',
        content: [
          { type: 'text', text: '数据结构是计算机存储、组织数据的方式，是相互之间存在一种或多种特定关系的数据元素的集合。' },
          { type: 'quote', text: '程序 = 数据结构 + 算法' },
          { type: 'heading', text: '逻辑结构' },
          { type: 'list', items: [
            '集合：元素同属一个集合，无其他关系',
            '线性结构：元素一对一关系（数组、链表、栈、队列）',
            '树形结构：元素一对多关系（二叉树、B 树）',
            '图形结构：元素多对多关系（有向图、无向图）'
          ]},
          { type: 'heading', text: '物理结构' },
          { type: 'list', items: [
            '顺序存储：连续内存空间（数组）',
            '链式存储：不连续，靠指针连接（链表）',
            '索引存储：建立附加索引表',
            '散列存储：通过哈希函数定位（哈希表）'
          ]},
          { type: 'heading', text: '操作' },
          { type: 'text', text: '数据结构的基本操作：增、删、改、查。不同数据结构在不同操作上有不同时间复杂度。' }
        ]
      },
      {
        id: 'ch2-array',
        title: '数组与动态数组',
        content: [
          { type: 'text', text: '数组是连续存储的元素集合，每个元素通过索引标识。地址公式：BaseAddress + i × size。' },
          { type: 'text', text: '随机访问 O(1)，但插入/删除需要移动元素，最坏 O(n)。' },
          { type: 'heading', text: '动态数组' },
          { type: 'text', text: '当容量不足时自动扩容。常见策略：1.5倍、1.618倍、2倍扩容。扩容需要复制旧数据到新数组。' },
          { type: 'code', lang: 'java', text: 'private void checkAndGrow() {\n  if (size == 0) {\n    array = new int[capacity];\n  } else if (size == capacity) {\n    capacity += capacity >> 1;\n    int[] newArray = new int[capacity];\n    System.arraycopy(array, 0, newArray, 0, size);\n    array = newArray;\n  }\n}' },
          { type: 'heading', text: '插入与删除' },
          { type: 'code', lang: 'java', text: 'public void add(int index, int element) {\n  checkAndGrow();\n  System.arraycopy(array, index, array, index+1, size-index);\n  array[index] = element;\n  size++;\n}\n\npublic int remove(int index) {\n  int removed = array[index];\n  System.arraycopy(array, index+1, array, index, size-index-1);\n  size--;\n  return removed;\n}' },
          { type: 'heading', text: '局部性原理' },
          { type: 'text', text: 'CPU缓存以缓存行（通常64字节）为单位加载。按行遍历数组时缓存命中率高，按列遍历则大量缓存未命中，性能差异可达数倍。' },
          { type: 'heading', text: '插入或删除时间复杂度' },
          { type: 'list', items: [
            '头部插入/删除 O(n)：需移动所有元素',
            '中间插入/删除 O(n)：需移动部分元素',
            '尾部插入/删除 O(1)均摊',
            '随机访问 O(1)'
          ]},
          { type: 'heading', text: '二维数组' },
          { type: 'text', text: 'Java 中二维数组本质是一维数组的数组，每行可以是不同长度（不规则数组）。按行遍历利用局部性原理。' }
        ]
      },
      {
        id: 'ch2-linkedlist',
        title: '链表',
        content: [
          { type: 'text', text: '链表通过指针连接节点，不连续存储。每个节点 = 数据 + next 指针。' },
          { type: 'text', text: '单向链表：head → node1 → node2 → ... → null。头部插入/删除 O(1)，随机访问 O(n)。' },
          { type: 'heading', text: '节点定义' },
          { type: 'code', lang: 'java', text: 'private static class Node {\n  int value;\n  Node next;\n  public Node(int value, Node next) {\n    this.value = value;\n    this.next = next;\n  }\n}' },
          { type: 'heading', text: '带头节点单向链表' },
          { type: 'code', lang: 'java', text: 'public void addFirst(int value) {\n  head.next = new Node(value, head.next);\n}\n\npublic void addLast(int value) {\n  Node p = head;\n  while (p.next != null) p = p.next;\n  p.next = new Node(value, null);\n}' },
          { type: 'heading', text: '带哨兵的双向链表' },
          { type: 'text', text: '哨兵节点（sentinel）的 prev 和 next 都指向自己。哨兵.next = 头节点，哨兵.prev = 尾节点。无需特判头尾边界，代码更简洁。' },
          { type: 'code', lang: 'java', text: 'public void addFirst(int value) {\n  Node next = sentinel.next;\n  Node prev = sentinel;\n  Node added = new Node(prev, value, next);\n  prev.next = added;\n  next.prev = added;\n}' },
          { type: 'heading', text: 'Floyd 判圈（龟兔赛跑）' },
          { type: 'text', text: '快慢指针检测环：快指针走2步，慢指针走1步。若有环必相遇。相遇后慢指针回头部，同速前进再次相遇即为环入口。' },
          { type: 'heading', text: 'E01. 反转链表 - Leetcode 206' },
          { type: 'text', text: '迭代法：用 prev/curr 双指针，暂存 next 后翻转 curr.next，再前进。' },
          { type: 'code', lang: 'java', text: 'public ListNode reverseList(ListNode head) {\n  ListNode prev = null;\n  ListNode curr = head;\n  while (curr != null) {\n    ListNode next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}' },
          { type: 'text', text: '递归法：先反转后面的链表，再让 head.next.next = head，head.next = null。' },
          { type: 'code', lang: 'java', text: 'public ListNode reverseList(ListNode head) {\n  if (head == null || head.next == null) return head;\n  ListNode newHead = reverseList(head.next);\n  head.next.next = head;\n  head.next = null;\n  return newHead;\n}' },
          { type: 'heading', text: 'E06. 合并两个有序链表 - Leetcode 21' },
          { type: 'text', text: '创建哨兵节点 dummy，用 tail 追尾，比较两个链表头部，小的先接上。' },
          { type: 'code', lang: 'java', text: 'public ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n  ListNode dummy = new ListNode(-1);\n  ListNode tail = dummy;\n  while (l1 != null && l2 != null) {\n    if (l1.val <= l2.val) {\n      tail.next = l1;\n      l1 = l1.next;\n    } else {\n      tail.next = l2;\n      l2 = l2.next;\n    }\n    tail = tail.next;\n  }\n  tail.next = (l1 != null) ? l1 : l2;\n  return dummy.next;\n}' },
          { type: 'heading', text: 'E10. 环形链表 - Leetcode 141' },
          { type: 'text', text: 'Floyd 判圈：快指针走2步，慢指针走1步，相遇即有环。' },
          { type: 'code', lang: 'java', text: 'public boolean hasCycle(ListNode head) {\n  ListNode slow = head;\n  ListNode fast = head;\n  while (fast != null && fast.next != null) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow == fast) return true;\n  }\n  return false;\n}' },
          { type: 'heading', text: '常见链表问题' },
          { type: 'list', items: [
            '反转链表（递归、迭代）',
            '判断是否有环（Floyd）',
            '找环入口（Floyd 变种）',
            '合并两个有序链表',
            '删除倒数第 N 个节点',
            '两两交换相邻节点'
          ]}
        ]
      },
      {
        id: 'ch2-recursion',
        title: '递归',
        content: [
          { type: 'text', text: '递归是函数调用自身。每个递归需要：①基准条件（Base Case）②递推关系。' },
          { type: 'heading', text: '单路递归' },
          { type: 'text', text: '每层只递归调用一次，如阶乘 f(n) = n × f(n-1)。' },
          { type: 'code', lang: 'java', text: 'public static int factorial(int n) {\n  if (n == 1) return 1;\n  return n * factorial(n - 1);\n}' },
          { type: 'heading', text: '多路递归' },
          { type: 'text', text: '每层递归多次，如斐波那契 f(n) = f(n-1) + f(n-2)。朴素递归有大量重复计算 O(2ⁿ)。' },
          { type: 'code', lang: 'java', text: 'public static int fibonacci(int n) {\n  if (n == 0) return 0;\n  if (n == 1) return 1;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}' },
          { type: 'heading', text: '记忆法优化' },
          { type: 'text', text: '用数组/Map缓存已计算结果，避免重复递归。斐波那契优化后 O(n)。' },
          { type: 'heading', text: '递归执行流程' },
          { type: 'text', text: '递归本质是方法调用，每次调用都会在栈上分配栈帧。递归深度过大会导致 StackOverflowError。' },
          { type: 'heading', text: '主定理（Master Theorem）' },
          { type: 'text', text: '对于 T(n) = aT(n/b) + f(n)，根据 a、b、f(n) 的关系确定时间复杂度。' },
          { type: 'list', items: [
            '若 f(n) = O(n^log_b(a))：T(n) = O(n^log_b(a) log n)',
            '若 f(n) > O(n^log_b(a))：T(n) = O(f(n))',
            '若 f(n) < O(n^log_b(a))：T(n) = O(n^log_b(a))'
          ]},
          { type: 'heading', text: '尾递归' },
          { type: 'text', text: '递归调用是函数最后一步。某些编译器/解释器可优化为循环，避免栈溢出。Java 不支持尾递归优化。' },
          { type: 'heading', text: 'E02. 汉诺塔（多路递归）' },
          { type: 'text', text: '规则：一次只能移动一个圆盘，大盘不能压在小盘上。递归思路：把 n-1 个从 a 借 c 移到 b，把第 n 个从 a 移到 c，把 n-1 个从 b 借 a 移到 c。移动次数 2ⁿ - 1。' },
          { type: 'code', lang: 'java', text: 'static LinkedList<Integer> a = new LinkedList<>();\nstatic LinkedList<Integer> b = new LinkedList<>();\nstatic LinkedList<Integer> c = new LinkedList<>();\n\nstatic void h(int n, LinkedList<Integer> a,\n              LinkedList<Integer> b,\n              LinkedList<Integer> c) {\n  if (n == 0) return;\n  h(n - 1, a, c, b);       // 把 n-1 个从 a 借 c 移到 b\n  c.addLast(a.removeLast()); // 把第 n 个从 a 移到 c\n  h(n - 1, b, a, c);       // 把 n-1 个从 b 借 a 移到 c\n}' },
          { type: 'heading', text: '递归 vs 迭代' },
          { type: 'list', items: [
            '递归代码简洁，符合思维',
            '递归有栈空间开销 O(h)',
            '迭代通常性能更好但代码复杂',
            '所有递归都可以转为迭代'
          ]}
        ]
      },
      {
        id: 'ch2-queue',
        title: '队列',
        content: [
          { type: 'text', text: '队列是先进先出（FIFO）结构。offer 入队，poll 出队，均 O(1)。' },
          { type: 'text', text: '可用链表或环形数组实现。环形数组利用取模运算复用空间。' },
          { type: 'heading', text: '环形数组实现' },
          { type: 'code', lang: 'java', text: 'public class ArrayQueue<E> {\n  private E[] array;\n  private int head = 0;\n  private int tail = 0;\n  \n  public boolean offer(E value) {\n    array[tail] = value;\n    tail = (tail + 1) % array.length;\n    return true;\n  }\n  \n  public E poll() {\n    E value = array[head];\n    head = (head + 1) % array.length;\n    return value;\n  }\n}' },
          { type: 'heading', text: '判断空与满' },
          { type: 'list', items: [
            '方法1：size 计数',
            '方法2：(tail + 1) % length == head 判满',
            '方法2会浪费一个位置'
          ]},
          { type: 'heading', text: '应用场景' },
          { type: 'list', items: [
            'BFS 广度优先搜索',
            '任务调度',
            '消息队列',
            '生产者消费者模型'
          ]},
          { type: 'heading', text: 'E04. 栈实现队列 - Leetcode 232' },
          { type: 'text', text: '两个栈：push 压入 inStack，pop/peek 时若 outStack 为空则把 inStack 全部倒入 outStack 再操作。' },
          { type: 'code', lang: 'java', text: 'class MyQueue {\n  Deque<Integer> inStack = new LinkedList<>();\n  Deque<Integer> outStack = new LinkedList<>();\n  \n  public void push(int x) {\n    inStack.push(x);\n  }\n  \n  public int pop() {\n    if (outStack.isEmpty()) {\n      while (!inStack.isEmpty()) outStack.push(inStack.pop());\n    }\n    return outStack.pop();\n  }\n  \n  public int peek() {\n    if (outStack.isEmpty()) {\n      while (!inStack.isEmpty()) outStack.push(inStack.pop());\n    }\n    return outStack.peek();\n  }\n  \n  public boolean empty() {\n    return inStack.isEmpty() && outStack.isEmpty();\n  }\n}' }
        ]
      },
      {
        id: 'ch2-stack',
        title: '栈',
        content: [
          { type: 'text', text: '栈是后进先出（LIFO）结构。push 入栈，pop 出栈，peek 查看栈顶，均 O(1)。' },
          { type: 'text', text: '可用链表或数组实现。' },
          { type: 'heading', text: '数组实现' },
          { type: 'code', lang: 'java', text: 'public class ArrayStack<E> {\n  private E[] array;\n  private int top = 0;\n  \n  public void push(E value) {\n    array[top++] = value;\n  }\n  \n  public E pop() {\n    return array[--top];\n  }\n  \n  public E peek() {\n    return array[top - 1];\n  }\n}' },
          { type: 'heading', text: '应用' },
          { type: 'list', items: [
            '表达式求值（中缀转后缀）',
            '括号匹配',
            '函数调用栈',
            '回溯算法',
            '单调栈（接雨水、下一个更大元素）',
            '浏览器前进后退',
            '撤销操作'
          ]},
          { type: 'heading', text: '函数调用栈' },
          { type: 'text', text: '每次方法调用都会创建栈帧，存储局部变量、参数、返回地址。递归深度过大会导致栈溢出。' },
          { type: 'heading', text: 'E01. 有效的括号 - Leetcode 20' },
          { type: 'code', lang: 'java', text: 'public boolean isValid(String s) {\n  Deque<Character> stack = new LinkedList<>();\n  for (char c : s.toCharArray()) {\n    if (c == \'(\') stack.push(\')\');\n    else if (c == \'[\') stack.push(\']\');\n    else if (c == \'{\') stack.push(\'}\');\n    else if (stack.isEmpty() || stack.pop() != c) return false;\n  }\n  return stack.isEmpty();\n}' },
          { type: 'heading', text: 'E05. 队列实现栈 - Leetcode 225' },
          { type: 'text', text: '一个队列：push 后把前面 n-1 个出队重新入队，使队首始终是栈顶。' },
          { type: 'code', lang: 'java', text: 'class MyStack {\n  Queue<Integer> queue = new LinkedList<>();\n  \n  public void push(int x) {\n    queue.offer(x);\n    int size = queue.size();\n    for (int i = 0; i < size - 1; i++) {\n      queue.offer(queue.poll());\n    }\n  }\n  \n  public int pop() {\n    return queue.poll();\n  }\n  \n  public int top() {\n    return queue.peek();\n  }\n  \n  public boolean empty() {\n    return queue.isEmpty();\n  }\n}' }
        ]
      },
      {
        id: 'ch2-deque',
        title: '双端队列',
        content: [
          { type: 'text', text: '双端队列（Deque）两端均可入队出队。Java ArrayDeque 实现。' },
          { type: 'heading', text: '核心方法' },
          { type: 'list', items: [
            'offerFirst/offerLast：队首/队尾入队',
            'pollFirst/pollLast：队首/队尾出队',
            'peekFirst/peekLast：查看队首/队尾'
          ]},
          { type: 'heading', text: '用双端队列实现栈和队列' },
          { type: 'list', items: [
            '栈：只用 offerFirst + pollFirst',
            '队列：offerLast + pollFirst',
            'Java 推荐 ArrayDeque 替代 Stack 类'
          ]},
          { type: 'heading', text: 'ArrayDeque 特点' },
          { type: 'list', items: [
            '基于数组实现，初始容量 16',
            '不允许可为 null 的元素',
            '非线程安全',
            '可作为栈或队列使用'
          ]}
        ]
      },
      {
        id: 'ch2-priority-queue',
        title: '优先级队列',
        content: [
          { type: 'text', text: '优先级队列：出队顺序按优先级而非入队顺序。' },
          { type: 'text', text: '三种实现：无序数组（入队O(1)出队O(n)）、有序数组（入队O(n)出队O(1)）、堆（入队出队均O(log n)）。' },
          { type: 'text', text: '堆实现是最优平衡，Java PriorityQueue 即基于堆。' },
          { type: 'heading', text: 'Java PriorityQueue' },
          { type: 'code', lang: 'java', text: 'PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(5); pq.offer(1); pq.offer(3);\nSystem.out.println(pq.poll()); // 1（默认小顶堆）\n\nPriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());' },
          { type: 'heading', text: '应用场景' },
          { type: 'list', items: [
            'Top-K 问题',
            '合并 K 个有序链表',
            '任务调度',
            'Dijkstra 最短路径',
            'Prim 最小生成树',
            '数据流中位数（大顶堆+小顶堆）'
          ]}
        ]
      },
      {
        id: 'ch2-blockqueue',
        title: '阻塞队列',
        content: [
          { type: 'text', text: '阻塞队列（BlockingQueue）是 Java 并发包中的接口，在队列空时获取阻塞，队列满时添加阻塞。' },
          { type: 'heading', text: '主要实现' },
          { type: 'list', items: [
            'ArrayBlockingQueue：基于数组的有界阻塞队列',
            'LinkedBlockingQueue：基于链表的可选有界阻塞队列',
            'PriorityBlockingQueue：支持优先级的无界阻塞队列',
            'DelayQueue：延时获取元素的无界阻塞队列',
            'SynchronousQueue：不存储元素的同步队列'
          ]},
          { type: 'heading', text: '生产者消费者模型' },
          { type: 'code', lang: 'java', text: 'BlockingQueue<Task> queue = new ArrayBlockingQueue<>(100);\n\n// 生产者\nqueue.put(task);\n\n// 消费者\nTask task = queue.take();' },
          { type: 'heading', text: '核心方法' },
          { type: 'list', items: [
            'put/take：阻塞式',
            'offer/poll：非阻塞式，可设超时',
            'add/remove：抛异常'
          ]}
        ]
      },
      {
        id: 'ch2-heap',
        title: '堆',
        content: [
          { type: 'text', text: '堆是完全二叉树，用数组存储。大顶堆：父 ≥ 子；小顶堆：父 ≤ 子。' },
          { type: 'text', text: '索引关系：父 = floor((子-1)/2)，左孩子 = 父×2+1，右孩子 = 父×2+2。' },
          { type: 'heading', text: '核心操作' },
          { type: 'list', items: [
            '上浮（sift-up）：插入元素放到末尾，与父比较交换',
            '下沉（sift-down）：取出堆顶后，末尾替换，与子比较交换',
            '建堆：从最后一个非叶子节点开始下沉，O(n)'
          ]},
          { type: 'heading', text: '大顶堆实现' },
          { type: 'code', lang: 'java', text: 'public class MaxHeap {\n  int[] array;\n  int size;\n  \n  public void offer(int value) {\n    array[size++] = value;\n    up(size - 1);\n  }\n  \n  public int poll() {\n    int top = array[0];\n    swap(0, --size);\n    down(0);\n    return top;\n  }\n  \n  private void up(int i) {\n    while (i > 0) {\n      int parent = (i - 1) / 2;\n      if (array[i] <= array[parent]) break;\n      swap(i, parent);\n      i = parent;\n    }\n  }\n}' },
          { type: 'heading', text: '建堆 Floyd 算法' },
          { type: 'code', lang: 'java', text: 'private void heapify() {\n  for (int i = size / 2 - 1; i >= 0; i--) {\n    down(i);\n  }\n}' },
          { type: 'text', text: '从最后一个非叶子节点开始自底向上下沉，整体复杂度 O(n)，而非 O(n log n)。' },
          { type: 'heading', text: '优先级队列' },
          { type: 'text', text: '基于堆实现，每次出队优先级最高/最低的元素。Java PriorityQueue 默认小顶堆。' },
          { type: 'heading', text: '复杂度' },
          { type: 'list', items: [
            '建堆 O(n)',
            '插入 O(log n)',
            '删除堆顶 O(log n)',
            '查看堆顶 O(1)'
          ]}
        ]
      },
      {
        id: 'ch2-tree',
        title: '二叉树',
        content: [
          { type: 'text', text: '二叉树是每个节点最多有两个孩子（左孩子和右孩子）的树状结构。' },
          { type: 'heading', text: '重要二叉树结构' },
          { type: 'list', items: [
            '满二叉树：每层都填满，第 i 层有 2ⁱ 个节点',
            '完全二叉树：除最后一层外每层填满，最后一层从左到右填充',
            '平衡二叉树：每个节点的左右子树高度差 ≤ 1',
            '二叉搜索树：左子树 < 根 < 右子树'
          ]},
          { type: 'heading', text: '存储方式' },
          { type: 'list', items: [
            '节点引用法：TreeNode { val, left, right }',
            '数组存储法（堆）：根在0，父=floor((子-1)/2)，左=父*2+1，右=父*2+2'
          ]},
          { type: 'heading', text: '遍历分类' },
          { type: 'text', text: '广度优先（层序）：用队列逐层访问。深度优先：前序（根左右）、中序（左根右）、后序（左右根）。' },
          { type: 'heading', text: '递归遍历' },
          { type: 'code', lang: 'java', text: 'void preOrder(TreeNode node) {\n  if (node == null) return;\n  System.out.print(node.val + "\\t");\n  preOrder(node.left);\n  preOrder(node.right);\n}\n\nvoid inOrder(TreeNode node) {\n  if (node == null) return;\n  inOrder(node.left);\n  System.out.print(node.val + "\\t");\n  inOrder(node.right);\n}\n\nvoid postOrder(TreeNode node) {\n  if (node == null) return;\n  postOrder(node.left);\n  postOrder(node.right);\n  System.out.print(node.val + "\\t");\n}' },
          { type: 'heading', text: '非递归前序遍历（栈）' },
          { type: 'code', lang: 'java', text: 'void preOrder(TreeNode root) {\n  LinkedList<TreeNode> stack = new LinkedList<>();\n  TreeNode curr = root;\n  while (curr != null || !stack.isEmpty()) {\n    if (curr != null) {\n      System.out.print(curr.val + "\\t");\n      stack.push(curr);\n      curr = curr.left;\n    } else {\n      TreeNode pop = stack.pop();\n      curr = pop.right;\n    }\n  }\n}' },
          { type: 'heading', text: '非递归中序遍历（栈）' },
          { type: 'code', lang: 'java', text: 'void inOrder(TreeNode root) {\n  LinkedList<TreeNode> stack = new LinkedList<>();\n  TreeNode curr = root;\n  while (curr != null || !stack.isEmpty()) {\n    if (curr != null) {\n      stack.push(curr);\n      curr = curr.left;\n    } else {\n      TreeNode pop = stack.pop();\n      System.out.print(pop.val + "\\t");\n      curr = pop.right;\n    }\n  }\n}' },
          { type: 'heading', text: '非递归后序遍历（栈）' },
          { type: 'code', lang: 'java', text: 'void postOrder(TreeNode root) {\n  LinkedList<TreeNode> stack = new LinkedList<>();\n  TreeNode curr = root;\n  TreeNode pop = null;\n  while (curr != null || !stack.isEmpty()) {\n    if (curr != null) {\n      stack.push(curr);\n      curr = curr.left;\n    } else {\n      TreeNode peek = stack.peek();\n      if (peek.right == null || peek.right == pop) {\n        pop = stack.pop();\n        System.out.print(pop.val + "\\t");\n      } else {\n        curr = peek.right;\n      }\n    }\n  }\n}' },
          { type: 'heading', text: '层序遍历（BFS）' },
          { type: 'code', lang: 'java', text: 'void levelOrder(TreeNode root) {\n  if (root == null) return;\n  Queue<TreeNode> queue = new LinkedList<>();\n  queue.offer(root);\n  while (!queue.isEmpty()) {\n    TreeNode node = queue.poll();\n    visit(node);\n    if (node.left != null) queue.offer(node.left);\n    if (node.right != null) queue.offer(node.right);\n  }\n}' },
          { type: 'heading', text: 'E05. 二叉树最大深度 - Leetcode 104' },
          { type: 'text', text: '后序遍历典型应用：先得到左右子树深度，二者最大者加一即为本节点深度。' },
          { type: 'code', lang: 'java', text: 'public int maxDepth(TreeNode node) {\n  if (node == null) return 0;\n  int d1 = maxDepth(node.left);\n  int d2 = maxDepth(node.right);\n  return Integer.max(d1, d2) + 1;\n}' },
          { type: 'text', text: '层序遍历解法：层数即最大深度。' },
          { type: 'code', lang: 'java', text: 'public int maxDepth(TreeNode root) {\n  if (root == null) return 0;\n  Queue<TreeNode> queue = new LinkedList<>();\n  queue.offer(root);\n  int level = 0;\n  while (!queue.isEmpty()) {\n    level++;\n    int size = queue.size();\n    for (int i = 0; i < size; i++) {\n      TreeNode node = queue.poll();\n      if (node.left != null) queue.offer(node.left);\n      if (node.right != null) queue.offer(node.right);\n    }\n  }\n  return level;\n}' },
          { type: 'heading', text: 'E06. 二叉树最小深度 - Leetcode 111' },
          { type: 'text', text: '注意：当某子树为空时，不能返回 0 参与最小值比较，应返回另一子树深度加一。' },
          { type: 'code', lang: 'java', text: 'public int minDepth(TreeNode node) {\n  if (node == null) return 0;\n  int d1 = minDepth(node.left);\n  int d2 = minDepth(node.right);\n  if (d1 == 0 || d2 == 0) {\n    return d1 + d2 + 1;\n  }\n  return Integer.min(d1, d2) + 1;\n}' },
          { type: 'text', text: '层序遍历优化：遇到的第一个叶子节点所在层即为最小深度。' },
          { type: 'code', lang: 'java', text: 'public int minDepth(TreeNode root) {\n  if (root == null) return 0;\n  Queue<TreeNode> queue = new LinkedList<>();\n  queue.offer(root);\n  int level = 0;\n  while (!queue.isEmpty()) {\n    level++;\n    int size = queue.size();\n    for (int i = 0; i < size; i++) {\n      TreeNode node = queue.poll();\n      if (node.left == null && node.right == null) return level;\n      if (node.left != null) queue.offer(node.left);\n      if (node.right != null) queue.offer(node.right);\n    }\n  }\n  return level;\n}' },
          { type: 'heading', text: 'E09. 前序+中序构造二叉树 - Leetcode 105' },
          { type: 'text', text: '前序遍历第一个元素是根，在中序中定位根，左边为左子树，右边为右子树，递归构造。' },
          { type: 'code', lang: 'java', text: 'public TreeNode buildTree(int[] preOrder, int[] inOrder) {\n  if (preOrder.length == 0) return null;\n  int rootValue = preOrder[0];\n  TreeNode root = new TreeNode(rootValue);\n  for (int i = 0; i < inOrder.length; i++) {\n    if (inOrder[i] == rootValue) {\n      int[] inLeft = Arrays.copyOfRange(inOrder, 0, i);\n      int[] inRight = Arrays.copyOfRange(inOrder, i + 1, inOrder.length);\n      int[] preLeft = Arrays.copyOfRange(preOrder, 1, i + 1);\n      int[] preRight = Arrays.copyOfRange(preOrder, i + 1, inOrder.length);\n      root.left = buildTree(preLeft, inLeft);\n      root.right = buildTree(preRight, inRight);\n      break;\n    }\n  }\n  return root;\n}' },
          { type: 'heading', text: 'E07. 翻转二叉树 - Leetcode 226' },
          { type: 'code', lang: 'java', text: 'public TreeNode invertTree(TreeNode root) {\n  if (root == null) return null;\n  TreeNode t = root.left;\n  root.left = root.right;\n  root.right = t;\n  invertTree(root.left);\n  invertTree(root.right);\n  return root;\n}' },
          { type: 'heading', text: '常见问题' },
          { type: 'list', items: [
            '求树的高度/最大深度（104）',
            '最小深度（111）',
            '翻转二叉树（226）',
            '对称二叉树（101）',
            '最近公共祖先（236）',
            '前序+中序构造二叉树（105）',
            '验证二叉搜索树（98）'
          ]}
        ]
      }
    ]
  },
  {
    id: 'ch3',
    title: '基础算法',
    icon: '03',
    sections: [
      {
        id: 'ch3-search-overview',
        title: '查找概述',
        content: [
          { type: 'text', text: '查找是在数据集合中寻找满足某种条件的数据元素的过程。' },
          { type: 'heading', text: '查找分类' },
          { type: 'list', items: [
            '顺序查找：线性遍历，O(n)',
            '二分查找：有序数组，O(log n)',
            '插值查找：均匀分布的有序数组',
            '斐波那契查找：类似二分但用斐波那契分割',
            '哈希查找：O(1) 平均',
            '树形查找：BST、AVL、红黑树、B 树'
          ]},
          { type: 'heading', text: '二分查找前提' },
          { type: 'list', items: [
            '数组必须有序',
            '支持随机访问（数组而非链表）',
            '数量较大时优势明显'
          ]}
        ]
      },
      {
        id: 'ch3-bst',
        title: '二叉搜索树',
        content: [
          { type: 'text', text: 'BST：左子树 < 根 < 右子树。中序遍历为升序。查找/插入/删除平均 O(log n)。' },
          { type: 'heading', text: '核心操作' },
          { type: 'code', lang: 'java', text: 'public BSTNode get(int key) {\n  BSTNode node = root;\n  while (node != null) {\n    if (key < node.key) node = node.left;\n    else if (node.key < key) node = node.right;\n    else return node;\n  }\n  return null;\n}' },
          { type: 'heading', text: '插入' },
          { type: 'code', lang: 'java', text: 'public void put(int key, int value) {\n  BSTNode p = root;\n  BSTNode parent = null;\n  while (p != null) {\n    parent = p;\n    if (key < p.key) p = p.left;\n    else if (p.key < key) p = p.right;\n    else { p.value = value; return; }\n  }\n  if (parent == null) root = new BSTNode(key, value);\n  else if (key < parent.key) parent.left = new BSTNode(key, value);\n  else parent.right = new BSTNode(key, value);\n}' },
          { type: 'heading', text: '删除节点' },
          { type: 'text', text: '删除节点三种情况：①无子节点直接删 ②一个子节点用子节点替换 ③两个子节点用后继（右子树最小值）替换。' },
          { type: 'code', lang: 'java', text: 'public void remove(int key) {\n  BSTNode p = root, parent = null;\n  while (p != null && p.key != key) {\n    parent = p;\n    if (key < p.key) p = p.left;\n    else p = p.right;\n  }\n  if (p == null) return;\n  if (p.left != null && p.right != null) {\n    BSTNode s = p.right, sParent = p;\n    while (s.left != null) { sParent = s; s = s.left; }\n    p.key = s.key; p.value = s.value;\n    p = s; parent = sParent;\n  }\n  // 删除 p（此时 p 最多一个孩子）\n  BSTNode child = p.left != null ? p.left : p.right;\n  if (parent == null) root = child;\n  else if (parent.left == p) parent.left = child;\n  else parent.right = child;\n}' },
          { type: 'text', text: '最坏情况退化为链表 O(n)，需要自平衡树（AVL、红黑树）解决。' },
          { type: 'heading', text: '相关 LeetCode 题' },
          { type: 'list', items: [
            'LeetCode 98 验证二叉搜索树',
            'LeetCode 1008 前序构造 BST',
            'LeetCode 700 二叉搜索树中的搜索',
            'LeetCode 701 二叉搜索树中的插入操作',
            'LeetCode 450 删除二叉搜索树中的节点'
          ]}
        ]
      },
      {
        id: 'ch3-avl',
        title: 'AVL 树',
        content: [
          { type: 'text', text: 'AVL树：自平衡BST，任意节点左右子树高度差 ≤ 1。平衡因子 = 左高 - 右高 ∈ {-1, 0, 1}。' },
          { type: 'heading', text: '四种失衡情况' },
          { type: 'list', items: [
            'LL（左左）：右旋',
            'RR（右右）：左旋',
            'LR（左右）：先左旋左孩子，再右旋根',
            'RL（右左）：先右旋右孩子，再左旋根'
          ]},
          { type: 'heading', text: '左旋与右旋' },
          { type: 'code', lang: 'java', text: 'private AVLNode leftRotate(AVLNode r) {\n  AVLNode a = r.right;\n  r.right = a.left;\n  a.left = r;\n  updateHeight(r);\n  updateHeight(a);\n  return a;\n}\n\nprivate AVLNode rightRotate(AVLNode r) {\n  AVLNode a = r.left;\n  r.left = a.right;\n  a.right = r;\n  updateHeight(r);\n  updateHeight(a);\n  return a;\n}' },
          { type: 'heading', text: '平衡因子检查' },
          { type: 'code', lang: 'java', text: 'private AVLNode balance(AVLNode node) {\n  if (node == null) return null;\n  int bf = bf(node);\n  if (bf > 1 && bf(node.left) >= 0) {\n    return rightRotate(node);\n  } else if (bf > 1 && bf(node.left) < 0) {\n    node.left = leftRotate(node.left);\n    return rightRotate(node);\n  } else if (bf < -1 && bf(node.right) > 0) {\n    node.right = rightRotate(node.right);\n    return leftRotate(node);\n  } else if (bf < -1 && bf(node.right) <= 0) {\n    return leftRotate(node);\n  }\n  return node;\n}' },
          { type: 'text', text: '严格平衡，查找效率高，但插入/删除旋转操作较多。' },
          { type: 'heading', text: 'AVL vs 红黑树' },
          { type: 'list', items: [
            'AVL 严格平衡（高度差 ≤ 1）',
            '红黑树弱平衡（最长路径 ≤ 2×最短）',
            'AVL 查找更快',
            '红黑树插入删除更快（旋转少）'
          ]}
        ]
      },
      {
        id: 'ch3-redblack',
        title: '红黑树',
        content: [
          { type: 'text', text: '红黑树：弱平衡BST，通过红黑颜色约束保持近似平衡。最长路径 ≤ 2×最短路径。' },
          { type: 'heading', text: '五条性质' },
          { type: 'list', items: [
            '每个节点是红色或黑色',
            '根节点是黑色',
            '叶子节点（NIL）是黑色',
            '红色节点的子节点必须是黑色（红不连续）',
            '任一节点到叶子的所有路径包含相同数目的黑色节点'
          ]},
          { type: 'heading', text: '插入修复' },
          { type: 'text', text: '新插入节点为红色。分情况讨论：' },
          { type: 'list', items: [
            'case 1：叔叔红 → 父、叔变黑，祖父变红，向上迭代',
            'case 2：叔叔黑且新节点是右孩子 → 左旋父，转为 case 3',
            'case 3：叔叔黑且新节点是左孩子 → 父变黑、祖父变红、右旋祖父'
          ]},
          { type: 'heading', text: '删除修复' },
          { type: 'text', text: '删除黑色节点后破坏黑高平衡，需要 case 0-5 六种情况修复。核心是"借"或"染色"。' },
          { type: 'heading', text: '应用' },
          { type: 'list', items: [
            'Java TreeMap / TreeSet',
            'Java HashMap 链表长度 ≥ 8 转红黑树',
            'Linux 内核进程调度 CFS',
            'C++ std::map / std::set'
          ]},
          { type: 'text', text: '比 AVL 旋转少，插入/删除更快，适合频繁插入/删除场景。' }
        ]
      },
      {
        id: 'ch3-btree',
        title: 'B 树与 2-3 树',
        content: [
          { type: 'text', text: 'B树：多路平衡搜索树。t 为最小度数，每节点最多 2t-1 个key，非根至少 t-1 个key。所有叶子在同一层。' },
          { type: 'text', text: '2-3树是 B树 的特例（t=2）：2节点（1key, 2孩子）和3节点（2key, 3孩子）。' },
          { type: 'heading', text: '2-3 树插入' },
          { type: 'text', text: '插入时如果是 3 节点，先分裂，中间 key 上浮，然后重新选择插入位置。' },
          { type: 'heading', text: 'B 树节点定义' },
          { type: 'code', lang: 'java', text: 'class Node {\n  boolean leaf;\n  int[] keys;\n  Node[] children;\n  int keyCount;\n  \n  public Node(int t) {\n    this.leaf = true;\n    this.keys = new int[2 * t - 1];\n    this.children = new Node[2 * t];\n  }\n}' },
          { type: 'heading', text: '多路查找' },
          { type: 'code', lang: 'java', text: 'public boolean contains(int key) {\n  Node node = root;\n  while (node != null) {\n    int i = 0;\n    while (i < node.keyCount && key > node.keys[i]) i++;\n    if (i < node.keyCount && key == node.keys[i]) return true;\n    if (node.leaf) return false;\n    node = node.children[i];\n  }\n  return false;\n}' },
          { type: 'heading', text: 'B+ 树' },
          { type: 'list', items: [
            'B+ 树是 B 树变种',
            '非叶子节点只存索引，不存数据',
            '所有数据都在叶子节点',
            '叶子节点通过链表连接，便于范围查询',
            'MySQL InnoDB 索引使用 B+ 树'
          ]},
          { type: 'text', text: '红黑树是2-3树的等价表示。B树磁盘IO友好，常用于数据库索引。' }
        ]
      },
      {
        id: 'ch3-hashtable',
        title: '哈希表',
        content: [
          { type: 'text', text: '哈希表通过哈希函数将 key 映射到数组索引，实现 O(1) 平均查找。' },
          { type: 'heading', text: '哈希函数' },
          { type: 'text', text: '理想哈希函数应均匀分布。常用：取模法 hash(key) = key % capacity。生成 hashCode 常用多项式法（×31）。' },
          { type: 'heading', text: '生成 hashCode' },
          { type: 'code', lang: 'java', text: 'public static int hashCode(Object key) {\n  if (key == null) return 0;\n  String s = key.toString();\n  int h = 0;\n  for (int i = 0; i < s.length(); i++) {\n    h = 31 * h + s.charAt(i);\n  }\n  return h;\n}' },
          { type: 'text', text: 'Java String 的 hashCode：s[0]*31^(n-1) + s[1]*31^(n-2) + ... + s[n-1]。选择 31 是奇素数且可优化为 (i << 5) - i。' },
          { type: 'heading', text: 'MurmurHash' },
          { type: 'text', text: '非加密哈希函数，比多项式法分布更均匀，用于 Redis、Cassandra 等。' },
          { type: 'heading', text: '冲突解决' },
          { type: 'list', items: [
            '拉链法：每个桶挂链表（Java HashMap）',
            '开放寻址法：线性探测、平方探测、双重哈希',
            '再哈希法：换一个哈希函数',
            '建立公共溢出区'
          ]},
          { type: 'text', text: '负载因子 = 元素数 / 桶数。超过阈值（如0.75）需扩容重哈希。' },
          { type: 'heading', text: 'Java HashMap 实现' },
          { type: 'list', items: [
            '默认初始容量 16，负载因子 0.75',
            '链表长度 ≥ 8 且容量 ≥ 64 转红黑树',
            '红黑树节点数 ≤ 6 退化为链表',
            '扩容为原来 2 倍'
          ]},
          { type: 'heading', text: '习题' },
          { type: 'list', items: [
            'E01. 字母异位词分组 - Leetcode 49',
            'E02. 存在重复元素 - Leetcode 217',
            'E03. 字符串中的第一个唯一字符 - Leetcode 387',
            'E04. 两数之和 - Leetcode 1',
            'E05. 两个数组的交集 - Leetcode 349'
          ]}
        ]
      },
      {
        id: 'ch3-sort',
        title: '排序算法',
        content: [
          { type: 'heading', text: '比较排序总览' },
          { type: 'table', headers: ['算法', '最好', '最坏', '平均', '空间', '稳定', '思想'], rows: [
            ['冒泡', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', '是', '比较'],
            ['选择', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', '否', '比较'],
            ['插入', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', '是', '比较'],
            ['希尔', 'O(n log n)', 'O(n²)', 'O(n log n)', 'O(1)', '否', '插入'],
            ['归并', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', '是', '分治'],
            ['快速', 'O(n log n)', 'O(n²)', 'O(n log n)', 'O(log n)', '否', '分治'],
            ['堆', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', '否', '选择']
          ]},
          { type: 'heading', text: '非比较排序' },
          { type: 'list', items: [
            '计数排序：O(n+k)，稳定',
            '桶排序：O(n+k)，稳定',
            '基数排序：O(d(n+k))，稳定'
          ]},
          { type: 'heading', text: '冒泡排序' },
          { type: 'text', text: '每轮比较相邻元素，逆序则交换。优化：记录最后一次交换位置作为下一轮右边界。' },
          { type: 'code', lang: 'java', text: 'public static void bubble(int[] a) {\n  int j = a.length - 1;\n  while (true) {\n    int x = 0;\n    for (int i = 0; i < j; i++) {\n      if (a[i] > a[i + 1]) {\n        int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;\n        x = i;\n      }\n    }\n    j = x;\n    if (j == 0) break;\n  }\n}' },
          { type: 'heading', text: '选择排序' },
          { type: 'code', lang: 'java', text: 'public static void sort(int[] a) {\n  for (int right = a.length - 1; right > 0; right--) {\n    int max = right;\n    for (int i = 0; i < right; i++) {\n      if (a[i] > a[max]) max = i;\n    }\n    if (max != right) swap(a, max, right);\n  }\n}' },
          { type: 'heading', text: '堆排序' },
          { type: 'text', text: '先建立大顶堆，反复将堆顶元素（最大值）交换到末尾，调整堆顶元素。' },
          { type: 'code', lang: 'java', text: 'public static void sort(int[] a) {\n  heapify(a, a.length);\n  for (int right = a.length - 1; right > 0; right--) {\n    swap(a, 0, right);\n    down(a, 0, right);\n  }\n}' },
          { type: 'heading', text: '插入排序' },
          { type: 'text', text: '将数组分为已排序和未排序两部分，每次从未排序区域取出一个元素插入到已排序区域。' },
          { type: 'heading', text: '希尔排序' },
          { type: 'text', text: '分组插入排序，逐步缩小增量（gap），最终 gap=1 完成排序。' },
          { type: 'heading', text: '归并排序' },
          { type: 'text', text: '分治：对半分 → 分别排序 → 合并。稳定 O(n log n)，但需 O(n) 额外空间。' },
          { type: 'code', lang: 'java', text: 'private static void split(int[] a1, int left, int right, int[] a2) {\n  if (left == right) return;\n  int m = (left + right) >>> 1;\n  split(a1, left, m, a2);\n  split(a1, m + 1, right, a2);\n  merge(a1, left, m, m + 1, right, a2);\n  System.arraycopy(a2, left, a1, left, right - left + 1);\n}' },
          { type: 'heading', text: '快速排序' },
          { type: 'text', text: '选取基准 pivot，分区后递归。基准选择影响性能，最坏 O(n²)（已有序选首元素），平均 O(n log n)。' },
          { type: 'code', lang: 'java', text: 'private static int partition(int[] a, int left, int right) {\n  int idx = ThreadLocalRandom.current().nextInt(right - left + 1) + left;\n  swap(a, left, idx);\n  int pv = a[left], i = left + 1, j = right;\n  while (i <= j) {\n    while (i <= j && a[i] < pv) i++;\n    while (i <= j && a[j] > pv) j--;\n    if (i <= j) { swap(a, i, j); i++; j--; }\n  }\n  swap(a, j, left);\n  return j;\n}' },
          { type: 'heading', text: '计数排序' },
          { type: 'text', text: '适合范围小的整数排序。统计每个值出现次数，按顺序输出。稳定版本需前缀和 + 逆序回填。' },
          { type: 'code', lang: 'java', text: 'public static void sort2(int[] a) {\n  int min = a[0], max = a[0];\n  for (int i : a) {\n    if (i > max) max = i;\n    else if (i < min) min = i;\n  }\n  int[] counting = new int[max - min + 1];\n  for (int i : a) counting[i - min]++;\n  for (int i = 1; i < counting.length; i++)\n    counting[i] += counting[i - 1];\n  int[] b = new int[a.length];\n  for (int i = a.length - 1; i >= 0; i--) {\n    int j = a[i] - min;\n    counting[j]--;\n    b[counting[j]] = a[i];\n  }\n  System.arraycopy(b, 0, a, 0, a.length);\n}' },
          { type: 'heading', text: '桶排序' },
          { type: 'text', text: '将元素分配到多个桶，每个桶内排序（常用插入排序），再依次合并。适合均匀分布的数据。' },
          { type: 'code', lang: 'java', text: 'public static void sort(int[] a, int range) {\n  int max = a[0], min = a[0];\n  for (int i = 1; i < a.length; i++) {\n    if (a[i] > max) max = a[i];\n    if (a[i] < min) min = a[i];\n  }\n  DynamicArray[] buckets = new DynamicArray[(max - min) / range + 1];\n  for (int i = 0; i < buckets.length; i++) buckets[i] = new DynamicArray();\n  for (int v : a) buckets[(v - min) / range].addLast(v);\n  int k = 0;\n  for (DynamicArray bucket : buckets) {\n    int[] array = bucket.array();\n    InsertionSort.sort(array);\n    for (int v : array) a[k++] = v;\n  }\n}' },
          { type: 'heading', text: '基数排序' },
          { type: 'text', text: '按位数排序，从低位到高位（LSD）或高位到低位（MSD）。每位用稳定计数排序，稳定性是关键。' },
          { type: 'code', lang: 'java', text: 'public void radixSort(int[] a) {\n  int max = Arrays.stream(a).max().getAsInt();\n  for (int exp = 1; max / exp > 0; exp *= 10) {\n    countingByDigit(a, exp);\n  }\n}\nvoid countingByDigit(int[] a, int exp) {\n  int[] output = new int[a.length];\n  int[] count = new int[10];\n  for (int v : a) count[(v / exp) % 10]++;\n  for (int i = 1; i < 10; i++) count[i] += count[i - 1];\n  for (int i = a.length - 1; i >= 0; i--) {\n    output[--count[(a[i] / exp) % 10]] = a[i];\n  }\n  System.arraycopy(output, 0, a, 0, a.length);\n}' },
          { type: 'heading', text: 'Java 排序实现' },
          { type: 'text', text: 'Arrays.sort：基本类型用双基准点快排（小数组用插入排序），对象用 TimSort（归并+二分插入）。' },
          { type: 'heading', text: '习题' },
          { type: 'list', items: [
            'E01. 根据另一个数组次序排序 - Leetcode 1122',
            'E02. 按出现频率排序 - Leetcode 1636',
            'E03. 最大间距 - Leetcode 164',
            '排序数组 - Leetcode 912',
            '排序链表 - Leetcode 148'
          ]}
        ]
      }
    ]
  },
  {
    id: 'ch4',
    title: '高级数据结构与算法设计',
    icon: '04',
    sections: [
      {
        id: 'ch4-graph',
        title: '图',
        content: [
          { type: 'text', text: '图是由顶点（vertex）和边（edge）组成的数据结构。有向图边单向，无向图边双向。' },
          { type: 'heading', text: '基本概念' },
          { type: 'list', items: [
            '度：与顶点相邻的边的数量；有向图分为入度和出度',
            '权：边可带权重，表示距离、费用等',
            '路径：从一个顶点到另一个顶点的连续边序列',
            '环：从顶点出发能回到自身的路径',
            '连通图：所有顶点都连通',
            '连通分量：极大连通子图'
          ]},
          { type: 'heading', text: '图的表示' },
          { type: 'text', text: '邻接矩阵：V×V 二维数组，适合稠密图，空间 O(V²)。邻接表：每个顶点挂邻接链表，适合稀疏图，空间 O(V+E)。' },
          { type: 'heading', text: 'Java 表示' },
          { type: 'code', lang: 'java', text: 'public class Vertex {\n  String name;\n  List<Edge> edges;\n  int inDegree;\n  int status;\n  boolean visited;\n  int dist = Integer.MAX_VALUE;\n  Vertex prev = null;\n}\n\nclass Edge {\n  Vertex linked;\n  int weight;\n}' },
          { type: 'heading', text: 'DFS 深度优先' },
          { type: 'code', lang: 'java', text: 'private static void dfs(Vertex v) {\n  v.visited = true;\n  System.out.println(v.name);\n  for (Edge edge : v.edges) {\n    if (!edge.linked.visited) {\n      dfs(edge.linked);\n    }\n  }\n}' },
          { type: 'heading', text: 'BFS 广度优先' },
          { type: 'code', lang: 'java', text: 'private static void bfs(Vertex v) {\n  LinkedList<Vertex> queue = new LinkedList<>();\n  v.visited = true;\n  queue.offer(v);\n  while (!queue.isEmpty()) {\n    Vertex poll = queue.poll();\n    System.out.println(poll.name);\n    for (Edge edge : poll.edges) {\n      if (!edge.linked.visited) {\n        edge.linked.visited = true;\n        queue.offer(edge.linked);\n      }\n    }\n  }\n}' },
          { type: 'heading', text: '拓扑排序（Kahn 算法）' },
          { type: 'text', text: '统计每个顶点入度，入度为 0 的入队，出队时将其后继入度减 1，减到 0 则入队。若结果顶点数 ≠ 图中顶点数，说明存在环。' },
          { type: 'code', lang: 'java', text: 'public List<String> topologicalSort(List<Vertex> graph) {\n  // 1. 统计每个顶点的入度\n  for (Vertex v : graph) {\n    for (Edge edge : v.edges) edge.linked.inDegree++;\n  }\n  // 2. 入度为 0 的顶点入队\n  LinkedList<Vertex> queue = new LinkedList<>();\n  for (Vertex v : graph) {\n    if (v.inDegree == 0) queue.offer(v);\n  }\n  // 3. 不断出队，减少后继入度\n  List<String> result = new ArrayList<>();\n  while (!queue.isEmpty()) {\n    Vertex poll = queue.poll();\n    result.add(poll.name);\n    for (Edge edge : poll.edges) {\n      if (--edge.linked.inDegree == 0) queue.offer(edge.linked);\n    }\n  }\n  if (result.size() != graph.size()) {\n    throw new RuntimeException("出现环");\n  }\n  return result;\n}' },
          { type: 'heading', text: '拓扑排序（DFS）' },
          { type: 'code', lang: 'java', text: 'private void dfs(Vertex v, LinkedList<String> result) {\n  if (v.status == 2) return;       // 已访问\n  if (v.status == 1) throw new RuntimeException("发现环");\n  v.status = 1;                    // 访问中\n  for (Edge edge : v.edges) dfs(edge.linked, result);\n  v.status = 2;                    // 已完成\n  result.push(v.name);             // 逆序压栈\n}' },
          { type: 'heading', text: '最短路径' },
          { type: 'list', items: [
            'Dijkstra：单源最短路径，贪心，不能处理负权边，O(E + V log V)',
            'Bellman-Ford：单源最短路径，可处理负权边，能检测负环，O(VE)',
            'Floyd-Warshall：多源最短路径，动态规划，O(V³)'
          ]},
          { type: 'heading', text: 'Dijkstra 代码' },
          { type: 'code', lang: 'java', text: 'private static void dijkstra(List<Vertex> graph, Vertex source) {\n  PriorityQueue<Vertex> queue = new PriorityQueue<>(Comparator.comparingInt(v -> v.dist));\n  source.dist = 0;\n  queue.offer(source);\n  while (!queue.isEmpty()) {\n    Vertex curr = queue.poll();\n    if (!curr.visited) {\n      updateNeighbours(curr, queue);\n      curr.visited = true;\n    }\n  }\n}' },
          { type: 'heading', text: 'Floyd-Warshall' },
          { type: 'code', lang: 'java', text: 'for (int k = 0; k < size; k++) {\n  for (int i = 0; i < size; i++) {\n    for (int j = 0; j < size; j++) {\n      if (dist[i][k] + dist[k][j] < dist[i][j]) {\n        dist[i][j] = dist[i][k] + dist[k][j];\n      }\n    }\n  }\n}' },
          { type: 'heading', text: '最小生成树' },
          { type: 'list', items: [
            'Prim：从某点出发，逐步加入最近点，适合稠密图，O(E log V)',
            'Kruskal：按边权排序，依次加入不构成环的边，适合稀疏图，O(E log E)'
          ]},
          { type: 'heading', text: '并查集（不相交集合）' },
          { type: 'text', text: '用数组 s 记录每个元素的根，s[x]=x 表示 x 是根。find 找根，union 合并集合。路径压缩 + 按大小合并使每次操作接近 O(α(n))。' },
          { type: 'code', lang: 'java', text: 'public class DisjointSet {\n  int[] s;\n  int[] size;\n  \n  public DisjointSet(int size) {\n    s = new int[size];\n    this.size = new int[size];\n    for (int i = 0; i < size; i++) {\n      s[i] = i;\n      this.size[i] = 1;\n    }\n  }\n  \n  // find 找根 - 路径压缩\n  public int find(int x) {\n    if (x == s[x]) return x;\n    return s[x] = find(s[x]);\n  }\n  \n  // union 合并 - 按大小\n  public void union(int x, int y) {\n    if (size[x] < size[y]) { int t = x; x = y; y = t; }\n    s[y] = x;\n    size[x] += size[y];\n  }\n}' },
          { type: 'heading', text: '相关题目' },
          { type: 'list', items: [
            '547 省份数量（DFS/BFS/并查集）',
            '797 所有可能路径（DFS/BFS）',
            '1584 连接所有点的最小费用（最小生成树）',
            '743 网络延迟时间（单源最短路径）',
            '207 课程表（拓扑排序）'
          ]}
        ]
      },
      {
        id: 'ch4-greedy',
        title: '贪心算法',
        content: [
          { type: 'text', text: '贪心算法核心思想：将寻找最优解的问题分为若干步骤，每一步骤都采用贪心原则选取当前最优解。' },
          { type: 'quote', text: '局部最优的堆叠不一定让最终解最优' },
          { type: 'heading', text: '核心思想' },
          { type: 'list', items: [
            '将寻找最优解的问题分为若干个步骤',
            '每一步骤都采用贪心原则，选取当前最优解',
            '因为没有考虑所有可能，局部最优的堆叠不一定让最终解最优'
          ]},
          { type: 'heading', text: '应用场景' },
          { type: 'list', items: [
            'Dijkstra 最短路径',
            'Prim / Kruskal 最小生成树',
            'Huffman 编码',
            '选择排序、堆排序',
            '零钱找零问题',
            '任务编排',
            '求复杂问题的近似解'
          ]},
          { type: 'heading', text: 'Huffman 编码' },
          { type: 'text', text: '贪心构建最优二叉树用于数据压缩。每次选频率最低的两个节点合并，用小顶堆维护频率。频率高的字符编码短，满足前缀码性质，WPL 最小。' },
          { type: 'code', lang: 'java', text: 'PriorityQueue<Node> queue = new PriorityQueue<>(Comparator.comparingInt(Node::freq));\nqueue.addAll(map.values());\nwhile (queue.size() >= 2) {\n  Node x = queue.poll();\n  Node y = queue.poll();\n  queue.offer(new Node(x.freq + y.freq, x, y));\n}' },
          { type: 'heading', text: '活动选择问题' },
          { type: 'text', text: '在时间上互不冲突的活动组合，最大化活动次数。策略：按结束时间排序，贪心选择结束最早的活动。' },
          { type: 'heading', text: '分数背包 vs 0-1 背包' },
          { type: 'list', items: [
            '分数背包：物品可分割，贪心最优',
            '0-1 背包：物品不可分割，贪心不一定最优，需动态规划'
          ]},
          { type: 'heading', text: '贪心算法的局限' },
          { type: 'list', items: [
            'Dijkstra（无负边）✔️',
            'Dijkstra（有负边）❌ → Bellman-Ford',
            'Prim、Kruskal ✔️',
            '零钱兑换 ❌ → 动态规划',
            'Huffman 树、活动选择、分数背包 ✔️',
            '0-1 背包 ❌ → 动态规划'
          ]},
          { type: 'heading', text: '相关题目' },
          { type: 'list', items: [
            'Leetcode 518 零钱兑换 II',
            'Leetcode 322 零钱兑换',
            'Leetcode 435 无重叠区间',
            'Leetcode 1167 连接棒材的最低费用'
          ]}
        ]
      },
      {
        id: 'ch4-dp',
        title: '动态规划',
        content: [
          { type: 'text', text: '动态规划（DP）：将问题拆分为重叠子问题，记录子问题解避免重复计算。' },
          { type: 'heading', text: '关键要素' },
          { type: 'list', items: [
            '状态转移方程：描述子问题之间的关系',
            '初始条件：最小子问题的解',
            '记忆化：用数组/Map缓存已计算结果',
            '降维优化：滚动数组或变量替代'
          ]},
          { type: 'heading', text: 'Fibonacci' },
          { type: 'code', lang: 'java', text: 'public static int fibonacci(int n) {\n  int[] dp = new int[n + 1];\n  dp[0] = 0; dp[1] = 1;\n  for (int i = 2; i <= n; i++) dp[i] = dp[i - 2] + dp[i - 1];\n  return dp[n];\n}' },
          { type: 'text', text: '降维：用两个变量 a, b 替代数组，空间 O(1)。' },
          { type: 'heading', text: 'Bellman-Ford 最短路径' },
          { type: 'code', lang: 'java', text: 'for (int i = 0; i < size - 1; i++) {\n  for (Vertex s : graph) {\n    for (Edge edge : s.edges) {\n      Vertex e = edge.linked;\n      if (s.dist + edge.weight < e.dist) {\n        e.dist = s.dist + edge.weight;\n      }\n    }\n  }\n}' },
          { type: 'heading', text: '不同路径 Leetcode 62' },
          { type: 'code', lang: 'java', text: 'public int uniquePaths(int m, int n) {\n  int[][] dp = new int[m][n];\n  for (int i = 0; i < m; i++) dp[i][0] = 1;\n  for (int j = 0; j < n; j++) dp[0][j] = 1;\n  for (int i = 1; i < m; i++)\n    for (int j = 1; j < n; j++)\n      dp[i][j] = dp[i-1][j] + dp[i][j-1];\n  return dp[m-1][n-1];\n}' },
          { type: 'heading', text: '0-1 背包问题' },
          { type: 'code', lang: 'java', text: 'static int select(Item[] items, int total) {\n  int[] dp = new int[total + 1];\n  for (Item item : items) {\n    for (int j = total; j > 0; j--) {\n      if (j >= item.weight) {\n        dp[j] = Math.max(dp[j], item.value + dp[j - item.weight]);\n      }\n    }\n  }\n  return dp[total];\n}' },
          { type: 'text', text: '内层循环倒序，避免 dp[j - item.weight] 被提前覆盖。完全背包内层循环正序。' },
          { type: 'heading', text: '完全背包问题' },
          { type: 'text', text: '物品可重复使用，内层循环正序。与0-1背包唯一区别：dp[i][j] = max(dp[i-1][j], dp[i][j-w[i]] + v[i])，注意是 dp[i] 而非 dp[i-1]。' },
          { type: 'code', lang: 'java', text: 'static int select(Item[] items, int total) {\n  int[] dp = new int[total + 1];\n  for (Item item : items) {\n    for (int j = 0; j <= total; j++) {\n      if (j >= item.weight) {\n        dp[j] = Math.max(dp[j], dp[j - item.weight] + item.value);\n      }\n    }\n  }\n  return dp[total];\n}' },
          { type: 'heading', text: '零钱兑换 Leetcode 322' },
          { type: 'text', text: '完全背包求最少硬币数：dp[j] = min(dp[j], dp[j-coin] + 1)。初始化 dp[0]=0，其余为 amount+1。' },
          { type: 'code', lang: 'java', text: 'public int coinChange(int[] coins, int amount) {\n  int[] dp = new int[amount + 1];\n  Arrays.fill(dp, amount + 1);\n  dp[0] = 0;\n  for (int coin : coins) {\n    for (int j = coin; j <= amount; j++) {\n      dp[j] = Math.min(dp[j], 1 + dp[j - coin]);\n    }\n  }\n  return dp[amount] > amount ? -1 : dp[amount];\n}' },
          { type: 'heading', text: '零钱兑换 II Leetcode 518' },
          { type: 'text', text: '完全背包求组合数：dp[j] += dp[j-coin]。外层遍历硬币得组合数，外层遍历金额得排列数。' },
          { type: 'code', lang: 'java', text: 'public int change(int amount, int[] coins) {\n  int[] dp = new int[amount + 1];\n  dp[0] = 1;\n  for (int coin : coins) {\n    for (int j = coin; j <= amount; j++) {\n      dp[j] += dp[j - coin];\n    }\n  }\n  return dp[amount];\n}' },
          { type: 'heading', text: '钢条切割' },
          { type: 'text', text: '本质是完全背包问题，把钢条总长度看作背包容量。' },
          { type: 'heading', text: '最长公共子串' },
          { type: 'code', lang: 'java', text: 'for (int i = 0; i < b.length(); i++) {\n  for (int j = 0; j < a.length(); j++) {\n    if (a.charAt(j) == b.charAt(i)) {\n      if (i == 0 || j == 0) dp[i][j] = 1;\n      else dp[i][j] = dp[i-1][j-1] + 1;\n      max = Math.max(dp[i][j], max);\n    }\n  }\n}' },
          { type: 'heading', text: '最长公共子序列 Leetcode 1143' },
          { type: 'code', lang: 'java', text: 'if (a == b) dp[i][j] = dp[i-1][j-1] + 1;\nelse dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);' },
          { type: 'heading', text: '最长上升子序列 Leetcode 300' },
          { type: 'code', lang: 'java', text: 'public int lengthOfLIS(int[] nums) {\n  int[] dp = new int[nums.length];\n  Arrays.fill(dp, 1);\n  for (int i = 1; i < nums.length; i++) {\n    for (int j = 0; j < i; j++) {\n      if (nums[i] > nums[j]) dp[i] = Math.max(dp[i], dp[j] + 1);\n    }\n  }\n  return Arrays.stream(dp).max().getAsInt();\n}' },
          { type: 'heading', text: 'Catalan 数' },
          { type: 'text', text: '卡特兰数：dp[i] = Σ dp[j] * dp[i-1-j]。应用：不同二叉搜索树（96）、括号生成（22）、买票找零。' },
          { type: 'heading', text: '打家劫舍 Leetcode 198' },
          { type: 'code', lang: 'java', text: 'public int rob(int[] nums) {\n  int[] dp = new int[nums.length];\n  dp[0] = nums[0];\n  dp[1] = Math.max(nums[0], nums[1]);\n  for (int i = 2; i < nums.length; i++)\n    dp[i] = Math.max(dp[i-2] + nums[i], dp[i-1]);\n  return dp[nums.length - 1];\n}' },
          { type: 'heading', text: '旅行商问题 TSP' },
          { type: 'text', text: '状态压缩 DP：用二进制位表示已访问城市集合。' },
          { type: 'heading', text: '与分治的对比' },
          { type: 'text', text: '动态规划的子问题有重叠，需要记录之前子问题解；分治的子问题无重叠。' }
        ]
      },
      {
        id: 'ch4-divideconquer',
        title: '分治',
        content: [
          { type: 'text', text: '分治思想：将大问题划分为子问题，子问题继续拆分直到能简单求解，最后合并子问题的解。' },
          { type: 'heading', text: '三个步骤' },
          { type: 'list', items: [
            '分（Divide）：将问题分解为子问题',
            '治（Conquer）：递归求解子问题',
            '合（Combine）：合并子问题的解'
          ]},
          { type: 'heading', text: '经典例子' },
          { type: 'list', items: [
            '二分查找：减而治之，每次搜索范围减半',
            '快速排序：分区后递归排序两部分',
            '归并排序：对半分后合并',
            '合并K个排序链表（LeetCode 23）：分到单个链表后两两合并'
          ]},
          { type: 'heading', text: '合并 K 个排序链表 Leetcode 23' },
          { type: 'code', lang: 'java', text: 'public ListNode mergeKLists(ListNode[] lists) {\n  if (lists.length == 0) return null;\n  return split(lists, 0, lists.length - 1);\n}\n\npublic ListNode split(ListNode[] lists, int i, int j) {\n  if (j == i) return lists[i];\n  int m = (i + j) >>> 1;\n  return mergeTwoLists(split(lists, i, m), split(lists, m + 1, j));\n}' },
          { type: 'heading', text: '快速选择算法' },
          { type: 'text', text: '利用快排的分区思想，平均 O(n) 找到第 k 小的元素。每次分区后只需递归一侧。' },
          { type: 'code', lang: 'java', text: 'static int quick(int[] a, int left, int right, int index) {\n  int p = partition(a, left, right);\n  if (p == index) return a[p];\n  if (p < index) return quick(a, p + 1, right, index);\n  return quick(a, left, p - 1, index);\n}' },
          { type: 'heading', text: '数组中第 k 个最大元素 Leetcode 215' },
          { type: 'code', lang: 'java', text: 'public int findKthLargest(int[] a, int k) {\n  return Utils.quick(a, 0, a.length - 1, a.length - k);\n}' },
          { type: 'heading', text: '快速幂 Leetcode 50' },
          { type: 'code', lang: 'java', text: 'static double myPow(double x, int n) {\n  if (n == 0) return 1;\n  double mul = 1; long N = n;\n  if (n < 0) N = -N;\n  while (N > 0) {\n    if ((N & 1) == 1) mul *= x;\n    x = x * x;\n    N = N >> 1;\n  }\n  return n > 0 ? mul : 1 / mul;\n}' },
          { type: 'heading', text: '平方根整数部分 Leetcode 69' },
          { type: 'code', lang: 'java', text: 'static int mySqrt(int x) {\n  int i = 1, j = x, r = 0;\n  while (i <= j) {\n    int m = (i + j) >>> 1;\n    if (x / m >= m) { r = m; i = m + 1; }\n    else j = m - 1;\n  }\n  return r;\n}' },
          { type: 'heading', text: '至少 k 个重复字符的最长子串 Leetcode 395' },
          { type: 'text', text: '统计每个字符出现次数，递归按出现次数 < k 的字符分割。' },
          { type: 'heading', text: '对比动态规划' },
          { type: 'list', items: [
            '都需要拆分子问题',
            '动态规划的子问题有重叠、需要记录',
            '分治的子问题无重叠'
          ]}
        ]
      },
      {
        id: 'ch4-backtracking',
        title: '回溯',
        content: [
          { type: 'text', text: '回溯法：通过选择 → 递归 → 撤销选择 的模式，系统地搜索所有可能的解。' },
          { type: 'heading', text: '核心模板' },
          { type: 'code', lang: 'java', text: 'void rec(参数) {\n  if (终止条件) {\n    记录结果;\n    return;\n  }\n  for (选择 : 本层选择列表) {\n    做选择;\n    rec(下一层);\n    撤销选择;\n  }\n}' },
          { type: 'heading', text: '全排列 Leetcode 46' },
          { type: 'code', lang: 'java', text: 'static void rec(int[] nums, boolean[] visited,\n                LinkedList<Integer> stack, List<List<Integer>> r) {\n  if (stack.size() == nums.length) {\n    r.add(new ArrayList<>(stack));\n    return;\n  }\n  for (int i = 0; i < nums.length; i++) {\n    if (visited[i]) continue;\n    stack.push(nums[i]);\n    visited[i] = true;\n    rec(nums, visited, stack, r);\n    stack.pop();\n    visited[i] = false;\n  }\n}' },
          { type: 'heading', text: '全排列 II Leetcode 47（去重）' },
          { type: 'text', text: '先排序使重复元素相邻。剪枝条件：i>0 && nums[i]==nums[i-1] && !visited[i-1]。' },
          { type: 'heading', text: '组合 Leetcode 77' },
          { type: 'text', text: 'start 控制不回头选择。剪枝：剩余元素不足以凑齐 k 个时提前终止。' },
          { type: 'heading', text: '组合总和 Leetcode 39' },
          { type: 'text', text: '元素可重复使用，下一层 start = i（非 i+1）。先排序便于剪枝。' },
          { type: 'heading', text: '组合总和 II Leetcode 40' },
          { type: 'text', text: '每个元素只用一次，下一层 start = i+1。需去重。' },
          { type: 'heading', text: 'N 皇后 Leetcode 51' },
          { type: 'code', lang: 'java', text: 'static void dfs(int i, int n, char[][] table, List<List<String>> result,\n                boolean[] va, boolean[] vb, boolean[] vc) {\n  if (i == n) {\n    ArrayList<String> list = new ArrayList<>();\n    for (char[] chars : table) list.add(String.valueOf(chars));\n    result.add(list);\n    return;\n  }\n  for (int j = 0; j < n; j++) {\n    if (va[j] || vb[i + j] || vc[i - j + n - 1]) continue;\n    va[j] = vb[i + j] = vc[i - j + n - 1] = true;\n    table[i][j] = \'Q\';\n    dfs(i + 1, n, table, result, va, vb, vc);\n    table[i][j] = \'.\';\n    va[j] = vb[i + j] = vc[i - j + n - 1] = false;\n  }\n}' },
          { type: 'heading', text: '解数独 Leetcode 37' },
          { type: 'text', text: '逐格尝试 1-9，检查行、列、3×3 宫格。' },
          { type: 'heading', text: '经典问题' },
          { type: 'list', items: [
            '全排列（46/47）：used数组标记，重复元素需排序+剪枝',
            '组合（77/39）：start参数控制不回头，可重复使用时start=i',
            'N皇后（51）：逐行放置，检查列和对角线冲突',
            '解数独（37）：逐格尝试1-9，检查行列宫',
            '子集（78）：每个元素选或不选'
          ]},
          { type: 'heading', text: '剪枝优化' },
          { type: 'text', text: '提前终止不可能产生合法解的分支。如组合问题中剩余元素不足时提前 break，排列问题中同层相同元素只选第一个。' }
        ]
      },
      {
        id: 'ch4-two-pointer',
        title: '双指针',
        content: [
          { type: 'text', text: '双指针：用两个指针协同遍历数据，常见于有序数组、链表问题。' },
          { type: 'heading', text: '常见模式' },
          { type: 'list', items: [
            '对撞指针：左指针从头部、右指针从尾部相向移动（167、11、15、18）',
            '快慢指针：快慢不同速前进（283移动零、Floyd判圈）',
            '滑动窗口：左右指针维护窗口（76最小覆盖子串）'
          ]},
          { type: 'heading', text: '移动零 Leetcode 283' },
          { type: 'code', lang: 'java', text: 'static void moveZeroes(int[] nums) {\n  int i = 0, j = 0;\n  while (j < nums.length) {\n    if (nums[j] != 0) {\n      int t = nums[i]; nums[i] = nums[j]; nums[j] = t;\n      i++;\n    }\n    j++;\n  }\n}' },
          { type: 'heading', text: '两数之和 II Leetcode 167' },
          { type: 'code', lang: 'java', text: 'static int[] twoSum(int[] nums, int left, int right, int target) {\n  int i = left, j = right;\n  while (i < j) {\n    if (nums[i] + nums[j] < target) i++;\n    else if (nums[i] + nums[j] > target) j--;\n    else break;\n  }\n  return new int[]{i + 1, j + 1};\n}' },
          { type: 'heading', text: '三数之和 Leetcode 15' },
          { type: 'text', text: '排序+固定一个数+双指针。O(n²)。去重：跳过相同的 nums[i]、nums[l]、nums[r]。' },
          { type: 'heading', text: '四数之和 Leetcode 18' },
          { type: 'text', text: '排序+双重循环+双指针。O(n³)。注意溢出用 long。' },
          { type: 'heading', text: '盛最多水的容器 Leetcode 11' },
          { type: 'code', lang: 'java', text: 'static int maxArea(int[] height) {\n  int i = 0, j = height.length - 1, max = 0;\n  while (i < j) {\n    int min = Math.min(height[i], height[j]);\n    max = Math.max(max, (j - i) * min);\n    while (i < j && height[i] <= min) i++;\n    while (i < j && height[j] <= min) j--;\n  }\n  return max;\n}' },
          { type: 'heading', text: '反转字符数组 Leetcode 344' },
          { type: 'text', text: '双指针交换首尾元素，向中间靠拢。' },
          { type: 'heading', text: '经典问题' },
          { type: 'list', items: [
            '移动零（283）：快慢指针分区，非零前移',
            '两数之和II（167）：有序数组对撞指针',
            '三数之和（15）：排序+固定一个数+双指针',
            '四数之和（18）：双重循环+双指针',
            '盛最多水的容器（11）：双指针从两端收缩'
          ]}
        ]
      },
      {
        id: 'ch4-monotonic',
        title: '单调队列与栈',
        content: [
          { type: 'text', text: '单调队列/栈：维护内部元素单调性，用于高效求解下一个更大/更小元素或窗口最值。' },
          { type: 'heading', text: '单调递减队列' },
          { type: 'text', text: '入队时从队尾弹出比新元素小的，保持递减。队首为最大值。用于滑动窗口最大值（239）。' },
          { type: 'code', lang: 'java', text: 'public void push(T t) {\n  while (!stack.isEmpty() && stack.peek().compareTo(t) < 0) {\n    stack.pop();\n  }\n  stack.push(t);\n}' },
          { type: 'heading', text: '滑动窗口最大值 Leetcode 239' },
          { type: 'code', lang: 'java', text: 'static int[] maxSlidingWindow(int[] nums, int k) {\n  MonotonicQueue<Integer> q = new MonotonicQueue<>();\n  int[] output = new int[nums.length - (k - 1)];\n  for (int i = 0; i < nums.length; i++) {\n    if (i >= k && nums[i - k] == q.peek()) q.poll();\n    q.offer(nums[i]);\n    if (i >= k - 1) output[i - (k - 1)] = q.peek();\n  }\n  return output;\n}' },
          { type: 'text', text: '每个元素最多入队、出队一次，O(n)。' },
          { type: 'heading', text: '单调递减栈' },
          { type: 'text', text: '入栈时弹出比新元素小的，保持递减。用于接雨水（42）：遇到比栈顶高的柱子时弹出并计算水量。' },
          { type: 'heading', text: '接雨水 Leetcode 42' },
          { type: 'code', lang: 'java', text: 'static int trap(int[] heights) {\n  int sum = 0;\n  LinkedList<Data> stack = new LinkedList<>();\n  for (int i = 0; i < heights.length; i++) {\n    Data right = new Data(heights[i], i);\n    while (!stack.isEmpty() && stack.peek().height < heights[i]) {\n      Data pop = stack.pop();\n      Data left = stack.peek();\n      if (left != null)\n        sum += (Math.min(left.height, right.height) - pop.height)\n               * (right.i - left.i - 1);\n    }\n    stack.push(right);\n  }\n  return sum;\n}' },
          { type: 'heading', text: '复杂度优势' },
          { type: 'text', text: '每个元素最多入队/出队一次，时间复杂度 O(n)，远优于暴力的 O(n·k)。' }
        ]
      },
      {
        id: 'ch4-string',
        title: '字符串',
        content: [
          { type: 'text', text: '字符串匹配与处理是经典算法领域，包含暴力匹配、KMP、中心扩展等。' },
          { type: 'heading', text: '暴力匹配 Leetcode 28' },
          { type: 'code', lang: 'java', text: 'static int strStr(String haystack, String needle) {\n  char[] text = haystack.toCharArray();\n  char[] pattern = needle.toCharArray();\n  int n = text.length, m = pattern.length;\n  for (int i = 0; i <= n - m; i++) {\n    int j;\n    for (j = 0; j < m; j++)\n      if (pattern[j] != text[i + j]) break;\n    if (j == m) return i;\n  }\n  return -1;\n}' },
          { type: 'heading', text: 'KMP 算法' },
          { type: 'text', text: '利用 next/LPS 数组（最长公共前后缀长度），不匹配时 j = next[j]，主串不回溯。时间 O(n+m)。' },
          { type: 'code', lang: 'java', text: 'static int[] lps(char[] pattern) {\n  int[] lps = new int[pattern.length];\n  int i = 1, j = 0;\n  while (i < pattern.length) {\n    if (pattern[i] == pattern[j]) {\n      j++; lps[i] = j; i++;\n    } else if (j != 0) j = lps[j - 1];\n    else i++;\n  }\n  return lps;\n}' },
          { type: 'heading', text: '最长公共前缀 Leetcode 14' },
          { type: 'code', lang: 'java', text: 'static String longestCommonPrefix(String[] strings) {\n  char[] first = strings[0].toCharArray();\n  for (int i = 0; i < first.length; i++) {\n    char ch = first[i];\n    for (int j = 1; j < strings.length; j++) {\n      if (i == strings[j].length() || ch != strings[j].charAt(i))\n        return new String(first, 0, i);\n    }\n  }\n  return strings[0];\n}' },
          { type: 'heading', text: '最长回文子串 Leetcode 5' },
          { type: 'text', text: '中心扩展法，回文中心可以是1个字符（奇数）或2个字符（偶数），对每个位置尝试两种扩展，时间 O(n²)。' },
          { type: 'code', lang: 'java', text: 'private static Result extend(char[] chars, int i, int j) {\n  while (i >= 0 && j < chars.length && chars[i] == chars[j]) {\n    i--; j++;\n  }\n  i++;\n  return new Result(i, j - i);\n}' },
          { type: 'heading', text: '最小覆盖子串 Leetcode 76' },
          { type: 'text', text: 'need 和 window 两个哈希表，right 扩展 left 收缩，valid 记录满足字符数。' },
          { type: 'code', lang: 'java', text: 'while (pass == passCount && i <= j) {\n  if (j - i < answer.count) answer = new Answer(j - i, i, j);\n  char left = source[i];\n  windowCountMap[left]--;\n  if (windowCountMap[left] < targetCountMap[left]) pass--;\n  i++;\n}' }
        ]
      },
      {
        id: 'ch4-design',
        title: '设计',
        content: [
          { type: 'text', text: '设计题考察数据结构的综合运用，常需组合多种结构实现高效操作。' },
          { type: 'heading', text: 'LRU 缓存 Leetcode 146' },
          { type: 'text', text: '哈希表 + 双向链表。哈希表 O(1) 查找，双向链表维护访问顺序。get/put 时移到头部，容量满时淘汰尾部。' },
          { type: 'code', lang: 'java', text: 'public int get(int key) {\n  Node node = map.get(key);\n  if (node == null) return -1;\n  linkedList.remove(node);\n  linkedList.addFirst(node);\n  return node.value;\n}\n\npublic void put(int key, int value) {\n  if (map.containsKey(key)) {\n    Node node = map.get(key);\n    node.value = value;\n    linkedList.remove(node);\n    linkedList.addFirst(node);\n  } else {\n    Node node = new Node(key, value);\n    map.put(key, node);\n    linkedList.addFirst(node);\n    if (map.size() > capacity) {\n      Node last = linkedList.removeLast();\n      map.remove(last.key);\n    }\n  }\n}' },
          { type: 'heading', text: 'LFU 缓存 Leetcode 460' },
          { type: 'text', text: '两个哈希表：keyMap + freqMap。freqMap 按频率分组，同频率内按 LRU 淘汰。淘汰时从 minFreq 层选最旧节点。' },
          { type: 'heading', text: '最小栈 Leetcode 155' },
          { type: 'text', text: '主栈存数据，辅助栈同步记录当前最小值。push/pop 同步操作，getMin 返回辅助栈顶。' },
          { type: 'code', lang: 'java', text: 'static class MinStack {\n  LinkedList<Integer> stack = new LinkedList<>();\n  LinkedList<Integer> min = new LinkedList<>();\n  public MinStack() { min.push(Integer.MAX_VALUE); }\n  public void push(int val) {\n    stack.push(val);\n    min.push(Math.min(val, min.peek()));\n  }\n  public void pop() { stack.pop(); min.pop(); }\n  public int top() { return stack.peek(); }\n  public int getMin() { return min.peek(); }\n}' },
          { type: 'heading', text: '跳表 Leetcode 1206' },
          { type: 'text', text: '多层索引链表，底层包含所有节点。查找从最高层开始逐层下降，插入时随机决定层数。期望 O(log n)。' },
          { type: 'code', lang: 'java', text: 'static int randomLevel() {\n  int level = 1;\n  while (Math.random() < 0.5 && level < MAX) level++;\n  return level;\n}' },
          { type: 'heading', text: 'Twitter Leetcode 355' },
          { type: 'text', text: '推文链表 + 关注集合。getNewsFeed 用优先级队列合并关注者最近的推文，每人只保留最近10条。' },
          { type: 'heading', text: '数据流中位数 Leetcode 295' },
          { type: 'text', text: '大顶堆存左半部分，小顶堆存右半部分，两堆大小差 ≤ 1。addNum 先入大顶堆再平衡，findMedian 取堆顶平均。' },
          { type: 'heading', text: 'TinyURL Leetcode 535' },
          { type: 'text', text: '用递增数/哈希码/随机数作为短网址标识，Base62 编码。' },
          { type: 'heading', text: '随机数生成器' },
          { type: 'text', text: '线性同余发生器：nextSeed = (seed * a + c) % m。Java Random 使用 48 位种子。' }
        ]
      },
      {
        id: 'ch4-stock',
        title: '股票问题',
        content: [
          { type: 'text', text: '股票系列问题用动态规划统一解决，核心是定义好状态。' },
          { type: 'heading', text: '买卖股票 I Leetcode 121' },
          { type: 'text', text: '一次交易求最大利润。双指针：i 买 j 卖，盈利为负则 i=j。或 DP：记录 minPrice，dp = max(dp, price - minPrice)。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int[] prices) {\n  int i = 0, j = 1, max = 0;\n  while (j < prices.length) {\n    if (prices[j] - prices[i] > 0) {\n      max = Math.max(max, prices[j] - prices[i]);\n      j++;\n    } else { i = j; j++; }\n  }\n  return max;\n}' },
          { type: 'heading', text: '买卖股票 II Leetcode 122' },
          { type: 'text', text: '多次交易求最大利润。贪心：累加所有 prices[i] - prices[i-1] > 0 的正利润，等价于所有上涨段之和。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int[] prices) {\n  int i = 0, j = 1, max = 0;\n  while (j < prices.length) {\n    if (prices[j] - prices[i] > 0) max += prices[j] - prices[i];\n    i = j; j++;\n  }\n  return max;\n}' },
          { type: 'heading', text: '买卖股票 III Leetcode 123' },
          { type: 'text', text: '最多两次交易。四个状态变量：buy1/sell1/buy2/sell2，sell2 为最终结果。每次买入取 max(持有, 卖出后-price)。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int[] prices) {\n  int buy1 = Integer.MIN_VALUE, sell1 = 0;\n  int buy2 = Integer.MIN_VALUE, sell2 = 0;\n  for (int price : prices) {\n    buy1 = Math.max(buy1, -price);\n    sell1 = Math.max(sell1, buy1 + price);\n    buy2 = Math.max(buy2, sell1 - price);\n    sell2 = Math.max(sell2, buy2 + price);\n  }\n  return sell2;\n}' },
          { type: 'heading', text: '买卖股票 IV Leetcode 188' },
          { type: 'text', text: '最多 k 次交易。若 k > n/2 等价于不限次交易。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int k, int[] prices) {\n  if (k > prices.length / 2) return maxProfit(prices);\n  int[] buy = new int[k], sell = new int[k];\n  Arrays.fill(buy, Integer.MIN_VALUE);\n  for (int price : prices) {\n    buy[0] = Math.max(buy[0], -price);\n    sell[0] = Math.max(sell[0], buy[0] + price);\n    for (int i = 1; i < k; i++) {\n      buy[i] = Math.max(buy[i], sell[i-1] - price);\n      sell[i] = Math.max(sell[i], buy[i] + price);\n    }\n  }\n  return sell[k-1];\n}' },
          { type: 'heading', text: '买卖股票 V Leetcode 309（冷冻期）' },
          { type: 'text', text: '卖出的第二天不能买入。三个状态：持有/未持有可买/未持有冷冻。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int[] prices) {\n  int hold = -prices[0], sold = 0, rest = 0;\n  for (int price : prices) {\n    int prevSold = sold;\n    sold = hold + price;\n    hold = Math.max(hold, rest - price);\n    rest = Math.max(rest, prevSold);\n  }\n  return Math.max(sold, rest);\n}' },
          { type: 'heading', text: '买卖股票 VI Leetcode 714（手续费）' },
          { type: 'text', text: '每次卖出收手续费 fee。在 sell 时减去 fee 即可。' },
          { type: 'code', lang: 'java', text: 'static int maxProfit(int[] prices, int fee) {\n  int buy = -prices[0], sell = 0;\n  for (int price : prices) {\n    buy = Math.max(buy, sell - price);\n    sell = Math.max(sell, buy + price - fee);\n  }\n  return sell;\n}' },
          { type: 'heading', text: '通用状态机模型' },
          { type: 'text', text: '股票问题可用状态机统一：每天有"持有"和"未持有"两种状态，根据题意增加冷冻期、交易次数、手续费等维度。' },
          { type: 'list', items: [
            '状态定义：dp[i][k][0/1] = 第i天最多k次交易，0未持有/1持有时的最大利润',
            '状态转移：dp[i][k][0] = max(dp[i-1][k][0], dp[i-1][k][1] + price)',
            '状态转移：dp[i][k][1] = max(dp[i-1][k][1], dp[i-1][k-1][0] - price)',
            '初始化：dp[0][k][0] = 0, dp[0][k][1] = -∞',
            '结果：dp[n-1][k][0]'
          ] }
        ]
      }
    ]
  }
];