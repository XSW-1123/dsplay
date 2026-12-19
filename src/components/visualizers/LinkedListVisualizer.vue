<!-- 组件：components/visualizers/LinkedListVisualizer.vue
     链表类可视化容器（p5 画布） -->
<template>
  <div ref="canvasContainer" class="linkedlist-canvas"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  drawInstance: { type: Object, required: true },
  rectWidth: { type: Number, default: 30 },
  rectHeight: { type: Number, default: 20 },
  nextWidth: { type: Number, default: 10 }
})

const emit = defineEmits(['ready'])
const canvasContainer = ref(null)
let p5Instance = null

onMounted(() => {
  const container = canvasContainer.value
  if (!container) return

  const doInit = () => {
    new window.p5((p) => {
      p5Instance = p

      p.setup = () => {
        let cw = container.clientWidth
        let ch = container.clientHeight
        if (cw < 50) cw = container.offsetWidth || 400
        if (ch < 50) ch = container.offsetHeight || 300
        p.createCanvas(cw, ch, p.SVG)
        p.textSize(10)
        p.textAlign(p.CENTER)
        emit('ready', p)
      }

      p.draw = () => {
        props.drawInstance.draw(() => p.background('#eee'))
      }

      p.windowResized = () => {
        const cw = container.clientWidth
        const ch = container.clientHeight
        if (cw > 0 && ch > 0) p.resizeCanvas(cw, ch)
      }
    }, container)
  }

  if (window.p5) {
    doInit()
  } else {
    const s = document.createElement('script')
    s.src = '/libs/p5.js'
    s.onload = () => {
      const s2 = document.createElement('script')
      s2.src = '/libs/p5-svg.js'
      s2.onload = doInit
      document.head.appendChild(s2)
    }
    document.head.appendChild(s)
  }
})

onUnmounted(() => {
  if (p5Instance) { p5Instance.remove(); p5Instance = null }
})
</script>

<style scoped>
.linkedlist-canvas { width: 100%; height: 100%; min-height: 200px; }
</style>