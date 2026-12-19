<!-- 组件：components/layout/AppFooter.vue
     页脚：站点信息 -->
<template>
  <footer class="app-footer">
    <span class="footer-brand">DSPlay &mdash; 数据结构可视化学习平台</span>
    <span class="footer-stack text-mono">p5.js &middot; cytoscape.js &middot; Vue 3</span>
  </footer>
</template>
<style scoped>
.app-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32px;
  height: 32px;
  background: linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-elevated) 100%);
  color: var(--text-muted);
  font-size: 11px;
  flex-shrink: 0;
  border-top: 1px solid var(--border-default);
  transition: background 0.3s var(--ease-out);
}
.footer-brand {
  color: var(--text-secondary);
  font-weight: 500;
}
.footer-stack {
  color: var(--text-muted);
  letter-spacing: 0.2px;
}
@media (max-width: 768px) {
  .app-footer {
    padding: 0 16px;
    font-size: 10px;
  }
}
</style>
