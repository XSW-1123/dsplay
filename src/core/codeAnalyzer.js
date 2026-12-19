/**
 * 代码预分析器：本地分析用户代码结构，为 LLM 提供结构化 hints
 * 纯正则 + 简单词法分析，不依赖任何外部库
 * @module core/codeAnalyzer.js
 */

const KEYWORDS = new Set([
  'let', 'const', 'var', 'int', 'long', 'double', 'float', 'String', 'string',
  'boolean', 'bool', 'char', 'void', 'public', 'private', 'static', 'final',
  'if', 'else', 'for', 'while', 'return', 'def', 'class', 'import', 'from',
  'print', 'len', 'range', 'self', 'this', 'new', 'function', 'func'
])

/**
 * 分析代码结构，返回结构化 hints
 * @param {string} code 用户原始代码
 * @returns {object} 结构化分析结果
 */
export function analyzeCode(code) {
  const text = code || ''

  // 1. 数据结构特征检测（按优先级：链表 > 树 > 并查集 > 数组操作 > 纯计算/字符串）
  const hasPatternReplace = /replaceAll|isEmpty|isStart|KMP|prefix|SinglyList/.test(text)
  const hasLinkedList = /\bListNode\b|\.next\b|head\b|tail\b|prev\b|curr\b|aPtr|bPtr|reverseList|mergeTwoLists|hasCycle|removeNthFromEnd|detectCycle|swapPairs|oddEvenList/.test(text)
  const hasTree = /\bTreeNode\b|\.left\b|\.right\b|root\b|inorder|preorder|postorder|levelOrder|maxDepth|isBalanced|invertTree|lowestCommonAncestor|buildTree|isSymmetric/.test(text)
  // 并查集特征：fa[]/parent[] 数组 + find/union 函数
  const hasUnionFind = /\b(?:fa|parent|father|uf)\b\s*\[|find\s*\([^)]*[,)]|union\s*\([^)]*[,)]/.test(text)

  // 数组下标操作：扩展常见数组名（fa/rank/parent/source/target/nums/dp/matrix...）
  const hasArrayIndex = /\b(?:arr|nums|a|dp|matrix|grid|board|res|result|tmp|temp|list|vec|vector|fa|rank|parent|source|target|dist|visited|indeg|outdeg|edges|pair|swaps|cost|val|weight|w|h|l|r|low|high|mid|pre|suf|cnt|sum|max|min|st|queue|stack)\b\s*\[\s*\w+\s*\]/.test(text)
  const hasStringIndex = /\b(?:word|s|str|text|chars?)\b\s*\[\s*\w+\s*\]/.test(text)
  const hasCalc = /ans\s*[\+\-\*\/]=?|ans\s*\+\+|cnt\s*\+\+|count\s*\+\+|result\s*[\+\-\*\/]=|sum\s*[\+\-\*\/]=|total\s*[\+\-\*\/]=|for\s*\(|while\s*\(/.test(text)
  const hasStringLength = /\b(?:word|s|str|text)\.length\b|\.charAt\(|\.charCodeAt\(/.test(text)

  // 2. 判断 visualizerType
  let suggestedType = 'array'
  if (hasLinkedList) suggestedType = 'linkedlist'
  else if (hasTree) suggestedType = 'tree'
  else if (hasUnionFind) suggestedType = 'array'
  else if (!hasArrayIndex && !hasLinkedList && !hasTree && (hasCalc || hasStringIndex || hasStringLength)) {
    suggestedType = 'table'
  }

  // 3. 提取变量声明（多语言支持）
  const variables = []
  // JS/Java/C++: let/const/var/int/long/double/float <name> = ...
  const declRe = /\b(?:let|const|var|int|long|double|float|String|string|boolean|bool|char)\s+(\w+)\s*(?:=|;|,)/g
  let m
  while ((m = declRe.exec(text)) !== null) {
    if (!KEYWORDS.has(m[1])) variables.push(m[1])
  }
  // Python: <name> = ...（行首，非函数调用）
  const pyRe = /^\s{0,4}([a-z_]\w*)\s*=\s*[^=]/gm
  while ((m = pyRe.exec(text)) !== null) {
    if (!KEYWORDS.has(m[1]) && !variables.includes(m[1])) variables.push(m[1])
  }
  // 函数参数：function foo(a, b, n) / def foo(a, b, n): / public int foo(int a, int b)
  const paramRe = /(?:function\s+\w+|def\s+\w+|public\s+\w+\s+\w+)\s*\(([^)]*)\)/
  const paramMatch = text.match(paramRe)
  if (paramMatch) {
    const params = paramMatch[1].split(',').map(p => {
      // 去掉类型修饰：int a → a, String word → word, ListNode head → head
      const parts = p.trim().split(/\s+/).filter(Boolean)
      return parts[parts.length - 1].replace(/[&\*]/g, '')
    }).filter(p => p && !KEYWORDS.has(p))
    params.forEach(p => { if (!variables.includes(p)) variables.push(p) })
  }

  // 4. 提取循环结构（前 4 个）
  const loops = []
  const forRe = /for\s*\(([^)]{1,150})\)/g
  while ((m = forRe.exec(text)) !== null) {
    loops.push('for(' + m[1].trim() + ')')
    if (loops.length >= 4) break
  }
  const pyForRe = /for\s+(\w+)\s+in\s+([^:]+):/g
  while ((m = pyForRe.exec(text)) !== null) {
    loops.push(`for ${m[1]} in ${m[2].trim()}`)
    if (loops.length >= 4) break
  }
  const whileRe = /while\s*\(([^)]{1,100})\)/g
  while ((m = whileRe.exec(text)) !== null) {
    loops.push('while(' + m[1].trim() + ')')
    if (loops.length >= 4) break
  }

  // 5. 估算建议输入规模
  let suggestedInputLen = 6
  if (suggestedType === 'tree') suggestedInputLen = 7
  else if (suggestedType === 'table' && (hasStringLength || hasStringIndex)) suggestedInputLen = 5
  else if (loops.filter(l => l.startsWith('for')).length >= 2) suggestedInputLen = 5

  // 6. 输入数据建议
  let inputHint = '数组长度 4-12，元素值 1-99'
  if (suggestedType === 'tree') {
    inputHint = '层序数组，如 [5,3,8,1,4,null,9]，null 表示空位'
  } else if (suggestedType === 'table' && (hasStringLength || hasStringIndex)) {
    inputHint = '字符串的 charCode 数组，如 "alice" → [97,108,105,99,101]，代码内用 String.fromCharCode 转回字符'
  } else if (suggestedType === 'table') {
    inputHint = '让循环跑 5-10 次的输入值，如 [10] 或 [5,3,8,1,9]'
  } else if (suggestedType === 'linkedlist') {
    inputHint = '链表节点值数组，如 [1,2,3,4,5]'
  }

  return {
    suggestedType,
    variables: [...new Set(variables)].slice(0, 12),
    loops,
    hasArrayIndex,
    hasLinkedListOp: hasLinkedList,
    hasTreeOp: hasTree,
    hasUnionFind,
    hasPatternReplace,
    hasCalc,
    hasStringOp: hasStringIndex || hasStringLength,
    suggestedInputLen,
    inputHint
  }
}

/**
 * 把分析结果转成给 LLM 的 hint 文本（注入到 user message）
 * @param {object} a analyzeCode 返回值
 * @returns {string} hint 文本
 */
export function formatHints(a) {
  const lines = ['', '=== 本地预分析结果（强约束，必须遵循）===']
  lines.push(`建议 visualizerType: "${a.suggestedType}"`)

  if (a.variables.length > 0) {
    lines.push(`检测到变量/参数: ${a.variables.join(', ')}`)
    if (a.suggestedType === 'table') {
      lines.push(`⇒ table 类硬性要求：rows 数组必须包含以上所有变量，每行 {name: 变量名, value: 当前值}`)
      lines.push(`⇒ 初始值用 '-' 或 0 占位，循环内每步更新所有变量的当前值`)
    }
  }

  if (a.loops.length > 0) {
    lines.push(`检测到循环 ${a.loops.length} 个:`)
    a.loops.forEach(l => lines.push(`  · ${l}`))
    lines.push(`⇒ 每个循环体至少推 1 帧（建议循环入口推 1 帧、循环体内每次状态变化推 1 帧）`)
  }

  if (a.suggestedType === 'table' && a.hasStringOp) {
    lines.push(`字符串类代码：inputData 传 charCode 数组，代码内 a.map(c => String.fromCharCode(c)).join('') 还原字符串`)
  }
  if (a.suggestedType === 'tree') {
    lines.push(`树类代码：必须实现 buildTree(arr)，从层序数组构建，null 表示空位；节点结构 {txt, left, right, status, highlight}`)
  }
  if (a.suggestedType === 'linkedlist') {
    lines.push(`链表类代码：必须实现 createList/cloneList/findIdx 三个辅助函数，遵循"先保存 next 再修改指针"原则`)
    if (a.hasPatternReplace) {
      lines.push('检测到链表模式匹配/替换（replaceAll/KMP）：用三行视图 cloned=原链表, cloned2=pattern, merged=结果')
      lines.push('⇒ pattern 与替换内容在代码内硬编码，只有原链表值从 inputData(a) 读')
      lines.push('⇒ labels 三行命名；匹配段用 markers/markers2 标红，结果插入用 markers3 标红，最终 mergedDone:true 变绿')
      lines.push('⇒ 朴素替换逐位比较、KMP 先展示 next 数组再展示 isStart 重建，匹配成功/失败各推一帧')
    }
  }
  if (a.hasUnionFind) {
    lines.push(`并查集类代码：visualizerType 用 array，展示 fa[] 数组的变化过程`)
    lines.push(`⇒ find 路径压缩：每次递归返回后推帧，高亮 fa[x] 被更新的位置`)
    lines.push(`⇒ union 合并：合并前后各推一帧，用 pointers 标记 x/y 根节点，highlights 标记 fa[y]=x 的修改`)
    lines.push(`⇒ inputData 用 [5,3,8,1,9] 这类 5-8 个元素的数组，allowedSwaps 在代码内硬编码`)
  }

  lines.push(`inputData 建议: ${a.inputHint}`)
  return lines.join('\n')
}
