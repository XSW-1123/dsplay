<!-- 组件：components/common/ColorLegend.vue
     颜色图例：展示可视化配色含义 -->
<template>
  <div class="color-legend">
    <div v-for="item in items" :key="item.label" class="legend-item">
      <span class="legend-color" :style="{ backgroundColor: item.color }"></span>
      <span class="legend-label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({ items: { type: Array, default: () => [] } })
</script>

<style scoped>
.color-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  font-size: 11px;
  background: var(--bg-page);
  border: 1px solid var(--border-default);
  border-radius: 4px;
}
.legend-color {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 2px;
}
.legend-label {
  color: var(--text-secondary);
  font-size: 11px;
}
</style>
