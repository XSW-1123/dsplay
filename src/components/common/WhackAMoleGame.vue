<!-- 组件：components/common/WhackAMoleGame.vue
     打地鼠小游戏：AI 生成动画等待期间供用户娱乐
     纯 CSS + emoji 实现，轻量不抢键盘，鼠标点击即可 -->
<template>
  <div class="wam-game">
    <div class="wam-header">
      <div class="wam-title-row">
        <span class="wam-icon">🎮</span>
        <span class="wam-title">打地鼠 · 等待娱乐</span>
      </div>
      <div class="wam-stats">
        <span class="wam-stat">得分 <b>{{ score }}</b></span>
        <span class="wam-stat">最高 <b>{{ bestScore }}</b></span>
        <span class="wam-stat">连击 <b>{{ combo }}</b></span>
      </div>
    </div>

    <div class="wam-tip-bar">
      <span class="wam-pulse-dot"></span>
      <span>AI 正在生成动画，等待期间玩个打地鼠放松一下～</span>
    </div>

    <div class="wam-board">
      <button
        v-for="i in 9"
        :key="i"
        class="wam-hole"
        :class="{ 'wam-active': activeHole === i, 'wam-hit': hitHole === i }"
        @click="hit(i)"
        :disabled="activeHole !== i"
      >
        <span v-if="activeHole === i" class="wam-mole">🐹</span>
        <span v-if="hitHole === i" class="wam-bang">💥</span>
        <span v-if="activeHole !== i && hitHole !== i" class="wam-hole-bg">🕳️</span>
      </button>
    </div>

    <div class="wam-footer">
      <p class="wam-hint">⏳ 生成完成后游戏自动关闭，切换到可视化结果</p>
      <button class="wam-restart" @click="restart" title="重新开始游戏">↻ 重玩</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const score = ref(0)
const bestScore = ref(0)
const combo = ref(0)
const activeHole = ref(0)
const hitHole = ref(0)
let moleTimer = null
let bangTimer = null

function spawnMole() {
  let next
  do {
    next = Math.floor(Math.random() * 9) + 1
  } while (next === activeHole.value)
  activeHole.value = next
  hitHole.value = 0
  // 地鼠停留时间随分数缩短（增加难度），最短 600ms
  const stay = Math.max(600, 1400 - score.value * 15)
  moleTimer = setTimeout(() => {
    // 超时未打中，重置连击
    combo.value = 0
    spawnMole()
  }, stay)
}

function hit(i) {
  if (i !== activeHole.value) return
  clearTimeout(moleTimer)
  hitHole.value = i
  activeHole.value = 0
  combo.value += 1
  // 连击加成：每 3 连击 +1 分
  const gain = 1 + Math.floor(combo.value / 3)
  score.value += gain
  if (score.value > bestScore.value) bestScore.value = score.value
  clearTimeout(bangTimer)
  bangTimer = setTimeout(() => {
    hitHole.value = 0
    spawnMole()
  }, 250)
}

function restart() {
  score.value = 0
  combo.value = 0
  clearTimeout(moleTimer)
  clearTimeout(bangTimer)
  spawnMole()
}

onMounted(() => {
  // 读取本地最高分
  try {
    const saved = localStorage.getItem('wam_best')
    if (saved) bestScore.value = parseInt(saved, 10) || 0
  } catch (_) { /* ignore */ }
  spawnMole()
})

onUnmounted(() => {
  clearTimeout(moleTimer)
  clearTimeout(bangTimer)
  // 保存最高分
  try {
    if (bestScore.value > 0) localStorage.setItem('wam_best', String(bestScore.value))
  } catch (_) { /* ignore */ }
})
</script>

<style scoped>
.wam-game {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 24px 20px;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
}

/* ===== 头部 ===== */
.wam-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.wam-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.wam-icon { font-size: 18px; }
.wam-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}
.wam-stats {
  display: flex;
  gap: 10px;
}
.wam-stat {
  font-size: 12px;
  color: var(--text-muted);
  padding: 3px 10px;
  background: var(--bg-elevated);
  border-radius: var(--radius-button, 6px);
  border: 1px solid var(--border-default);
}
.wam-stat b {
  color: var(--accent);
  font-weight: 700;
  margin-left: 2px;
}

/* ===== 提示条 ===== */
.wam-tip-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  padding: 7px 14px;
  background: var(--accent-soft, rgba(59, 130, 246, 0.1));
  border-radius: var(--radius-button, 6px);
  border: 1px solid rgba(103, 205, 204, 0.25);
}
.wam-pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
  animation: wam-pulse 1.4s ease-in-out infinite;
}
@keyframes wam-pulse {
  0%, 100% { opacity: 0.4; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* ===== 游戏盘 3x3 ===== */
.wam-board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 100%;
  max-width: 320px;
}
.wam-hole {
  aspect-ratio: 1;
  border: 2px solid var(--border-default);
  border-radius: 50%;
  background: radial-gradient(ellipse at center bottom, #4a3728 0%, #2d1f15 60%, #1a1208 100%);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  padding: 0;
  transition: border-color 0.15s, transform 0.1s;
  position: relative;
  overflow: hidden;
}
.wam-hole:disabled {
  cursor: default;
}
.wam-hole:not(:disabled) {
  border-color: var(--accent);
  box-shadow: 0 0 12px rgba(103, 205, 204, 0.3);
}
.wam-hole:not(:disabled):hover {
  transform: scale(1.04);
}
.wam-hole-bg {
  opacity: 0.5;
  filter: grayscale(0.3);
}

/* 地鼠出现动画 */
.wam-mole {
  display: inline-block;
  animation: wam-pop-up 0.18s ease-out;
}
@keyframes wam-pop-up {
  0% { transform: translateY(60%) scale(0.6); opacity: 0; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

/* 打中爆炸动画 */
.wam-bang {
  display: inline-block;
  animation: wam-bang 0.25s ease-out;
}
@keyframes wam-bang {
  0% { transform: scale(0.4); opacity: 0; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(1.6); opacity: 0; }
}
.wam-hit {
  border-color: var(--state-done, #10b981) !important;
  box-shadow: 0 0 16px rgba(16, 185, 129, 0.4) !important;
}

/* ===== 底部 ===== */
.wam-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}
.wam-hint {
  font-size: 11px;
  color: var(--text-muted);
  text-align: center;
  margin: 0;
}
.wam-restart {
  padding: 4px 12px;
  font-size: 12px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button, 6px);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.15s;
}
.wam-restart:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft, rgba(59, 130, 246, 0.1));
}

/* ===== 响应式 ===== */
@media (max-width: 480px) {
  .wam-board { max-width: 260px; gap: 8px; }
  .wam-hole { font-size: 26px; }
}
</style>
