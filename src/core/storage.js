/**
 * 本地存储封装 —— 基于 localStorage 的算法参数持久化。
 * 所有读写均包裹 try/catch，在隐私模式或存储不可用时不抛错，降级为默认值。
 * @module core/storage.js
 */

/**
 * 读取并合并持久化参数：以默认值打底，再用存储中的值覆盖。
 * @param {string} name 存储键（通常取算法 key）
 * @param {Object} [defaults={}] 默认参数对象
 * @returns {Object} 合并后的参数
 */
export function loadOptions(name, defaults = {}) {
  try {
    const json = localStorage.getItem(name)
    if (json) {
      return { ...defaults, ...JSON.parse(json) }
    }
  } catch (e) {
    // ignore：存储不可用时降级为默认值
  }
  return { ...defaults }
}

/**
 * 保存参数到 localStorage（JSON 序列化）。
 * @param {string} name 存储键
 * @param {Object} options 待保存的参数对象
 */
export function saveOptions(name, options) {
  try {
    localStorage.setItem(name, JSON.stringify(options))
  } catch (e) {
    // ignore
  }
}

/**
 * 清除指定键的持久化参数。
 * @param {string} name 存储键
 */
export function removeOptions(name) {
  try {
    localStorage.removeItem(name)
  } catch (e) {
    // ignore
  }
}
