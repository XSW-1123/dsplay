/**
 * 算法配置聚合 —— 导出 menuData 与各算法的标题/代码/图例/默认参数/可视化类型
 * @module data/menu.js
 */

import { menuData } from './menuData.js'
export { menuData }

/**
 * 单个算法的可视化配置。
 * @typedef {Object} AlgorithmConfig
 * @property {string} title 算法中文标题
 * @property {string} category 所属分类 key（对应 menuData 的 category.key）
 * @property {string} code 配套伪代码/源码（Java 风格），用于代码面板高亮
 * @property {Object<string,string>} [stepDescs] 行号 → 步骤说明（按代码行联动）
 * @property {Array<{color:string,label:string}>} [legend] 颜色图例（数组/哈希等可视化用）
 * @property {Object} defaultParams 默认参数（含可视化尺寸与算法输入，如 data/target/capacity…）
 * @property {string} visualizerType 可视化类型（array/linkedlist/tree/graph/hashtable/cacheline/lock/nqueens/sudoku 等）
 */

// 算法配置映射：以算法 key 为索引，每个条目为 {@link AlgorithmConfig}。
export const algorithmConfigs = {
  sort_bubble: {
    title: '冒泡排序',
    category: 'sort',
    code: `public static void bubble(int[] a) {
  final int n = a.length - 1;
  for (int j = 0; j < n; j++) {
    for (int i = 0; i < n - j; i++) {
      if (a[i] > a[i + 1]) {
        swap(a, i, i + 1);
      }
    }
  }
}`,
    stepDescs: {
      1: '外层循环：控制比较轮数，每轮将最大值冒泡到末尾',
      2: '内层循环：比较相邻元素',
      3: '如果前一个元素大于后一个元素，则交换它们',
      4: '交换后继续向后比较'
    },
    legend: [
      { color: '#67cdcc', label: '未排序' },
      { color: '#7a8290', label: '已排序' },
      { color: '#b888c4', label: '索引' },
      { color: '#f08d49', label: '要交换' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  sort_selection: {
    title: '选择排序',
    category: 'sort',
    code: `public static void selection(int[] a) {
  for (int right = a.length - 1; right > 0; right--) {
    int max = right;
    for (int i = 0; i < right; i++) {
      if (a[i] > a[max]) {
        max = i;
      }
    }
    swap(a, max, right);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '未排序' },
      { color: '#7a8290', label: '已排序' },
      { color: '#f08d49', label: '最小值' },
      { color: '#b888c4', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  sort_insertion: {
    title: '插入排序',
    category: 'sort',
    code: `public static void insertion(int[] a) {
  for (int i = 1; i < a.length; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '未排序' },
      { color: '#7a8290', label: '已排序' },
      { color: '#f08d49', label: '当前元素' },
      { color: '#b888c4', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  sort_shell: {
    title: '希尔排序',
    category: 'sort',
    code: `public static void shell(int[] a) {
  for (int gap = a.length / 2; gap > 0; gap /= 2) {
    for (int i = gap; i < a.length; i++) {
      int key = a[i];
      int j = i;
      while (j >= gap && a[j - gap] > key) {
        a[j] = a[j - gap];
        j -= gap;
      }
      a[j] = key;
    }
  }
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '当前元素' },
      { color: '#b888c4', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [9, 8, 7, 6, 5, 4, 3, 2, 1]
    },
    visualizerType: 'array'
  },
  sort_merge: {
    title: '归并排序',
    category: 'sort',
    code: `public static void mergeSort(int[] a, int l, int r) {
  if (l >= r) return;
  int mid = (l + r) / 2;
  mergeSort(a, l, mid);
  mergeSort(a, mid + 1, r);
  merge(a, l, mid, r);
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '合并中' },
      { color: '#7a8290', label: '已排序' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  sort_quick: {
    title: '快速排序',
    category: 'sort',
    code: `public static void quickSort(int[] a, int l, int r) {
  if (l >= r) return;
  int p = partition(a, l, r);
  quickSort(a, l, p - 1);
  quickSort(a, p + 1, r);
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '基准/交换' },
      { color: '#7a8290', label: '已排序' },
      { color: '#b888c4', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  sort_heap: {
    title: '堆排序',
    category: 'sort',
    code: `public static void heapSort(int[] a) {
  buildMaxHeap(a);
  for (int i = a.length - 1; i > 0; i--) {
    swap(a, 0, i);
    heapify(a, 0, i);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '堆化' },
      { color: '#7a8290', label: '已排序' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [3, 2, 4, 1, 6, 5, 7]
    },
    visualizerType: 'array'
  },
  search_binary: {
    title: '二分查找',
    category: 'search',
    code: `public static int binarySearch(int[] a, int target) {
    int i = 0, j = a.length - 1;
    while (i <= j) {
        int m = (i + j) >>> 1;
        if (target < a[m]) {
            j = m - 1;
        } else if (a[m] < target) {
            i = m + 1;
        } else {
            return m;
        }
    }
    return -1;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '找到' },
      { color: '#cc99cd', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      target: 5
    },
    visualizerType: 'array'
  },
  search_binary_left: {
    title: '二分查找Leftmost',
    category: 'search',
    code: `public static int binarySearch(int[] a, int target) {
    int i = 0, j = a.length - 1;
    int candidate = -1;
    while (i <= j) {
        int m = (i + j) >>> 1;
        if (target < a[m]) {
            j = m - 1;
        } else if (a[m] < target) {
            i = m + 1;
        } else {
            candidate = m;
            j = m - 1;
        }
    }
    return candidate;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '候选' },
      { color: '#b888c4', label: 'i/j/m' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 2, 4, 4, 4, 5, 6, 6, 7],
      target: 4
    },
    visualizerType: 'array'
  },
  search_binary_right: {
    title: '二分查找Rightmost',
    category: 'search',
    code: `public static int binarySearch(int[] a, int target) {
    int i = 0, j = a.length - 1;
    int candidate = -1;
    while (i <= j) {
        int m = (i + j) >>> 1;
        if (target < a[m]) {
            j = m - 1;
        } else if (a[m] < target) {
            i = m + 1;
        } else {
            candidate = m;
            i = m + 1;
        }
    }
    return candidate;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '候选' },
      { color: '#b888c4', label: 'i/j/m' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 2, 4, 4, 4, 5, 6, 7],
      target: 4
    },
    visualizerType: 'array'
  },
  tree_binary: {
    title: '二叉树遍历',
    category: 'tree',
    code: `void preOrder(TreeNode node) {
  if (node == null) return;
  visit(node);
  preOrder(node.left);
  preOrder(node.right);
}`,
    legend: [
      { color: '#7fd0c4', label: '已访问' },
      { color: '#7a8290', label: '未访问' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 50,
      data: ['1', '2', '3', '4', 'n', '5', '6'],
      treeDepth: 5
    },
    visualizerType: 'tree'
  },
  tree_bst: {
    title: '二叉搜索树',
    category: 'tree',
    code: `public TreeNode insert(TreeNode node, int key) {
  if (node == null) return new TreeNode(key);
  if (key < node.key) node.left = insert(node.left, key);
  else if (key > node.key) node.right = insert(node.right, key);
  return node;
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '当前' },
      { color: '#7fd0c4', label: '找到' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 40,
      treeDepth: 4,
      data: [5, 3, 7, 2, 4, 6, 8]
    },
    visualizerType: 'tree'
  },
  tree_avl: {
    title: 'AVL树',
    category: 'tree',
    code: `public TreeNode insert(TreeNode node, int key) {
  if (node == null) return new TreeNode(key);
  if (key < node.key) node.left = insert(node.left, key);
  else node.right = insert(node.right, key);
  updateHeight(node);
  return balance(node);
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '当前' },
      { color: '#ffd54f', label: '高度增加' },
      { color: '#e57373', label: '高度减少' },
      { color: '#7fd0c4', label: '旋转' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 40,
      treeDepth: 4,
      data: [5, 3, 7, 2, 4, 6, 8]
    },
    visualizerType: 'tree'
  },
  graph_dijkstra: {
    title: 'Dijkstra最短路径',
    category: 'graph',
    code: `public class Dijkstra {
    private static void dijkstra(List<Vertex> graph, Vertex source) {
        ArrayList<Vertex> list = new ArrayList<>(graph);
        source.dist = 0;

        while (!list.isEmpty()) {
            // 3. 选取当前顶点（最小临时距离）
            Vertex curr = chooseMinDistVertex(list);
            // 4. 更新当前顶点邻居距离
            updateNeighboursDist(curr, list);
            // 5. 移除当前顶点（标记为已确定）
            list.remove(curr);
        }
    }

    private static void updateNeighboursDist(Vertex curr, ArrayList<Vertex> list) {
        for (Edge edge : curr.edges) {
            Vertex n = edge.linked;
            if (list.contains(n)) {
                int dist = curr.dist + edge.weight;
                if (dist < n.dist) {
                    n.dist = dist;
                    n.prev = curr;
                }
            }
        }
    }

    private static Vertex chooseMinDistVertex(ArrayList<Vertex> list) {
        Vertex min = list.get(0);
        for (int i = 1; i < list.size(); i++) {
            if (list.get(i).dist < min.dist) {
                min = list.get(i);
            }
        }
        return min;
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '当前顶点' },
      { color: '#67cdcc', label: '已确定' },
      { color: '#7fd0c4', label: '松弛边' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  graph_floyd: {
    title: 'Floyd多源最短路径',
    category: 'graph',
    code: `public class FloydWarshall {
    static void floydWarshall(List<Vertex> graph) {
        int size = graph.size();
        int[][] dist = new int[size][size];
        Vertex[][] prev = new Vertex[size][size];
        // 1）初始化：直接连通的顶点距离为边权重
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                if (i == j) dist[i][j] = 0;
                else dist[i][j] = getWeight(i, j);
            }
        }
        // 2）看能否借路到达其它顶点
        for (int k = 0; k < size; k++) {
            for (int i = 0; i < size; i++) {
                for (int j = 0; j < size; j++) {
                    // i行顶点借助k顶点到达j列顶点
                    if (dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                        prev[i][j] = prev[k][j];
                    }
                }
            }
        }
    }
}`,
    legend: [
      { color: '#444', label: '节点' },
      { color: '#f08d49', label: 'k节点（借路）' },
      { color: '#f0ff1c', label: 'i节点（起点）' },
      { color: '#00FF99', label: 'j节点（终点）' }
    ],
    defaultParams: {
      animate_speed: 500
    },
    visualizerType: 'graph'
  },
  graph_prim: {
    title: 'Prim最小生成树',
    category: 'graph',
    code: `public class Prim {
    static void prim(List<Vertex> graph, Vertex source) {
        ArrayList<Vertex> list = new ArrayList<>(graph);
        source.dist = 0;

        while (!list.isEmpty()) {
            // 1. 选取最小距离顶点（与MST最近的顶点）
            Vertex min = chooseMinDistVertex(list);
            // 2. 更新邻居到MST的最小距离
            updateNeighboursDist(min);
            // 3. 移出未访问集合
            list.remove(min);
            min.visited = true;
        }
    }

    private static void updateNeighboursDist(Vertex curr) {
        for (Edge edge : curr.edges) {
            Vertex n = edge.linked;
            if (!n.visited) {
                int dist = edge.weight;  // 注意：是边权重，不是累加
                if (dist < n.dist) {
                    n.dist = dist;
                    n.prev = curr;
                }
            }
        }
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '当前顶点' },
      { color: '#67cdcc', label: '已加入MST' },
      { color: '#7fd0c4', label: 'MST边' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  ds_dynamic_array: {
    title: '动态数组',
    category: 'ds',
    code: `public void add(int index, int element) {
    if (this.size == this.capacity) grow();
    if (index < size) System.arraycopy(this.array, index, this.array, index + 1, this.size - index);
    this.array[index] = element; this.size++;
}
private void grow() {
    this.capacity += this.capacity >> 1;
    int[] newArray = new int[this.capacity];
    System.arraycopy(this.array, 0, newArray, 0, this.size);
    this.array = newArray;
}
public int remove(int index) {
    int removed = this.array[index];
    System.arraycopy(this.array, index + 1, this.array, index, this.size - index - 1);
    this.size--;
    return removed;
}`,
    stepDescs: {
      4: '将 index 之后的元素整体后移一位',
      5: '在 index 位置写入新元素，size++',
      9: '扩容：将旧数组元素拷贝到新数组',
      10: '扩容：旧数组引用指向新数组',
      11: '扩容完成，capacity 已更新',
      14: '将 index 之后的元素整体前移一位',
      15: 'size--',
      16: '返回被删除的元素'
    },
    legend: [
      { color: '#67cdcc', label: '已有元素' },
      { color: '#3a414e', label: '空闲' },
      { color: '#f08d49', label: '高亮/拷贝' },
      { color: '#b888c4', label: '索引' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 2, 3]
    },
    visualizerType: 'array'
  },
  ds_linked_list: {
    title: '单向链表',
    category: 'ds',
    code: `public void addLast(int value) {
  Node last = findLast();
  last.next = new Node(value, null);
}
public void addFirst(int value) {
  Node newNode = new Node(value);
  newNode.next = this.head.next;
  this.head.next = newNode;
}
public void insert(int index, int value) {
  Node prev = findNode(index - 1);
  if (prev != null) {
    Node newNode = new Node(value);
    newNode.next = prev.next;
    prev.next = newNode;
  }
}
public void remove(int index) {
  Node prev = findNode(index - 1);
  if (prev != null && prev.next != null) {
    prev.next = prev.next.next;
  }
}`,
    legend: [
      { color: '#67cdcc', label: 'value值' },
      { color: '#b888c4', label: 'next指针' },
      { color: '#dd7777', label: 'head指针' },
      { color: '#f08d49', label: '找到' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      NEXT_WIDTH: 10,
      data: [1, 2, 3]
    },
    visualizerType: 'linkedlist'
  },
  ds_heap_max: {
    title: '大顶堆',
    category: 'ds',
    code: `public void down(int parent, int size) {
  int left = 2 * parent + 1;
  int right = left + 1;
  int max = parent;
  if (left < size && array[left] > array[max])
    max = left;
  if (right < size && array[right] > array[max])
    max = right;
  if (max != parent) {
    swap(max, parent);
    down(max, size);
  }
}
public void heapify() {
  for (int i = array.length / 2 - 1; i >= 0; i--)
    down(i, array.length);
}
public void heapsort() {
  int size = array.length;
  while (size > 1) {
    swap(0, size - 1);
    size--;
    down(0, size);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '数据' },
      { color: '#f08d49', label: '比较或交换' },
      { color: '#b888c4', label: '索引' },
      { color: '#444', label: '已排序' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 30,
      data: [100, 19, 36, 17, 3, 25, 1, 2, 7]
    },
    visualizerType: 'array'
  },
  ds_pq_heap: {
    title: '优先级队列(堆)',
    category: 'ds',
    code: `public void down(int parent, int size) {
  int left = 2 * parent + 1;
  int right = left + 1;
  int max = parent;
  if (left < size && array[left] > array[max])
    max = left;
  if (right < size && array[right] > array[max])
    max = right;
  if (max != parent) {
    swap(max, parent);
    down(max, size);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '数据' },
      { color: '#f08d49', label: '比较或交换' },
      { color: '#b888c4', label: '索引' },
      { color: '#444', label: '已排序' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 30,
      data: [100, 19, 36, 17, 3, 25, 1, 2, 7]
    },
    visualizerType: 'array'
  },
  leetcode_146: {
    title: 'LeetCode 146 - LRU缓存',
    category: 'leetcode',
    code: `class LRUCache {
  Map<Integer, Node> map;
  DoubleList cache;
  int cap;
  public int get(int key) {
    if (!map.containsKey(key)) return -1;
    makeRecently(key);
    return map.get(key).val;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '缓存节点' },
      { color: '#f08d49', label: '最近访问' },
      { color: '#dd7777', label: '淘汰' }
    ],
    defaultParams: {
      animate_speed: 500,
      capacity: 3
    },
    visualizerType: 'linkedlist'
  },
  leetcode_11: {
    title: 'LeetCode 11 - 盛最多水的容器',
    category: 'leetcode',
    code: `public int maxArea(int[] height) {
  int l = 0, r = height.length - 1, max = 0;
  while (l < r) {
    int area = Math.min(height[l], height[r]) * (r - l);
    max = Math.max(max, area);
    if (height[l] < height[r]) l++;
    else r--;
  }
  return max;
}`,
    legend: [
      { color: '#67cdcc', label: '柱子' },
      { color: '#f08d49', label: 'l/r指针' },
      { color: '#b888c4', label: '计算面积' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      data: [1, 8, 6, 2, 5, 4, 8, 3, 7]
    },
    visualizerType: 'array'
  },
  leetcode_46: {
    title: 'LeetCode 46 - 全排列',
    category: 'leetcode',
    code: `public void backtrack(int[] nums, List<Integer> path) {
  if (path.size() == nums.length) {
    result.add(new ArrayList<>(path));
    return;
  }
  for (int i = 0; i < nums.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    path.add(nums[i]);
    backtrack(nums, path);
    path.removeLast();
    used[i] = false;
  }
}`,
    legend: [
      { color: '#7fd0c4', label: '当前节点' },
      { color: '#fcedad', label: '已访问节点' },
      { color: '#9da3ae', label: '已使用元素' },
      { color: '#7fd0c4', label: '未使用元素' }
    ],
    defaultParams: {
      animate_speed: 500,
      data: [1, 2, 3]
    },
    visualizerType: 'array'
  },
  leetcode_28: {
    title: 'LeetCode 28 - KMP字符串匹配',
    category: 'leetcode',
    code: `public int kmp(String text, String pattern) {
  int[] next = buildNext(pattern);
  int i = 0, j = 0;
  while (i < text.length()) {
    if (j == -1 || text.charAt(i) == pattern.charAt(j)) {
      i++; j++;
    } else j = next[j];
    if (j == pattern.length()) return i - j;
  }
  return -1;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: '当前比较' },
      { color: '#7fd0c4', label: '已匹配/无需比较' },
      { color: '#b888c4', label: '索引(i/j)' },
      { color: '#444', label: '未关注' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: ['a', 'b', 'a', 'b', 'a', 'b', 'c', 'a'],
      pattern: 'ababc'
    },
    visualizerType: 'array'
  },
  leetcode_5: {
    title: 'LeetCode 5 - 最长回文子串',
    category: 'leetcode',
    code: `public String longestPalindrome(String s) {
  int start = 0, maxLen = 1;
  for (int i = 0; i < s.length() - 1; i++) {
    int len1 = extend(s, i, i + 1);
    int len2 = extend(s, i, i);
    int len = Math.max(len1, len2);
    if (len > maxLen) { maxLen = len; start = i - (len - 1) / 2; }
  }
  return s.substring(start, start + maxLen);
}
private int extend(String s, int i, int j) {
  while (i >= 0 && j < s.length() && s.charAt(i) == s.charAt(j)) {
    i--; j++;
  }
  return j - i - 1;
}`,
    legend: [
      { color: '#e74c3c', label: '最长回文' },
      { color: '#3498db', label: '当前扩展区间' },
      { color: '#7fd0c4', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      data: ['b', 'a', 'b', 'a', 'd']
    },
    visualizerType: 'array'
  },
  recursion_fibonacci: {
    title: '斐波那契数列',
    category: 'other',
    code: `int fib(int n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
    legend: [
      { color: '#7fd0c4', label: '进行中' },
      { color: '#7a8290', label: '已结束' },
      { color: '#67cdcc', label: '缓存值' },
      { color: '#b888c4', label: '缓存索引' }
    ],
    defaultParams: {
      animate_speed: 500,
      n: 5,
      DIAMETER: 35,
      RECT_WIDTH: 35,
      RECT_HEIGHT: 25,
      enable_cache: false
    },
    visualizerType: 'tree'
  },
  huffman: {
    title: 'Huffman树',
    category: 'other',
    code: `public Node buildHuffman(int[] freq) {
  PriorityQueue<Node> pq = new PriorityQueue<>();
  for (int f : freq) pq.add(new Node(f));
  while (pq.size() > 1) {
    Node left = pq.poll(), right = pq.poll();
    Node parent = new Node(left.freq + right.freq);
    parent.left = left; parent.right = right;
    pq.add(parent);
  }
  return pq.poll();
}`,
    legend: [
      { color: '#67cdcc', label: '叶子节点' },
      { color: '#f08d49', label: '当前合并' },
      { color: '#b888c4', label: '内部节点' }
    ],
    defaultParams: {
      animate_speed: 500,
      data: [5, 3, 7, 2, 4]
    },
    visualizerType: 'tree'
  },
  binary_operation: {
    title: '二进制运算',
    category: 'other',
    code: `int a = 5;  // 0101
int b = 3;  // 0011
int and = a & b;  // 0001 = 1
int or  = a | b;  // 0111 = 7
int xor = a ^ b;  // 0110 = 6
int not = ~a;     // 1010 = -6
int shl = a << 1; // 1010 = 10
int shr = a >> 1; // 0010 = 2`,
    legend: [
      { color: '#67cdcc', label: '0位' },
      { color: '#f08d49', label: '1位' },
      { color: '#7fd0c4', label: '结果位' }
    ],
    defaultParams: {
      animate_speed: 500,
      a: 5,
      b: 3
    },
    visualizerType: 'array'
  },
  ds_hashtable: {
    title: '哈希表（拉链法）',
    category: 'ds',
    code: `class HashTable {
  Node[] table;
  int hash(int key) { return key % table.length; }
  void put(int key, int val) {
    int idx = hash(key);
    Node node = table[idx];
    while (node != null) {
      if (node.key == key) { node.val = val; return; }
      node = node.next;
    }
    table[idx] = new Node(key, val, table[idx]);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '桶节点' },
      { color: '#f08d49', label: '当前操作' },
      { color: '#b888c4', label: '链表指针' }
    ],
    defaultParams: {
      animate_speed: 500,
      capacity: 8,
      WIDTH: 60,
      HEIGHT: 25,
      loadFactor: 0.25,
      data: [2, 3, 4, 5],
      rehash: true,
      updated: true
    },
    visualizerType: 'hashtable'
  },
  tree_redblack: {
    title: '红黑树',
    category: 'tree',
    code: `void insert(int key) {
  Node node = new Node(key);
  bstInsert(root, node);
  node.color = RED;
  while (node != root && node.parent.color == RED) {
    if (parentOf(node) == leftOf(grandparentOf(node))) {
      Node uncle = rightOf(grandparentOf(node));
      if (colorOf(uncle) == RED) {
        // Case 1: recolor
        setColor(parentOf(node), BLACK);
        setColor(uncle, BLACK);
        setColor(grandparentOf(node), RED);
        node = grandparentOf(node);
      } else {
        // Case 2/3: rotate
        if (node == rightOf(parentOf(node))) {
          node = parentOf(node);
          rotateLeft(node);
        }
        setColor(parentOf(node), BLACK);
        setColor(grandparentOf(node), RED);
        rotateRight(grandparentOf(node));
      }
    }
  }
  root.color = BLACK;
}`,
    legend: [
      { color: '#e57373', label: '红色节点' },
      { color: '#444', label: '黑色节点' },
      { color: '#f08d49', label: '当前插入' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      data: [10, 5, 15, 3, 7, 12, 18]
    },
    visualizerType: 'tree'
  },
  graph_kruskal: {
    title: 'Kruskal最小生成树',
    category: 'graph',
    code: `public class Kruskal {
    static void kruskal(int size, PriorityQueue<Edge> queue) {
        List<Edge> result = new ArrayList<>();
        DisjointSet set = new DisjointSet(size);
        while (result.size() < size - 1) {
            // 1. 取出权重最小的边
            Edge poll = queue.poll();
            int s = set.find(poll.start);
            int e = set.find(poll.end);
            // 2. 若两端点不在同一集合，加入MST并合并
            if (s != e) {
                result.add(poll);
                set.union(s, e);
            }
        }
    }
}`,
    legend: [
      { color: '#444', label: '未考虑' },
      { color: '#f08d49', label: '考虑中' },
      { color: '#7fd0c4', label: 'MST边' },
      { color: '#666', label: '已拒绝（成环）' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  graph_bfs: {
    title: 'BFS广度优先搜索',
    category: 'graph',
    code: `public class Bfs {
    private static void bfs(Vertex v) {
        LinkedList<Vertex> queue = new LinkedList<>();
        v.visited = true;
        queue.offer(v);
        while (!queue.isEmpty()) {
            // 1. 队头出队并访问
            Vertex poll = queue.poll();
            System.out.println(poll.name);
            // 2. 遍历邻居，未访问则标记并入队
            for (Edge edge : poll.edges) {
                if (!edge.linked.visited) {
                    edge.linked.visited = true;
                    queue.offer(edge.linked);
                }
            }
        }
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '队列中（待访问）' },
      { color: '#67cdcc', label: '已访问' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  graph_dfs: {
    title: 'DFS深度优先搜索',
    category: 'graph',
    code: `public class Dfs {
    private static void dfs1(Vertex v) {
        // 1. 标记当前顶点已访问
        v.visited = true;
        System.out.println(v.name);
        // 2. 递归访问未访问的邻居
        for (Edge edge : v.edges) {
            if (!edge.linked.visited) {
                dfs(edge.linked);
            }
        }
    }

    // 非递归版本（栈）
    private static void dfs2(Vertex v) {
        LinkedList<Vertex> stack = new LinkedList<>();
        stack.push(v);
        while (!stack.isEmpty()) {
            Vertex pop = stack.pop();
            pop.visited = true;
            for (Edge edge : pop.edges) {
                if (!edge.linked.visited) {
                    stack.push(edge.linked);
                }
            }
        }
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '栈中（待访问）' },
      { color: '#67cdcc', label: '已访问' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  graph_bellmanford: {
    title: 'Bellman-Ford最短路径',
    category: 'graph',
    code: `public class BellmanFord {
    private static void bellmanFord(List<Vertex> graph, Vertex source) {
        source.dist = 0;
        int size = graph.size();
        // 1. 进行 顶点个数 - 1 轮处理
        for (int i = 0; i < size - 1; i++) {
            // 2. 遍历所有的边
            for (Vertex s : graph) {
                for (Edge edge : s.edges) {
                    // 3. 松弛每一条边
                    Vertex e = edge.linked;
                    if (s.dist != Integer.MAX_VALUE && s.dist + edge.weight < e.dist) {
                        e.dist = s.dist + edge.weight;
                        e.prev = s;
                    }
                }
            }
        }
        // 负环检测：第V轮还能松弛说明存在负环
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '松弛起点' },
      { color: '#00FF99', label: '松弛终点（更新）' },
      { color: '#ff371c', label: '负环' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  ds_doubly_linked: {
    title: '双向链表（带哨兵）',
    category: 'ds',
    code: `public void addLast(int value) {
  Node last = findLast();
  last.next = new Node(value, null);
}
public void addFirst(int value) {
  Node newNode = new Node(value);
  newNode.next = this.head.next;
  this.head.next = newNode;
}
public void insert(int index, int value) {
  Node prev = findNode(index - 1);
  if (prev != null) {
    Node newNode = new Node(value);
    newNode.next = prev.next;
    prev.next = newNode;
  }
}
public void remove(int index) {
  Node prev = findNode(index - 1); Node curr;
  if (prev != null && (curr = prev.next) != null) {
      prev.next = curr.next;
  }
}`,
    legend: [
      { color: '#1abc9c', label: 'prev指针' },
      { color: '#67cdcc', label: 'value值' },
      { color: '#b888c4', label: 'next指针' },
      { color: '#f08d49', label: '找到' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      NEXT_WIDTH: 10,
      PREV_WIDTH: 10,
      RECT_HEIGHT: 20,
      data: [1, 2, 3]
    },
    visualizerType: 'linkedlist'
  },
  ds_floyd_cycle: {
    title: 'Floyd判圈算法',
    category: 'ds',
    code: `public ListNode detectCycle(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) break;
  }
  if (fast == null || fast.next == null) return null;
  slow = head;
  while (slow != fast) {
    slow = slow.next;
    fast = fast.next;
  }
  return slow;
}`,
    legend: [
      { color: '#67cdcc', label: '链表节点' },
      { color: '#7fd0c4', label: '乌龟(T)' },
      { color: '#e57373', label: '兔子(H)' },
      { color: '#f08d49', label: '当前步骤' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      NEXT_WIDTH: 10,
      RECT_HEIGHT: 20,
      data: [1, 2, 3, 4, 5, 6],
      cycleEntry: 2
    },
    visualizerType: 'linkedlist'
  },
  tree_23: {
    title: '2-3树',
    category: 'tree',
    code: `void insert(int key) {
  if (root == null) {
    root = new Node(key);
    return;
  }
  Result r = insert(root, key);
  if (r != null) {
    Node newRoot = new Node(r.key);
    newRoot.children[0] = r.left;
    newRoot.children[1] = r.right;
    root = newRoot;
  }
}
Node split(Node node) {
  Node left = new Node(node.keys[0]);
  Node right = new Node(node.keys[1]);
  return new Result(node.keys[1], left, right);
}`,
    legend: [
      { color: '#67cdcc', label: '节点key' },
      { color: '#f08d49', label: '当前分裂' },
      { color: '#b888c4', label: '子节点指针' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      WIDTH: 40,
      HEIGHT: 25,
      treeDepth: 6,
      data: [1, 2, 3, 4]
    },
    visualizerType: 'tree'
  },
  ds_heap_min: {
    title: '小顶堆',
    category: 'ds',
    code: `public void down(int parent, int size) {
  int left = 2 * parent + 1;
  int right = left + 1;
  int min = parent;
  if (left < size && array[left] < array[min])
    min = left;
  if (right < size && array[right] < array[min])
    min = right;
  if (min != parent) {
    swap(min, parent);
    down(min, size);
  }
}
public void heapify() {
  for (int i = array.length / 2 - 1; i >= 0; i--)
    down(i, array.length);
}
public void heapsort() {
  int size = array.length;
  while (size > 1) {
    swap(0, size - 1);
    size--;
    down(0, size);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '数据' },
      { color: '#f08d49', label: '比较或交换' },
      { color: '#b888c4', label: '索引' },
      { color: '#444', label: '已排序' }
    ],
    defaultParams: {
      animate_speed: 300,
      DIAMETER: 30,
      data: [100, 19, 36, 17, 3, 25, 1, 2, 7]
    },
    visualizerType: 'array'
  },
  tree_btree: {
    title: 'B-树(t=3)',
    category: 'tree',
    code: `class BTree {
  Node root; int t = 3;
  void insert(int key) {
    if (root == null) { root = new Node(key); return; }
    doInsert(null, root, key, 0);
    if (root.keys.length == 2 * t - 1)
      split(null, root, 0);
  }
  void split(Node parent, Node node, int idx) {
    Node right = new Node();
    right.keys = node.keys.splice(t);
    right.children = node.children.splice(t);
    int mid = node.keys.pop();
    parent.insertKey(mid, idx);
    parent.insertChild(right, idx + 1);
  }
}`,
    legend: [
      { color: '#1d212a', label: '节点key' },
      { color: '#e57373', label: '节点索引' },
      { color: '#9da3ae', label: '父子连线' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 75,
      data: [1, 2, 3, 4, 5, 6, 7]
    },
    visualizerType: 'tree'
  },
  cache_line: {
    title: '缓存行',
    category: 'other',
    code: `// 反例: 按列遍历（缓存不友好）
int[][] a = new int[10][14];
for (int j = 0; j < 14; j++)
  for (int i = 0; i < 10; i++)
    a[i][j];  // 大量缓存未命中

// 正例: 按行遍历（缓存友好）
for (int i = 0; i < 10; i++)
  for (int j = 0; j < 14; j++)
    a[i][j];  // 缓存命中率高`,
    legend: [
      { color: '#67cdcc', label: '新加载' },
      { color: '#f08d49', label: '命中' },
      { color: '#7a8290', label: '未命中' },
      { color: 'rgb(251,255,226)', label: '未填充' }
    ],
    defaultParams: {
      animate_speed: 300,
      count: 10
    },
    visualizerType: 'cacheline'
  },
  lock_mechanism: {
    title: 'Monitor锁机制',
    category: 'other',
    code: `// Java Monitor锁升级过程
// 1. 无锁状态: markword=01
// 2. 轻量级锁(CAS): markword=00
// 3. 重量级锁: markword=10
//  - Monitor持有owner指针
//  - 竞争线程进入cxq等待队列
// 4. 释放锁: 唤醒cxq中的线程`,
    legend: [
      { color: '#67cdcc', label: '线程' },
      { color: '#f08d49', label: '锁持有者' },
      { color: '#b888c4', label: '等待队列' },
      { color: '#e57373', label: '重量级锁' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'lock'
  },
  leetcode_15: {
    title: 'LeetCode 15 - 三数之和',
    category: 'leetcode',
    code: `public List<List<Integer>> threeSum(int[] nums) {
  Arrays.sort(nums);
  List<List<Integer>> res = new ArrayList<>();
  for (int i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] == nums[i-1]) continue;
    int l = i + 1, r = nums.length - 1;
    while (l < r) {
      int sum = nums[i] + nums[l] + nums[r];
      if (sum == 0) {
        res.add(Arrays.asList(nums[i], nums[l], nums[r]));
        while (l < r && nums[l] == nums[l+1]) l++;
        while (l < r && nums[r] == nums[r-1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
    legend: [
      { color: '#9da3ae', label: '原始数组' },
      { color: '#e74c3c', label: '两数之和(i/j)' },
      { color: '#3498db', label: '目标(target线)' },
      { color: '#e67e22', label: '固定元素' },
      { color: '#7fd0c4', label: '找到解' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [-1, 0, 1, 2, -1, -4]
    },
    visualizerType: 'array'
  },
  leetcode_42: {
    title: 'LeetCode 42 - 接雨水',
    category: 'leetcode',
    code: `public int trap(int[] height) {
  int n = 0, total = 0;
  Stack<Integer> stack = new Stack<>();
  for (int i = 0; i < height.length; i++) {
    while (!stack.isEmpty() && height[stack.peek()] < height[i]) {
      int mid = stack.pop();
      if (stack.isEmpty()) break;
      int left = stack.peek();
      int h = Math.min(height[left], height[i]) - height[mid];
      int w = i - left - 1;
      total += h * w;
    }
    stack.push(i);
  }
  return total;
}`,
    legend: [
      { color: '#9da3ae', label: '柱子' },
      { color: 'rgb(88,195,224)', label: '接水' },
      { color: '#f08d49', label: '当前计算' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
    },
    visualizerType: 'array'
  },
  leetcode_239: {
    title: 'LeetCode 239 - 滑动窗口最大值',
    category: 'leetcode',
    code: `public int[] maxSlidingWindow(int[] nums, int k) {
  Deque<Integer> dq = new ArrayDeque<>();
  int[] res = new int[nums.length - k + 1];
  for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() < i - k + 1) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.offerLast(i);
    if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
  }
  return res;
}`,
    legend: [
      { color: '#ff0000', label: '滑动窗口' },
      { color: 'rgba(88,195,224,0.4)', label: '单调队列' },
      { color: '#f08d49', label: '当前最大值' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 30,
      data: [1, 3, -1, -3, 1, 5, 3, 6, 7],
      k: 3
    },
    visualizerType: 'array'
  },
  leetcode_51: {
    title: 'LeetCode 51 - N皇后',
    category: 'leetcode',
    code: `public List<List<String>> solveNQueens(int n) {
  List<List<String>> res = new ArrayList<>();
  char[][] board = new char[n][n];
  for (char[] row : board) Arrays.fill(row, '.');
  backtrack(board, 0, res);
  return res;
}
void backtrack(char[][] board, int row, List<List<String>> res) {
  if (row == n) { res.add(boardToList(board)); return; }
  for (int col = 0; col < n; col++) {
    if (!isValid(board, row, col)) continue;
    board[row][col] = 'Q';
    backtrack(board, row + 1, res);
    board[row][col] = '.';
  }
}`,
    legend: [
      { color: '#67cdcc', label: '空位' },
      { color: '#f08d49', label: '当前行' },
      { color: '#e57373', label: 'Q皇后' },
      { color: '#444', label: '被攻击' }
    ],
    defaultParams: {
      animate_speed: 500,
      n: 4
    },
    visualizerType: 'nqueens'
  },
  leetcode_460: {
    title: 'LeetCode 460 - LFU缓存',
    category: 'leetcode',
    code: `class LFUCache {
  Map<Integer, Node> keyMap;
  Map<Integer, LinkedHashSet<Node>> freqMap;
  int minFreq, capacity, size;
  public int get(int key) {
    if (!keyMap.containsKey(key)) return -1;
    Node node = keyMap.get(key);
    touch(node);
    return node.value;
  }
  public void put(int key, int value) {
    if (capacity == 0) return;
    if (keyMap.containsKey(key)) {
      keyMap.get(key).value = value;
      touch(keyMap.get(key));
    } else {
      if (size >= capacity) evict();
      Node node = new Node(key, value, 1);
      keyMap.put(key, node);
      freqMap.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(node);
      minFreq = 1; size++;
    }
  }
}`,
    legend: [
      { color: '#67cdcc', label: '缓存项' },
      { color: '#f08d49', label: '最近访问' },
      { color: '#b888c4', label: '频率' },
      { color: '#dd7777', label: '淘汰' }
    ],
    defaultParams: {
      animate_speed: 500,
      capacity: 2
    },
    visualizerType: 'array'
  },
  leetcode_155: {
    title: 'LeetCode 155 - 最小栈',
    category: 'leetcode',
    code: `class MinStack {
  Deque<Integer> stack;
  Deque<Integer> minStack;
  public MinStack() { stack = new ArrayDeque<>(); minStack = new ArrayDeque<>(); minStack.push(Integer.MAX_VALUE); }
  public void push(int val) { stack.push(val); minStack.push(Math.min(val, minStack.peek())); }
  public void pop() { stack.pop(); minStack.pop(); }
  public int top() { return stack.peek(); }
  public int getMin() { return minStack.peek(); }
}`,
    legend: [
      { color: '#67cdcc', label: '栈元素' },
      { color: '#f08d49', label: '最小栈' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 20
    },
    visualizerType: 'array'
  },
  leetcode_1206: {
    title: 'LeetCode 1206 - 跳表',
    category: 'leetcode',
    code: `class Skiplist {
  Node head; int maxLevel;
  public boolean search(int target) {
    Node cur = head;
    for (int i = maxLevel - 1; i >= 0; i--)
      while (cur.forward[i] != null && cur.forward[i].val < target)
        cur = cur.forward[i];
    cur = cur.forward[0];
    return cur != null && cur.val == target;
  }
  public void add(int num) { /* 随机层数 + 更新forward指针 */ }
  public boolean erase(int num) { /* 查找 + 删除节点 */ }
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '查找路径' },
      { color: '#b888c4', label: '多层指针' }
    ],
    defaultParams: {
      animate_speed: 400
    },
    visualizerType: 'array'
  },
  leetcode_355: {
    title: 'LeetCode 355 - Twitter设计',
    category: 'leetcode',
    code: `class Twitter {
  Map<Integer, Set<Integer>> followees;
  Map<Integer, List<int[]>> tweets;
  int timestamp;
  public void postTweet(int userId, int tweetId) {
    tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[]{tweetId, timestamp++});
  }
  public List<Integer> getNewsFeed(int userId) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a,b) -> b[1] - a[1]);
    for (int fid : followees.getOrDefault(userId, Set.of(userId)))
      for (int[] t : tweets.getOrDefault(fid, List.of())) pq.offer(t);
    List<Integer> res = new ArrayList<>();
    while (!pq.isEmpty() && res.size() < 10) res.add(pq.poll()[0]);
    return res;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '用户' },
      { color: '#f08d49', label: '推文' },
      { color: '#b888c4', label: '关注关系' }
    ],
    defaultParams: {
      animate_speed: 400
    },
    visualizerType: 'array'
  },
  leetcode_18: {
    title: 'LeetCode 18 - 四数之和',
    category: 'leetcode',
    code: `public List<List<Integer>> fourSum(int[] nums, int target) {
  Arrays.sort(nums);
  List<List<Integer>> res = new ArrayList<>();
  for (int i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] == nums[i-1]) continue;
    for (int j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] == nums[j-1]) continue;
      int l = j + 1, r = nums.length - 1;
      while (l < r) {
        long sum = (long)nums[i] + nums[j] + nums[l] + nums[r];
        if (sum == target) { res.add(Arrays.asList(nums[i], nums[j], nums[l], nums[r])); l++; r--; }
        else if (sum < target) l++; else r--;
      }
    }
  }
  return res;
}`,
    legend: [
      { color: '#9da3ae', label: '原始数组' },
      { color: '#e74c3c', label: '两数之和(i/j)' },
      { color: '#3498db', label: '目标(target线)' },
      { color: '#e67e22', label: '固定元素' },
      { color: '#7fd0c4', label: '找到解' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 0, -1, 0, -2, 2],
      target: 0
    },
    visualizerType: 'array'
  },
  leetcode_167: {
    title: 'LeetCode 167 - 两数之和II',
    category: 'leetcode',
    code: `public int[] twoSum(int[] numbers, int target) {
  int l = 0, r = numbers.length - 1;
  while (l < r) {
    int sum = numbers[l] + numbers[r];
    if (sum == target) return new int[]{l + 1, r + 1};
    else if (sum < target) l++;
    else r--;
  }
  return new int[]{-1, -1};
}`,
    legend: [
      { color: '#9da3ae', label: '原始数组' },
      { color: '#e74c3c', label: '两数之和(i/j)' },
      { color: '#3498db', label: '目标(target线)' },
      { color: '#7fd0c4', label: '找到解' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [2, 7, 11, 15],
      target: 9
    },
    visualizerType: 'array'
  },
  leetcode_283: {
    title: 'LeetCode 283 - 移动零',
    category: 'leetcode',
    code: `public void moveZeroes(int[] nums) {
  int i = 0;
  for (int j = 0; j < nums.length; j++) {
    if (nums[j] != 0) {
      swap(nums, i, j);
      i++;
    }
  }
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'i/j指针' },
      { color: '#7fd0c4', label: '非零元素' }
    ],
    defaultParams: {
      animate_speed: 300,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [0, 1, 0, 3, 12]
    },
    visualizerType: 'array'
  },
  leetcode_14: {
    title: 'LeetCode 14 - 最长公共前缀',
    category: 'leetcode',
    code: `public String longestCommonPrefix(String[] strs) {
  if (strs.length == 0) return "";
  String prefix = strs[0];
  for (int i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) != 0) {
      prefix = prefix.substring(0, prefix.length() - 1);
      if (prefix.isEmpty()) return "";
    }
  }
  return prefix;
}`,
    legend: [
      { color: '#67cdcc', label: '匹配字符' },
      { color: '#f08d49', label: '当前比较' },
      { color: '#7fd0c4', label: '公共前缀' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 30,
      strs: ['flower', 'flow', 'flight']
    },
    visualizerType: 'array'
  },
  leetcode_76: {
    title: 'LeetCode 76 - 最小覆盖子串',
    category: 'leetcode',
    code: `public String minWindow(String s, String t) {
  Map<Character, Integer> need = new HashMap<>(), window = new HashMap<>();
  for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
  int left = 0, right = 0, valid = 0, start = 0, minLen = Integer.MAX_VALUE;
  while (right < s.length()) {
    char c = s.charAt(right++);
    if (need.containsKey(c)) {
      window.merge(c, 1, Integer::sum);
      if (window.get(c).equals(need.get(c))) valid++;
    }
    while (valid == need.size()) {
      if (right - left < minLen) { start = left; minLen = right - left; }
      char d = s.charAt(left++);
      if (need.containsKey(d)) {
        if (window.get(d).equals(need.get(d))) valid--;
        window.merge(d, -1, Integer::sum);
      }
    }
  }
  return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
}`,
    legend: [
      { color: '#67cdcc', label: '窗口内' },
      { color: '#f08d49', label: '窗口边界' },
      { color: '#7fd0c4', label: '最小覆盖' }
    ],
    defaultParams: {
      animate_speed: 500
    },
    visualizerType: 'array'
  },
  leetcode_121: {
    title: 'LeetCode 121 - 买卖股票I',
    category: 'leetcode',
    code: `public int maxProfit(int[] prices) {
  int i = 0, j = 1, max = 0;
  while (j < prices.length) {
    int profit = prices[j] - prices[i];
    if (profit > 0) { max = Math.max(max, profit); j++; }
    else { i = j; j++; }
  }
  return max;
}`,
    legend: [
      { color: '#9da3ae', label: '股价折线' },
      { color: '#e74c3c', label: '逢涨(i→j)' },
      { color: '#27ae60', label: '遇跌(i→j)' },
      { color: '#f1c40f', label: '盈利竖线' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 100,
      RECT_HEIGHT: 20,
      data: [9, 3, 12, 1, 2, 3]
    },
    visualizerType: 'array'
  },
  leetcode_122: {
    title: 'LeetCode 122 - 买卖股票II',
    category: 'leetcode',
    code: `public int maxProfit(int[] prices) {
  int total = 0;
  for (int i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1]) {
      total += prices[i] - prices[i - 1];
    }
  }
  return total;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'i/j指针' },
      { color: '#7fd0c4', label: '累计利润' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 50,
      RECT_HEIGHT: 20,
      data: [7, 1, 5, 3, 6, 4]
    },
    visualizerType: 'array'
  },
  leetcode_123: {
    title: 'LeetCode 123 - 买卖股票III',
    category: 'leetcode',
    code: `public int maxProfit(int[] prices) {
  int buy1 = -prices[0], sell1 = 0;
  int buy2 = -prices[0], sell2 = 0;
  for (int i = 1; i < prices.length; i++) {
    buy1 = Math.max(buy1, -prices[i]);
    sell1 = Math.max(sell1, buy1 + prices[i]);
    buy2 = Math.max(buy2, sell1 - prices[i]);
    sell2 = Math.max(sell2, buy2 + prices[i]);
  }
  return sell2;
}`,
    legend: [
      { color: '#67cdcc', label: '价格' },
      { color: '#f08d49', label: '当前天' },
      { color: '#7fd0c4', label: 'buy1/sell1' },
      { color: '#b888c4', label: 'buy2/sell2' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 20,
      data: [3, 3, 5, 0, 0, 3, 1, 4]
    },
    visualizerType: 'array'
  },
  leetcode_309: {
    title: 'LeetCode 309 - 买卖股票(冷冻期)',
    category: 'leetcode',
    code: `public int maxProfit(int[] prices) {
  int n = prices.length;
  int[][] dp = new int[n][3];
  dp[0][0] = -prices[0]; // hold
  dp[0][1] = 0;          // sold (cooldown)
  dp[0][2] = 0;          // rest
  for (int i = 1; i < n; i++) {
    dp[i][0] = Math.max(dp[i-1][0], dp[i-1][2] - prices[i]);
    dp[i][1] = dp[i-1][0] + prices[i];
    dp[i][2] = Math.max(dp[i-1][2], dp[i-1][1]);
  }
  return Math.max(dp[n-1][1], dp[n-1][2]);
}`,
    legend: [
      { color: '#67cdcc', label: '价格' },
      { color: '#f08d49', label: '当前天' },
      { color: '#7fd0c4', label: 'hold' },
      { color: '#b888c4', label: 'sold/rest' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 20,
      data: [1, 2, 3, 0, 2]
    },
    visualizerType: 'array'
  },
  leetcode_714: {
    title: 'LeetCode 714 - 买卖股票(手续费)',
    category: 'leetcode',
    code: `public int maxProfit(int[] prices, int fee) {
  int hold = -prices[0], cash = 0;
  for (int i = 1; i < prices.length; i++) {
    hold = Math.max(hold, cash - prices[i]);
    cash = Math.max(cash, hold + prices[i] - fee);
  }
  return cash;
}`,
    legend: [
      { color: '#67cdcc', label: '价格' },
      { color: '#f08d49', label: '当前天' },
      { color: '#7fd0c4', label: 'hold' },
      { color: '#b888c4', label: 'cash' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 20,
      data: [1, 3, 2, 8, 4, 9],
      fee: 2
    },
    visualizerType: 'array'
  },
  leetcode_295: {
    title: 'LeetCode 295 - 数据流中位数',
    category: 'leetcode',
    code: `class MedianFinder {
  PriorityQueue<Integer> maxHeap; // 左半
  PriorityQueue<Integer> minHeap; // 右半
  public void addNum(int num) {
    maxHeap.offer(num);
    minHeap.offer(maxHeap.poll());
    if (minHeap.size() > maxHeap.size()) maxHeap.offer(minHeap.poll());
  }
  public double findMedian() {
    return maxHeap.size() > minHeap.size() ? maxHeap.peek() : (maxHeap.peek() + minHeap.peek()) / 2.0;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '已排序' },
      { color: '#f08d49', label: '当前插入' },
      { color: '#7fd0c4', label: '中位数' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 20,
      data: [1, 5, 2, 3, 4]
    },
    visualizerType: 'array'
  },
  leetcode_47: {
    title: 'LeetCode 47 - 全排列II',
    category: 'leetcode',
    code: `public List<List<Integer>> permuteUnique(int[] nums) {
  Arrays.sort(nums);
  List<List<Integer>> res = new ArrayList<>();
  boolean[] used = new boolean[nums.length];
  backtrack(nums, new ArrayList<>(), used, res);
  return res;
}
void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> res) {
  if (path.size() == nums.length) { res.add(new ArrayList<>(path)); return; }
  for (int i = 0; i < nums.length; i++) {
    if (used[i] || (i > 0 && nums[i] == nums[i-1] && !used[i-1])) continue;
    used[i] = true; path.add(nums[i]);
    backtrack(nums, path, used, res);
    used[i] = false; path.remove(path.size() - 1);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '未使用' },
      { color: '#f08d49', label: '当前选择' },
      { color: '#7a8290', label: '已使用' },
      { color: '#7fd0c4', label: '找到解' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 1, 2]
    },
    visualizerType: 'array'
  },
  leetcode_39: {
    title: 'LeetCode 39 - 组合总和',
    category: 'leetcode',
    code: `public List<List<Integer>> combinationSum(int[] candidates, int target) {
  Arrays.sort(candidates);
  List<List<Integer>> res = new ArrayList<>();
  backtrack(candidates, target, 0, new ArrayList<>(), res);
  return res;
}
void backtrack(int[] candidates, int remain, int start, List<Integer> path, List<List<Integer>> res) {
  if (remain == 0) { res.add(new ArrayList<>(path)); return; }
  for (int i = start; i < candidates.length; i++) {
    if (candidates[i] > remain) break;
    path.add(candidates[i]);
    backtrack(candidates, remain - candidates[i], i, path, res);
    path.remove(path.size() - 1);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '候选' },
      { color: '#f08d49', label: '当前选择' },
      { color: '#7fd0c4', label: '找到组合' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [2, 3, 6, 7]
    },
    visualizerType: 'array'
  },
  leetcode_77: {
    title: 'LeetCode 77 - 组合',
    category: 'leetcode',
    code: `public List<List<Integer>> combine(int n, int k) {
  List<List<Integer>> res = new ArrayList<>();
  backtrack(n, k, 1, new ArrayList<>(), res);
  return res;
}
void backtrack(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
  if (path.size() == k) { res.add(new ArrayList<>(path)); return; }
  for (int i = start; i <= n; i++) {
    path.add(i);
    backtrack(n, k, i + 1, path, res);
    path.remove(path.size() - 1);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '未选' },
      { color: '#f08d49', label: '当前选择' },
      { color: '#7fd0c4', label: '找到组合' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      n: 4,
      k: 2
    },
    visualizerType: 'array'
  },
  leetcode_37: {
    title: 'LeetCode 37 - 解数独',
    category: 'leetcode',
    code: `public void solveSudoku(char[][] board) {
  solve(board);
}
boolean solve(char[][] board) {
  for (int r = 0; r < 9; r++) {
    for (int c = 0; c < 9; c++) {
      if (board[r][c] == '.') {
        for (char ch = '1'; ch <= '9'; ch++) {
          if (isValid(board, r, c, ch)) {
            board[r][c] = ch;
            if (solve(board)) return true;
            board[r][c] = '.';
          }
        }
        return false;
      }
    }
  }
  return true;
}`,
    legend: [
      { color: '#67cdcc', label: '已知数字' },
      { color: '#f08d49', label: '当前填入' },
      { color: '#7fd0c4', label: '完成' },
      { color: '#444', label: '空格' }
    ],
    defaultParams: {
      animate_speed: 100
    },
    visualizerType: 'sudoku'
  },
  leetcode_98: {
    title: 'LeetCode 98 - 验证BST',
    category: 'leetcode',
    code: `public boolean isValidBST(TreeNode root) {
  return validate(root, null, null);
}
boolean validate(TreeNode node, Integer min, Integer max) {
  if (node == null) return true;
  if (min != null && node.val <= min) return false;
  if (max != null && node.val >= max) return false;
  return validate(node.left, min, node.val) && validate(node.right, node.val, max);
}`,
    legend: [
      { color: '#67cdcc', label: '未检查' },
      { color: '#f08d49', label: '当前检查' },
      { color: '#7fd0c4', label: '通过' },
      { color: '#e57373', label: '违规' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [5, 1, 4, null, null, 3, 6]
    },
    visualizerType: 'tree'
  },
  leetcode_101: {
    title: 'LeetCode 101 - 对称二叉树',
    category: 'leetcode',
    code: `public boolean isSymmetric(TreeNode root) {
  if (root == null) return true;
  return check(root.left, root.right);
}
boolean check(TreeNode a, TreeNode b) {
  if (a == null && b == null) return true;
  if (a == null || b == null) return false;
  return a.val == b.val && check(a.left, b.right) && check(a.right, b.left);
}`,
    legend: [
      { color: '#67cdcc', label: '未检查' },
      { color: '#f08d49', label: '当前比较' },
      { color: '#7fd0c4', label: '对称' },
      { color: '#e57373', label: '不对称' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [1, 2, 2, 3, 4, 4, 3]
    },
    visualizerType: 'tree'
  },
  leetcode_226: {
    title: 'LeetCode 226 - 翻转二叉树',
    category: 'leetcode',
    code: `public TreeNode invertTree(TreeNode root) {
  if (root == null) return null;
  TreeNode left = invertTree(root.left);
  TreeNode right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}`,
    legend: [
      { color: '#67cdcc', label: '未访问' },
      { color: '#f08d49', label: '当前翻转' },
      { color: '#7fd0c4', label: '已翻转' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [4, 2, 7, 1, 3, 6, 9]
    },
    visualizerType: 'tree'
  },
  leetcode_1008: {
    title: 'LeetCode 1008 - 前序构造BST',
    category: 'leetcode',
    code: `public TreeNode bstFromPreorder(int[] preorder) {
  return build(preorder, 0, Integer.MIN_VALUE, Integer.MAX_VALUE);
}
int idx = 0;
TreeNode build(int[] preorder, int min, int max) {
  if (idx >= preorder.length) return null;
  int val = preorder[idx];
  if (val < min || val > max) return null;
  idx++;
  TreeNode node = new TreeNode(val);
  node.left = build(preorder, min, val);
  node.right = build(preorder, val, max);
  return node;
}`,
    legend: [
      { color: '#67cdcc', label: '已构造' },
      { color: '#f08d49', label: '当前插入' },
      { color: '#7fd0c4', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [8, 5, 1, 7, 10, 12]
    },
    visualizerType: 'tree'
  },
  algorithm_dp_01knapsack: {
    title: '0-1背包问题',
    category: 'dp',
    code: `public class KnapsackProblem {
    static class Item {
        int index;
        String name;
        int weight;
        int value;
        public Item(int index, String name, int weight, int value) {
            this.index = index; this.name = name;
            this.weight = weight; this.value = value;
        }
    }

    static int select(Item[] items, int total) {
        int[][] dp = new int[items.length][total + 1];
        Item item0 = items[0];
        for (int j = 0; j < total + 1; j++) {
            if (j >= item0.weight) {
                dp[0][j] = item0.value;
            }
        }
        for (int i = 1; i < dp.length; i++) {
            Item item = items[i];
            for (int j = 1; j < total + 1; j++) {
                // x: 上一次同容量背包的最大价值（不拿）
                int x = dp[i - 1][j];
                if (j >= item.weight) {
                    // y: 剩余空间能装下的最大价值 + 这次物品价值（拿）
                    int y = dp[i - 1][j - item.weight] + item.value;
                    dp[i][j] = Integer.max(x, y);
                } else {
                    dp[i][j] = x;
                }
            }
        }
        return dp[dp.length - 1][total];
    }

    // 降维：内层循环必须倒序，避免 dp[j-item.weight] 被提前覆盖
    static int select1D(Item[] items, int total) {
        int[] dp = new int[total + 1];
        for (Item item : items) {
            for (int j = total; j > 0; j--) {
                if (j >= item.weight) {
                    dp[j] = Integer.max(dp[j], item.value + dp[j - item.weight]);
                }
            }
        }
        return dp[total];
    }
}`,
    legend: [
      { color: '#67cdcc', label: '已计算' },
      { color: '#f08d49', label: '当前格子' },
      { color: '#7fd0c4', label: '决策来源' }
    ],
    defaultParams: {
      animate_speed: 300,
      weights: [2, 3, 4, 5],
      values: [3, 4, 5, 6],
      capacity: 8
    },
    visualizerType: 'array'
  },
  algorithm_dp_complete_knapsack: {
    title: '完全背包问题',
    category: 'dp',
    code: `public class KnapsackProblemComplete {
    static class Item {
        int index;
        String name;
        int weight;
        int value;
        public Item(int index, String name, int weight, int value) {
            this.index = index; this.name = name;
            this.weight = weight; this.value = value;
        }
    }

    private static int select(Item[] items, int total) {
        int[][] dp = new int[items.length][total + 1];
        Item item0 = items[0];
        for (int j = 0; j < total + 1; j++) {
            if (j >= item0.weight) {
                // 注意：dp[0][j-item0.weight] + item0.value，可重复拿
                dp[0][j] = dp[0][j - item0.weight] + item0.value;
            }
        }
        for (int i = 1; i < items.length; i++) {
            Item item = items[i];
            for (int j = 1; j < total + 1; j++) {
                // x: 上一次同容量背包的最大价值（不拿）
                int x = dp[i - 1][j];
                if (j >= item.weight) {
                    // y: dp[i][j-item.weight] + item.value（拿，可重复，是 dp[i] 不是 dp[i-1]）
                    int y = dp[i][j - item.weight] + item.value;
                    dp[i][j] = Integer.max(x, y);
                } else {
                    dp[i][j] = x;
                }
            }
        }
        return dp[dp.length - 1][total];
    }

    // 降维：内层循环必须正序（与0-1背包唯一区别）
    private static int select1D(Item[] items, int total) {
        int[] dp = new int[total + 1];
        for (Item item : items) {
            for (int j = 0; j < total + 1; j++) {
                if (j >= item.weight) {
                    dp[j] = Integer.max(dp[j], dp[j - item.weight] + item.value);
                }
            }
        }
        return dp[total];
    }
}`,
    legend: [
      { color: '#67cdcc', label: '已计算' },
      { color: '#f08d49', label: '当前格子' },
      { color: '#7fd0c4', label: '决策来源' }
    ],
    defaultParams: {
      animate_speed: 300,
      weights: [2, 3, 4, 5],
      values: [3, 4, 5, 6],
      capacity: 8
    },
    visualizerType: 'array'
  },
  leetcode_322: {
    title: 'LeetCode 322 - 零钱兑换',
    category: 'leetcode',
    code: `public int coinChange(int[] coins, int amount) {
  int[] dp = new int[amount+1];
  Arrays.fill(dp, Integer.MAX_VALUE);
  dp[0] = 0;
  for (int i = 1; i <= amount; i++) {
    for (int c : coins) {
      if (i >= c && dp[i-c] != Integer.MAX_VALUE) {
        dp[i] = Math.min(dp[i], dp[i-c] + 1);
      }
    }
  }
  return dp[amount] == Integer.MAX_VALUE ? -1 : dp[amount];
}`,
    legend: [
      { color: '#67cdcc', label: '已计算' },
      { color: '#f08d49', label: '当前' },
      { color: '#7fd0c4', label: '决策来源' },
      { color: '#ff371c', label: '∞ 不可达' }
    ],
    defaultParams: {
      animate_speed: 300,
      coins: [1, 2, 5],
      amount: 11
    },
    visualizerType: 'array'
  },
  leetcode_518: {
    title: 'LeetCode 518 - 零钱兑换II',
    category: 'leetcode',
    code: `public int change(int amount, int[] coins) {
  int n = coins.length;
  int[][] dp = new int[n+1][amount+1];
  for (int i = 0; i <= n; i++) dp[i][0] = 1;
  for (int i = 1; i <= n; i++) {
    for (int j = 0; j <= amount; j++) {
      dp[i][j] = dp[i-1][j];
      if (j >= coins[i-1]) dp[i][j] += dp[i][j-coins[i-1]];
    }
  }
  return dp[n][amount];
}`,
    legend: [
      { color: '#67cdcc', label: '已计算' },
      { color: '#f08d49', label: '当前' },
      { color: '#7fd0c4', label: '决策来源' }
    ],
    defaultParams: {
      animate_speed: 300,
      coins: [1, 2, 5],
      amount: 5
    },
    visualizerType: 'array'
  },
  leetcode_62: {
    title: 'LeetCode 62 - 不同路径',
    category: 'leetcode',
    code: `public int uniquePaths(int m, int n) {
  int[][] dp = new int[m][n];
  for (int i = 0; i < m; i++) dp[i][0] = 1;
  for (int j = 0; j < n; j++) dp[0][j] = 1;
  for (int i = 1; i < m; i++) {
    for (int j = 1; j < n; j++) {
      dp[i][j] = dp[i-1][j] + dp[i][j-1];
    }
  }
  return dp[m-1][n-1];
}`,
    legend: [
      { color: '#67cdcc', label: '已计算' },
      { color: '#f08d49', label: '当前' },
      { color: '#7fd0c4', label: '来自上/左' }
    ],
    defaultParams: {
      animate_speed: 300,
      m: 3,
      n: 7
    },
    visualizerType: 'array'
  },
  graph_union_find: {
    title: '并查集',
    category: 'graph',
    code: `class UnionFind {
  int[] parent, rank;
  public UnionFind(int n) {
    parent = new int[n]; rank = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
  }
  public int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
  }
  public boolean union(int x, int y) {
    int rx = find(x), ry = find(y);
    if (rx == ry) return false;
    if (rank[rx] < rank[ry]) parent[rx] = ry;
    else if (rank[rx] > rank[ry]) parent[ry] = rx;
    else { parent[ry] = rx; rank[rx]++; }
    return true;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '根节点' },
      { color: '#7fd0c4', label: '当前操作' },
      { color: '#cc99cd', label: '查找路径' }
    ],
    defaultParams: {
      animate_speed: 500,
      n: 10
    },
    visualizerType: 'array'
  },
  graph_topological_sort: {
    title: '拓扑排序',
    category: 'graph',
    code: `// Kahn 算法（BFS）
public class TopologicalSort {
    public static void main(String[] args) {
        Vertex v1 = new Vertex("网页基础");
        Vertex v2 = new Vertex("Java基础");
        Vertex v3 = new Vertex("JavaWeb");
        Vertex v4 = new Vertex("Spring框架");
        Vertex v5 = new Vertex("微服务框架");
        Vertex v6 = new Vertex("数据库");
        Vertex v7 = new Vertex("实战项目");

        v1.edges = List.of(new Edge(v3));
        v2.edges = List.of(new Edge(v3));
        v3.edges = List.of(new Edge(v4));
        v6.edges = List.of(new Edge(v4));
        v4.edges = List.of(new Edge(v5));
        v5.edges = List.of(new Edge(v7));
        v7.edges = List.of();

        List<Vertex> graph = List.of(v1, v2, v3, v4, v5, v6, v7);
        // 1. 统计每个顶点的入度
        for (Vertex v : graph) {
            for (Edge edge : v.edges) {
                edge.linked.inDegree++;
            }
        }
        // 2. 将入度为0的顶点加入队列
        LinkedList<Vertex> queue = new LinkedList<>();
        for (Vertex v : graph) {
            if (v.inDegree == 0) {
                queue.offer(v);
            }
        }
        // 3. 队列中不断移除顶点，每移除一个顶点，
        //    把它相邻顶点入度减1，若减到0则入队
        List<String> result = new ArrayList<>();
        while (!queue.isEmpty()) {
            Vertex poll = queue.poll();
            result.add(poll.name);
            for (Edge edge : poll.edges) {
                edge.linked.inDegree--;
                if (edge.linked.inDegree == 0) {
                    queue.offer(edge.linked);
                }
            }
        }
        if (result.size() != graph.size()) {
            System.out.println("出现环");
        }
    }
}`,
    legend: [
      { color: '#444', label: '未访问' },
      { color: '#f08d49', label: '当前出队' },
      { color: '#67cdcc', label: '已排序' },
      { color: '#7fd0c4', label: '入度0入队' },
      { color: '#ff371c', label: '边松弛' }
    ],
    defaultParams: {
      animate_speed: 800
    },
    visualizerType: 'graph'
  },
  recursion_hanoi: {
    title: '汉诺塔',
    category: 'other',
    code: `void hanoi(int n, char A, char B, char C) {
  if (n == 0) return;
  hanoi(n - 1, A, C, B);
  System.out.println("移动 " + n + " 从 " + A + " 到 " + C);
  hanoi(n - 1, B, A, C);
}`,
    legend: [
      { color: '#67cdcc', label: '圆盘' },
      { color: '#f08d49', label: '当前移动' },
      { color: '#7fd0c4', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      n: 3
    },
    visualizerType: 'array'
  },
  leetcode_20: {
    title: 'LeetCode 20 - 有效的括号',
    category: 'leetcode',
    code: `public boolean isValid(String s) {
  Deque<Character> stack = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (c == '(' || c == '[' || c == '{') stack.push(c);
    else {
      if (stack.isEmpty()) return false;
      char top = stack.pop();
      if ((c == ')' && top != '(') ||
          (c == ']' && top != '[') ||
          (c == '}' && top != '{')) return false;
    }
  }
  return stack.isEmpty();
}`,
    legend: [
      { color: '#67cdcc', label: '栈中括号' },
      { color: '#f08d49', label: '当前字符' },
      { color: '#7fd0c4', label: '匹配出栈' },
      { color: '#ff371c', label: '不匹配' }
    ],
    defaultParams: {
      animate_speed: 400,
      myString: '()[]{}'
    },
    visualizerType: 'array'
  },
  leetcode_104: {
    title: 'LeetCode 104 - 二叉树最大深度',
    category: 'leetcode',
    code: `public int maxDepth(TreeNode root) {
  if (root == null) return 0;
  int left = maxDepth(root.left);
  int right = maxDepth(root.right);
  return 1 + Math.max(left, right);
}`,
    legend: [
      { color: '#67cdcc', label: '未访问' },
      { color: '#f08d49', label: '当前访问' },
      { color: '#7fd0c4', label: '已计算深度' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [3, 9, 20, null, null, 15, 7]
    },
    visualizerType: 'tree'
  },
  sort_counting: {
    title: '计数排序',
    category: 'sort',
    code: `public void countingSort(int[] a) {
  int max = Arrays.stream(a).max().getAsInt();
  int min = Arrays.stream(a).min().getAsInt();
  int[] count = new int[max - min + 1];
  int[] output = new int[a.length];
  for (int v : a) count[v - min]++;
  for (int i = 1; i < count.length; i++) count[i] += count[i-1];
  for (int i = a.length - 1; i >= 0; i--) {
    output[--count[a[i] - min]] = a[i];
  }
  System.arraycopy(output, 0, a, 0, a.length);
}`,
    legend: [
      { color: '#67cdcc', label: '原数组' },
      { color: '#f08d49', label: '当前操作' },
      { color: '#cc99cd', label: '计数/输出' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 24,
      data: [5, 2, 8, 1, 9, 3]
    },
    visualizerType: 'array'
  },
  sort_bucket: {
    title: '桶排序',
    category: 'sort',
    code: `public void bucketSort(double[] a) {
  int n = a.length;
  List<List<Double>> buckets = new ArrayList<>();
  for (int i = 0; i < n; i++) buckets.add(new ArrayList<>());
  for (double v : a) buckets.get((int)(n * v)).add(v);
  for (List<Double> b : buckets) Collections.sort(b);
  int idx = 0;
  for (List<Double> b : buckets) for (double v : b) a[idx++] = v;
}`,
    legend: [
      { color: '#67cdcc', label: '元素' },
      { color: '#f08d49', label: '当前分桶' },
      { color: '#cc99cd', label: '桶' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 60,
      RECT_HEIGHT: 24,
      data: [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]
    },
    visualizerType: 'array'
  },
  sort_radix: {
    title: '基数排序',
    category: 'sort',
    code: `public void radixSort(int[] a) {
  int max = Arrays.stream(a).max().getAsInt();
  for (int exp = 1; max / exp > 0; exp *= 10) {
    countingByDigit(a, exp);
  }
}
void countingByDigit(int[] a, int exp) {
  int[] output = new int[a.length];
  int[] count = new int[10];
  for (int v : a) count[(v / exp) % 10]++;
  for (int i = 1; i < 10; i++) count[i] += count[i-1];
  for (int i = a.length - 1; i >= 0; i--) {
    output[--count[(a[i] / exp) % 10]] = a[i];
  }
  System.arraycopy(output, 0, a, 0, a.length);
}`,
    legend: [
      { color: '#67cdcc', label: '元素' },
      { color: '#f08d49', label: '当前操作' },
      { color: '#cc99cd', label: '桶(0-9)' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 50,
      RECT_HEIGHT: 24,
      data: [170, 45, 75, 90, 802, 24, 2, 66]
    },
    visualizerType: 'array'
  },
  leetcode_206: {
    title: 'LeetCode 206 - 反转链表',
    category: 'leetcode',
    code: `public ListNode reverseList(ListNode head) {
  ListNode prev = null, curr = head;
  while (curr != null) {
    ListNode next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
    legend: [
      { color: '#67cdcc', label: '链表节点' },
      { color: '#f08d49', label: '当前节点(curr)' },
      { color: '#cc99cd', label: 'prev/next' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      NEXT_WIDTH: 12,
      RECT_HEIGHT: 24,
      data: [1, 2, 3, 4, 5]
    },
    visualizerType: 'array'
  },
  leetcode_21: {
    title: 'LeetCode 21 - 合并两个有序链表',
    category: 'leetcode',
    code: `public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
  ListNode dummy = new ListNode(0), tail = dummy;
  while (l1 != null && l2 != null) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = (l1 != null) ? l1 : l2;
  return dummy.next;
}`,
    legend: [
      { color: '#67cdcc', label: 'list1' },
      { color: '#f08d49', label: 'list2' },
      { color: '#00FF99', label: '合并结果' },
      { color: '#cc99cd', label: 'p1/p2指针' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 36,
      NEXT_WIDTH: 12,
      RECT_HEIGHT: 24,
      data: [1, 2, 4],
      data2: [1, 3, 4]
    },
    visualizerType: 'array'
  },
  leetcode_141: {
    title: 'LeetCode 141 - 环形链表',
    category: 'leetcode',
    code: `public boolean hasCycle(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`,
    legend: [
      { color: '#67cdcc', label: '链表节点' },
      { color: '#00FF99', label: 'slow(龟)' },
      { color: '#ff371c', label: 'fast(兔)' },
      { color: '#f08d49', label: '相遇点' }
    ],
    defaultParams: {
      animate_speed: 600,
      RECT_WIDTH: 36,
      NEXT_WIDTH: 12,
      RECT_HEIGHT: 24,
      data: [3, 2, 0, -4],
      cycleEntry: 1
    },
    visualizerType: 'array'
  },
  leetcode_232: {
    title: 'LeetCode 232 - 用栈实现队列',
    category: 'leetcode',
    code: `class MyQueue {
  Deque<Integer> s1 = new ArrayDeque<>();
  Deque<Integer> s2 = new ArrayDeque<>();
  public void push(int x) { s1.push(x); }
  public int pop() { shift(); return s2.pop(); }
  public int peek() { shift(); return s2.peek(); }
  private void shift() {
    if (s2.isEmpty()) while (!s1.isEmpty()) s2.push(s1.pop());
  }
}`,
    legend: [
      { color: '#67cdcc', label: 's1(入队栈)' },
      { color: '#f08d49', label: 's2(出队栈)' },
      { color: '#cc99cd', label: '当前操作' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24
    },
    visualizerType: 'array'
  },
  leetcode_225: {
    title: 'LeetCode 225 - 用队列实现栈',
    category: 'leetcode',
    code: `class MyStack {
  Queue<Integer> q = new LinkedList<>();
  public void push(int x) {
    q.offer(x);
    for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());
  }
  public int pop() { return q.poll(); }
  public int top() { return q.peek(); }
}`,
    legend: [
      { color: '#67cdcc', label: '队列元素' },
      { color: '#f08d49', label: '新元素/队头' },
      { color: '#cc99cd', label: '逆转中' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24
    },
    visualizerType: 'array'
  },
  leetcode_105: {
    title: 'LeetCode 105 - 前序中序构造二叉树',
    category: 'leetcode',
    code: `public TreeNode buildTree(int[] preorder, int[] inorder) {
  return build(preorder, 0, inorder, 0, inorder.length - 1);
}
int preIdx = 0;
TreeNode build(int[] pre, int[] in, int is, int ie) {
  if (is > ie) return null;
  TreeNode root = new TreeNode(pre[preIdx++]);
  int k = indexOf(in, root.val, is, ie);
  root.left = build(pre, in, is, k - 1);
  root.right = build(pre, in, k + 1, ie);
  return root;
}`,
    legend: [
      { color: '#67cdcc', label: '已构造' },
      { color: '#f08d49', label: '当前根' },
      { color: '#cc99cd', label: 'preorder/inorder' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [3, 9, 20, 15, 7],
      inorder: [9, 3, 15, 20, 7]
    },
    visualizerType: 'tree'
  },
  leetcode_111: {
    title: 'LeetCode 111 - 二叉树最小深度',
    category: 'leetcode',
    code: `public int minDepth(TreeNode root) {
  if (root == null) return 0;
  if (root.left == null && root.right == null) return 1;
  int l = root.left != null ? minDepth(root.left) : Integer.MAX_VALUE;
  int r = root.right != null ? minDepth(root.right) : Integer.MAX_VALUE;
  return 1 + Math.min(l, r);
}`,
    legend: [
      { color: '#67cdcc', label: '未访问' },
      { color: '#f08d49', label: '当前访问' },
      { color: '#7fd0c4', label: '已计算深度' },
      { color: '#00FF99', label: '叶子节点' }
    ],
    defaultParams: {
      animate_speed: 500,
      DIAMETER: 40,
      treeDepth: 4,
      data: [3, 9, 20, null, null, 15, 7]
    },
    visualizerType: 'tree'
  },
  leetcode_35: {
    title: 'LeetCode 35 - 搜索插入位置',
    category: 'leetcode',
    code: `public int searchInsert(int[] nums, int target) {
  int i = 0, j = nums.length - 1;
  while (i <= j) {
    int m = (i + j) >>> 1;
    if (nums[m] == target) return m;
    else if (nums[m] < target) i = m + 1;
    else j = m - 1;
  }
  return i;
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'm中间' },
      { color: '#b888c4', label: 'i/j' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [1, 3, 5, 6],
      target: 5
    },
    visualizerType: 'array'
  },
  leetcode_34: {
    title: 'LeetCode 34 - 搜索开始结束位置',
    category: 'leetcode',
    code: `public int[] searchRange(int[] nums, int target) {
  int left = leftmost(nums, target);
  if (left == -1) return new int[]{-1, -1};
  return new int[]{left, rightmost(nums, target)};
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'm中间' },
      { color: '#b888c4', label: 'i/j' },
      { color: '#00FF99', label: '候选/结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 30,
      RECT_HEIGHT: 20,
      data: [5, 7, 7, 8, 8, 10],
      target: 8
    },
    visualizerType: 'array'
  },
  leetcode_344: {
    title: 'LeetCode 344 - 反转字符串',
    category: 'leetcode',
    code: `public void reverseString(char[] s) {
  int i = 0, j = s.length - 1;
  while (i < j) {
    char t = s[i]; s[i] = s[j]; s[j] = t;
    i++; j--;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'i/j交换' },
      { color: '#7fd0c4', label: '已交换' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 36,
      RECT_HEIGHT: 36,
      data: ['h', 'e', 'l', 'l', 'o']
    },
    visualizerType: 'array'
  },
  leetcode_188: {
    title: 'LeetCode 188 - 买卖股票IV',
    category: 'leetcode',
    code: `public int maxProfit(int k, int[] prices) {
  if (k > prices.length / 2) return maxProfitInf(prices);
  int[] buy = new int[k], sell = new int[k];
  Arrays.fill(buy, Integer.MIN_VALUE);
  for (int price : prices) {
    buy[0] = Math.max(buy[0], -price);
    sell[0] = Math.max(sell[0], buy[0] + price);
    for (int i = 1; i < k; i++) {
      buy[i] = Math.max(buy[i], sell[i-1] - price);
      sell[i] = Math.max(sell[i], buy[i] + price);
    }
  }
  return sell[k-1];
}`,
    legend: [
      { color: '#67cdcc', label: '价格' },
      { color: '#f08d49', label: '当前天' },
      { color: '#b888c4', label: 'buy/sell' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      k: 2,
      prices: [3, 2, 6, 5, 0, 3]
    },
    visualizerType: 'array'
  },
  leetcode_300: {
    title: 'LeetCode 300 - 最长上升子序列',
    category: 'leetcode',
    code: `public int lengthOfLIS(int[] nums) {
  int n = nums.length;
  int[] dp = new int[n];
  Arrays.fill(dp, 1);
  int max = 1;
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
      if (nums[j] < nums[i])
        dp[i] = Math.max(dp[i], dp[j] + 1);
    }
    max = Math.max(max, dp[i]);
  }
  return max;
}`,
    legend: [
      { color: '#67cdcc', label: '数组' },
      { color: '#f08d49', label: '当前i' },
      { color: '#b888c4', label: '比较j' },
      { color: '#00FF99', label: 'dp值' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 36,
      RECT_HEIGHT: 24,
      data: [10, 9, 2, 5, 3, 7, 101, 18]
    },
    visualizerType: 'array'
  },
  leetcode_198: {
    title: 'LeetCode 198 - 打家劫舍',
    category: 'leetcode',
    code: `public int rob(int[] nums) {
  int n = nums.length;
  if (n == 1) return nums[0];
  int[] dp = new int[n];
  dp[0] = nums[0];
  dp[1] = Math.max(nums[0], nums[1]);
  for (int i = 2; i < n; i++)
    dp[i] = Math.max(dp[i-1], dp[i-2] + nums[i]);
  return dp[n-1];
}`,
    legend: [
      { color: '#67cdcc', label: '房屋金额' },
      { color: '#f08d49', label: '当前i' },
      { color: '#00FF99', label: 'dp值' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      data: [1, 2, 3, 1]
    },
    visualizerType: 'array'
  },
  leetcode_40: {
    title: 'LeetCode 40 - 组合总和II',
    category: 'leetcode',
    code: `public List<List<Integer>> combinationSum2(int[] candidates, int target) {
  Arrays.sort(candidates);
  List<List<Integer>> res = new ArrayList<>();
  backtrack(candidates, target, 0, new ArrayList<>(), res);
  return res;
}
void backtrack(int[] a, int remain, int start, List<Integer> path, List<List<Integer>> res) {
  if (remain == 0) { res.add(new ArrayList<>(path)); return; }
  for (int i = start; i < a.length; i++) {
    if (i > start && a[i] == a[i-1]) continue;
    if (a[i] > remain) break;
    path.add(a[i]);
    backtrack(a, remain - a[i], i + 1, path, res);
    path.remove(path.size() - 1);
  }
}`,
    legend: [
      { color: '#67cdcc', label: '候选' },
      { color: '#f08d49', label: '当前路径' },
      { color: '#00FF99', label: '找到' },
      { color: '#b888c4', label: '剩余target' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 36,
      RECT_HEIGHT: 24,
      data: [10, 1, 2, 7, 6, 1, 5],
      target: 8
    },
    visualizerType: 'array'
  },
  leetcode_216: {
    title: 'LeetCode 216 - 组合总和III',
    category: 'leetcode',
    code: `public List<List<Integer>> combinationSum3(int k, int n) {
  List<List<Integer>> res = new ArrayList<>();
  backtrack(k, n, 1, new ArrayList<>(), res);
  return res;
}
void backtrack(int k, int remain, int start, List<Integer> path, List<List<Integer>> res) {
  if (path.size() == k) {
    if (remain == 0) res.add(new ArrayList<>(path));
    return;
  }
  for (int i = start; i <= 9; i++) {
    if (i > remain) break;
    path.add(i);
    backtrack(k, remain - i, i + 1, path, res);
    path.remove(path.size() - 1);
  }
}`,
    legend: [
      { color: '#f08d49', label: '当前路径' },
      { color: '#00FF99', label: '找到' },
      { color: '#b888c4', label: '剩余n' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 36,
      RECT_HEIGHT: 24,
      k: 3,
      n: 7
    },
    visualizerType: 'array'
  },
  ds_queue_linked: {
    title: '队列(链表实现)',
    category: 'ds',
    code: `class LinkedQueue {
  Node head = new Node(-1);
  Node tail = head;
  public void offer(int value) {
    tail.next = new Node(value);
    tail = tail.next;
  }
  public int poll() {
    int value = head.next.value;
    head.next = head.next.next;
    if (head.next == null) tail = head;
    return value;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '当前操作' },
      { color: '#7fd0c4', label: 'head/tail' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 44,
      RECT_HEIGHT: 28
    },
    visualizerType: 'array'
  },
  ds_queue_array: {
    title: '队列(环形数组实现)',
    category: 'ds',
    code: `class ArrayQueue {
  int[] array; int head, tail, size, capacity;
  public void offer(int value) {
    if (size == capacity) return;
    array[tail] = value;
    tail = (tail + 1) % capacity;
    size++;
  }
  public int poll() {
    int value = array[head];
    array[head] = 0;
    head = (head + 1) % capacity;
    size--;
    return value;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '元素' },
      { color: '#3a414e', label: '空位' },
      { color: '#f08d49', label: 'head/tail' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 44,
      RECT_HEIGHT: 28,
      capacity: 8
    },
    visualizerType: 'array'
  },
  ds_stack_linked: {
    title: '栈(链表实现)',
    category: 'ds',
    code: `class LinkedStack {
  Node head = new Node(-1);
  public void push(int value) {
    Node node = new Node(value);
    node.next = head.next;
    head.next = node;
  }
  public int pop() {
    int value = head.next.value;
    head.next = head.next.next;
    return value;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '节点' },
      { color: '#f08d49', label: '当前操作' },
      { color: '#7fd0c4', label: '栈顶' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 44,
      RECT_HEIGHT: 28
    },
    visualizerType: 'array'
  },
  ds_stack_array: {
    title: '栈(数组实现)',
    category: 'ds',
    code: `class ArrayStack {
  int[] array; int top = -1; int capacity;
  public void push(int value) {
    if (top + 1 == capacity) return;
    array[++top] = value;
  }
  public int pop() {
    int value = array[top];
    array[top--] = 0;
    return value;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '元素' },
      { color: '#3a414e', label: '空位' },
      { color: '#f08d49', label: 'top' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 44,
      RECT_HEIGHT: 28,
      capacity: 8
    },
    visualizerType: 'array'
  },
  ds_deque: {
    title: '双端队列',
    category: 'ds',
    code: `class ArrayDeque {
  int[] array; int head, tail, size, capacity;
  public void offerLast(int v) {
    array[tail] = v; tail = (tail+1) % capacity; size++;
  }
  public void offerFirst(int v) {
    head = (head-1+capacity) % capacity;
    array[head] = v; size++;
  }
  public int pollFirst() {
    int v = array[head]; array[head] = 0;
    head = (head+1) % capacity; size--; return v;
  }
}`,
    legend: [
      { color: '#67cdcc', label: '元素' },
      { color: '#3a414e', label: '空位' },
      { color: '#f08d49', label: 'head/tail' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 44,
      RECT_HEIGHT: 28,
      capacity: 8
    },
    visualizerType: 'array'
  },
  dp_rod_cutting: {
    title: '钢条切割',
    category: 'dp',
    code: `public int rodCutting(int n, int[] prices) {
  int[] dp = new int[n + 1];
  for (int i = 1; i <= n; i++) {
    int max = Integer.MIN_VALUE;
    for (int j = 1; j <= i; j++)
      max = Math.max(max, prices[j] + dp[i - j]);
    dp[i] = max;
  }
  return dp[n];
}`,
    legend: [
      { color: '#67cdcc', label: 'dp值' },
      { color: '#f08d49', label: '当前i' },
      { color: '#b888c4', label: '比较j' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      n: 4,
      prices: [0, 1, 5, 8, 9]
    },
    visualizerType: 'array'
  },
  dp_lcs: {
    title: '最长公共子序列',
    category: 'dp',
    code: `public int longestCommonSubsequence(String s1, String s2) {
  int m = s1.length(), n = s2.length();
  int[][] dp = new int[m + 1][n + 1];
  for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
      if (s1.charAt(i-1) == s2.charAt(j-1))
        dp[i][j] = dp[i-1][j-1] + 1;
      else
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}`,
    legend: [
      { color: '#67cdcc', label: 'dp值' },
      { color: '#f08d49', label: '当前(i,j)' },
      { color: '#00FF99', label: '匹配' },
      { color: '#b888c4', label: 's1/s2' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 28,
      RECT_HEIGHT: 24,
      s1: 'abcde',
      s2: 'ace'
    },
    visualizerType: 'array'
  },
  dp_catalan: {
    title: 'Catalan数',
    category: 'dp',
    code: `public int catalan(int n) {
  int[] dp = new int[n + 1];
  dp[0] = 1;
  for (int i = 1; i <= n; i++) {
    int sum = 0;
    for (int j = 0; j < i; j++)
      sum += dp[j] * dp[i - 1 - j];
    dp[i] = sum;
  }
  return dp[n];
}`,
    legend: [
      { color: '#67cdcc', label: 'C值' },
      { color: '#f08d49', label: '当前i' },
      { color: '#b888c4', label: '乘积项' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      n: 4
    },
    visualizerType: 'array'
  },
  dc_quick_select: {
    title: '快速选择',
    category: 'dc',
    code: `public int quickSelect(int[] nums, int k) {
  return select(nums, 0, nums.length - 1, k);
}
int select(int[] a, int left, int right, int k) {
  if (left == right) return a[left];
  int p = partition(a, left, right);
  if (p == k - 1) return a[p];
  else if (p < k - 1) return select(a, p + 1, right, k);
  else return select(a, left, p - 1, k);
}`,
    legend: [
      { color: '#67cdcc', label: '默认' },
      { color: '#f08d49', label: 'pivot/交换' },
      { color: '#b888c4', label: 'i/j' },
      { color: '#00FF99', label: '第k小' }
    ],
    defaultParams: {
      animate_speed: 400,
      RECT_WIDTH: 36,
      RECT_HEIGHT: 24,
      data: [3, 2, 1, 5, 6, 4],
      k: 2
    },
    visualizerType: 'array'
  },
  dc_fast_pow: {
    title: '快速幂',
    category: 'dc',
    code: `public double myPow(double x, int n) {
  if (n == 0) return 1;
  double half = myPow(x, n / 2);
  double result = half * half;
  if (n % 2 != 0) result *= x;
  return result;
}`,
    legend: [
      { color: '#67cdcc', label: '当前x' },
      { color: '#f08d49', label: '当前n' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      x: 2,
      n: 10
    },
    visualizerType: 'array'
  },
  dc_sqrt: {
    title: '平方根整数部分',
    category: 'dc',
    code: `public int mySqrt(int x) {
  if (x == 0) return 0;
  int left = 0, right = x;
  while (left < right) {
    int mid = (left + right + 1) >>> 1;
    if (mid <= x / mid) left = mid;
    else right = mid - 1;
  }
  return left;
}`,
    legend: [
      { color: '#67cdcc', label: '搜索区间' },
      { color: '#f08d49', label: 'mid' },
      { color: '#b888c4', label: 'left/right' },
      { color: '#00FF99', label: '结果' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 40,
      RECT_HEIGHT: 24,
      x: 8
    },
    visualizerType: 'array'
  },
  greedy_activity: {
    title: '活动选择',
    category: 'greedy',
    code: `public int activitySelection(int[] start, int[] end) {
  int n = start.length;
  int[][] activities = new int[n][2];
  for (int i = 0; i < n; i++) {
    activities[i][0] = start[i];
    activities[i][1] = end[i];
  }
  Arrays.sort(activities, (a, b) -> a[1] - b[1]);
  int count = 0, lastEnd = Integer.MIN_VALUE;
  for (int[] act : activities) {
    if (act[0] >= lastEnd) {
      count++;
      lastEnd = act[1];
    }
  }
  return count;
}`,
    legend: [
      { color: '#67cdcc', label: '活动' },
      { color: '#f08d49', label: '当前考察' },
      { color: '#7fd0c4', label: '已选中' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 60,
      RECT_HEIGHT: 24,
      starts: [1, 3, 0, 5, 8, 5],
      ends: [2, 4, 6, 7, 9, 9]
    },
    visualizerType: 'array'
  },
  greedy_fractional_knapsack: {
    title: '分数背包',
    category: 'greedy',
    code: `public double fractionalKnapsack(int[] w, int[] v, int capacity) {
  int n = w.length;
  double[][] items = new double[n][3];
  for (int i = 0; i < n; i++) {
    items[i][0] = w[i];
    items[i][1] = v[i];
    items[i][2] = (double) v[i] / w[i];
  }
  Arrays.sort(items, (a, b) -> Double.compare(b[2], a[2]));
  double total = 0; int remain = capacity;
  for (double[] item : items) {
    if (remain <= 0) break;
    int take = (int) Math.min(item[0], remain);
    total += take * item[2];
    remain -= take;
  }
  return total;
}`,
    legend: [
      { color: '#67cdcc', label: '物品' },
      { color: '#f08d49', label: '当前考察' },
      { color: '#7fd0c4', label: '已装入' },
      { color: '#00FF99', label: '完成' }
    ],
    defaultParams: {
      animate_speed: 500,
      RECT_WIDTH: 60,
      RECT_HEIGHT: 24,
      weights: [10, 20, 30],
      values: [60, 100, 120],
      capacity: 50
    },
    visualizerType: 'array'
  }
}