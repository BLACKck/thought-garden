/**
 * 思想者花园 - 工具函数
 */

const config = require('./config')

/**
 * px 转 rpx（微信设计稿基准 375px = 750rpx）
 */
function pxToRpx(px) {
  return Math.round(px * 2)
}

/**
 * 获取 rpx 值（用于 WXSS 中动态设置）
 */
function getRpx(px) {
  return pxToRpx(px) + 'rpx'
}

/**
 * 格式化日期
 */
function formatDate(timestamp) {
  const date = new Date(timestamp)
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${month}月${day}日`
}

/**
 * 格式化相对时间
 */
function formatRelativeTime(timestamp) {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return config.utils.formatDate(timestamp)
}

/**
 * 截断文本
 */
function truncate(text, maxLength) {
  if (!text) return ''
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}

/**
 * 生成随机 ID
 */
function generateId() {
  return 'tg_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
}

/**
 * 模拟延迟（用于开发调试）
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

module.exports = {
  pxToRpx,
  getRpx,
  formatDate,
  formatRelativeTime,
  truncate,
  generateId,
  delay,
}
