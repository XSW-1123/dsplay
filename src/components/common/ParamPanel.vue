<!-- 组件：components/common/ParamPanel.vue
     参数面板：渲染可配置参数输入并触发保存/重置 -->
<template>
  <div class="param-panel">
    <div class="param-row" v-for="param in params" :key="param.key">
      <label class="param-label">{{ param.label }}</label>
      <input v-if="param.type === 'number'" type="number" :value="param.value"
        @input="$emit('update:param', param.key, Number($event.target.value))" />
      <input v-else-if="param.type === 'text'" type="text" :value="param.value"
        @input="$emit('update:param', param.key, $event.target.value)" />
      <input v-else-if="param.type === 'boolean'" type="checkbox" :checked="param.value === true || param.value === 'true'"
        @change="$emit('update:param', param.key, $event.target.checked)" />
      <select v-else-if="param.type === 'select'" :value="param.value"
        @change="$emit('update:param', param.key, $event.target.value)">
        <option v-for="opt in param.options" :key="opt" :value="opt">{{ opt }}</option>
      </select>
    </div>
    <div class="param-actions">
      <button @click="$emit('save')" class="param-btn param-save">保存</button>
      <button @click="$emit('reset')" class="param-btn">默认</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ params: { type: Array, default: () => [] } })
defineEmits(['update:param', 'save', 'reset'])
</script>

<style scoped>
.param-panel {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
}
.param-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.param-label {
  min-width: 72px;
  flex-shrink: 0;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}
.param-row input {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
  padding: 4px 8px;
  font-size: 12px;
  font-family: var(--font-mono);
  overflow: hidden;
}
.param-row input[type="text"] {
  text-overflow: ellipsis;
}
.param-actions {
  display: flex;
  gap: 6px;
  margin-top: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--border-default);
}
.param-btn {
  padding: 4px 12px;
  font-size: 11px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  background: var(--bg-panel);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}
.param-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.param-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.param-save {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: rgba(37, 99, 235, 0.3);
}
.param-save:hover {
  background: rgba(37, 99, 235, 0.15);
  color: var(--accent-hover);
  border-color: var(--accent);
}
</style>
