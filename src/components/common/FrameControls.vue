<!-- 组件：components/common/FrameControls.vue
     底部帧控制栏：播放/暂停/单步/调速/跳转 -->
<template>
  <div class="frame-controls">
    <div class="fc-left">
      <button class="fc-btn" @click="$emit('stop')" title="重置">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
      </button>
      <button class="fc-btn" @click="$emit('prev')" title="上一步 (←)" :disabled="currentFrame === 0">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button v-if="!isPlaying" class="fc-btn fc-play" @click="$emit('play')" title="播放 (Space)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      </button>
      <button v-else class="fc-btn fc-play" @click="$emit('pause')" title="暂停 (Space)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      </button>
      <button class="fc-btn" @click="$emit('next')" title="下一步 (→)" :disabled="currentFrame >= totalFrames - 1">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>

    <div class="fc-center">
      <div class="fc-frame-info">
        <span class="fc-current text-mono">{{ currentFrame + 1 }}</span>
        <span class="fc-sep">/</span>
        <span class="fc-total text-mono">{{ totalFrames }}</span>
      </div>
      <div class="fc-slider">
        <input type="range" :min="0" :max="Math.max(0, totalFrames - 1)" :value="currentFrame"
          @input="$emit('goto', Number($event.target.value))" />
      </div>
      <div class="fc-keyframes">
        <template v-for="(kf, i) in displayKeyframes" :key="i">
          <button v-if="kf || i === 0 || i === totalFrames - 1 || Math.abs(i - currentFrame) <= 2"
            :class="{ active: i === currentFrame, key: kf }"
            @click="$emit('goto', i)" :title="`跳到第 ${i + 1} 帧`">
            <span v-if="kf" class="kf-mark"></span>
            <span v-else>{{ i + 1 }}</span>
          </button>
        </template>
      </div>
    </div>

    <div class="fc-right">
      <div class="fc-speed">
        <span class="fc-speed-label">速度</span>
        <input type="range" :min="50" :max="800" :value="speed" step="50"
          @input="$emit('changeSpeed', Number($event.target.value))" class="fc-speed-range" />
        <span class="fc-speed-val text-mono">{{ speedLabel }}</span>
      </div>
      <button class="fc-btn" @click="$emit('toggleCode')" :class="{ active: codeVisible }" title="切换代码面板 (C)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentFrame: { type: Number, default: 0 },
  totalFrames: { type: Number, default: 0 },
  keyframes: { type: Array, default: () => [] },
  isPlaying: { type: Boolean, default: false },
  codeVisible: { type: Boolean, default: false },
  speed: { type: Number, default: 300 }
})

defineEmits(['play', 'pause', 'stop', 'prev', 'next', 'goto', 'toggleCode', 'changeSpeed'])

const speedLabel = computed(() => {
  const s = props.speed
  if (s >= 800) return '0.5x'
  if (s >= 300) return '1x'
  if (s >= 150) return '2x'
  return '4x'
})

const displayKeyframes = computed(() => {
  const kfs = props.keyframes
  if (kfs.length <= 30) return kfs
  const result = []
  for (let i = 0; i < kfs.length; i++) {
    if (kfs[i] || i === 0 || i === kfs.length - 1 || Math.abs(i - props.currentFrame) <= 5) {
      result[i] = kfs[i]
    }
  }
  return result
})
</script>

<style scoped>
.frame-controls {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 16px;
  background: var(--bg-panel);
  font-size: 12px;
}

/* 左侧按钮组 */
.fc-left {
  display: flex;
  gap: 4px;
  align-items: center;
}
.fc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  border-radius: var(--radius-button);
  transition: all var(--transition-fast);
}
.fc-btn:hover:not(:disabled) {
  border-color: var(--border-strong);
  color: var(--text-primary);
}
.fc-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.fc-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.fc-btn.active {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: rgba(105, 195, 181, 0.3);
}
.fc-play {
  background: var(--accent);
  border-color: var(--accent);
  color: #0a1413;
  width: 36px;
  height: 30px;
}
.fc-play:hover:not(:disabled) {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #0a1413;
}

/* 中间 */
.fc-center {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.fc-frame-info {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  flex-shrink: 0;
}
.fc-current { color: var(--accent); font-weight: 600; }
.fc-sep { color: var(--text-muted); }
.fc-total { color: var(--text-secondary); }
.fc-slider {
  flex: 1;
  min-width: 100px;
}
.fc-slider input {
  width: 100%;
  height: 4px;
  padding: 0;
  border: none;
  background: var(--border-default);
  border-radius: 2px;
  accent-color: var(--accent);
}
.fc-slider input:focus { box-shadow: none; outline: none; }

.fc-keyframes {
  display: flex;
  gap: 2px;
  max-width: 220px;
  overflow-x: auto;
  flex-shrink: 0;
}
.fc-keyframes button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 4px;
  font-size: 10px;
  font-family: var(--font-mono);
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
  color: var(--text-muted);
  border-radius: 3px;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.fc-keyframes button:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}
.fc-keyframes button.key {
  border-color: rgba(227, 184, 102, 0.4);
  color: var(--state-current);
}
.fc-keyframes button.active {
  background: var(--accent);
  color: #0a1413;
  border-color: var(--accent);
}
.kf-mark {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--state-current);
}

/* 右侧 */
.fc-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.fc-speed {
  display: flex;
  align-items: center;
  gap: 8px;
}
.fc-speed-label {
  font-size: 11px;
  color: var(--text-muted);
}
.fc-speed-range {
  width: 80px;
  height: 4px;
  padding: 0;
  border: none;
  background: var(--border-default);
  border-radius: 2px;
  accent-color: var(--accent);
}
.fc-speed-range:focus { box-shadow: none; outline: none; }
.fc-speed-val {
  font-size: 11px;
  color: var(--accent);
  min-width: 28px;
}

/* 响应式 */
@media (max-width: 768px) {
  .frame-controls {
    flex-wrap: wrap;
    padding: 8px 12px;
    gap: 8px;
  }
  .fc-center {
    order: 3;
    width: 100%;
    flex: 1 0 100%;
  }
  .fc-keyframes {
    display: none;
  }
  .fc-right {
    margin-left: auto;
  }
}
</style>
