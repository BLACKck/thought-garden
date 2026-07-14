# SVG 矢量图标库索引

> 所有图标统一规范：`viewBox="0 0 40 40"`（TabBar）或 `44×44`（功能图标），描边 `round cap/join`

## Tab Bar 图标（8 个）

| SVG 文件 | 用途 | 尺寸 | 颜色 |
|----------|------|------|------|
| `tab-square.svg` | 广场（未选中） | 40×40 | `#999999` |
| `tab-square-active.svg` | 广场（选中） | 40×40 | `#4A7C59` |
| `tab-chat.svg` | 对话（未选中） | 40×40 | `#999999` |
| `tab-chat-active.svg` | 对话（选中） | 40×40 | `#4A7C59` |
| `tab-journey.svg` | 旅程（未选中） | 40×40 | `#999999` |
| `tab-journey-active.svg` | 旅程（选中） | 40×40 | `#4A7C59` |
| `tab-growth.svg` | 成长（未选中） | 40×40 | `#999999` |
| `tab-growth-active.svg` | 成长（选中） | 40×40 | `#4A7C59` |
| `tab-mine.svg` | 我的（未选中） | 40×40 | `#999999` |
| `tab-mine-active.svg` | 我的（选中） | 40×40 | `#4A7C59` |

## 功能图标（8 个）

| SVG 文件 | 用途 | 尺寸 | 颜色 |
|----------|------|------|------|
| `icon-back.svg` | 返回箭头 | 44×44 | `#2C2C2C` |
| `icon-voice.svg` | 语音按钮（麦克风） | 44×44 | `#767676` |
| `icon-send.svg` | 发送按钮（纸飞机） | 44×44 | `#4A7C59` |
| `icon-close.svg` | 关闭按钮（×） | 44×44 | `#767676` |
| `icon-more.svg` | 更多（三点菜单） | 44×44 | `#767676` |
| `icon-share.svg` | 分享 | 44×44 | `#767676` |
| `icon-checkbox-unselected.svg` | 未选中勾选框 | 48×48 | `#CCCCCC` |
| `icon-checkbox-selected.svg` | 选中勾选框 | 48×48 | `#4A7C59` + 白色 ✓ |

## 装饰图标（3 个）

| SVG 文件 | 用途 | 尺寸 | 颜色 |
|----------|------|------|------|
| `icon-progress-ring.svg` | 疗愈进度环 | 120×120 | `#4A7C59` + `#E8E2D8` |
| `deco-insight-circle.svg` | 洞察卡片装饰圆环 | 200×160 | `#4A7C59` + `#E8E2D8` |
| `avatar-bg-accent.svg` | 通用头像底色（苔绿渐变） | 80×80 | 径向渐变 |

## 大师头像底色（6 个）

| SVG 文件 | 大师 | 渐变色系 |
|----------|------|---------|
| `avatar-bg-kahneman.svg` | 卡尼曼 | 蓝 `#DBEAFE → #BFDBFE` |
| `avatar-bg-auratus.svg` | 奥勒留 | 红 `#FEE2E2 → #FECACA` |
| `avatar-bg-rong.svg` | 荣格 | 橙 `#FEF3C7 → #FDE68A` |
| `avatar-bg-skiner.svg` | 斯金纳 | 绿 `#DCFCE7 → #BBF7D0` |
| `avatar-bg-james.svg` | 詹姆斯 | 紫 `#EDE9FE → #DDD6FE` |
| `avatar-bg-vearn.svg` | 薇恩 | 粉 `#FCE7F3 → #FBCFE8` |

---

## 前端使用方式

### 方式一：作为图片引用（推荐，兼容性最好）

```xml
<!-- WXML -->
<image src="/assets/icons/tab-square.png" class="tab-icon" />

<!-- 小程序会自动将 SVG 转为 PNG 使用，或在支持的平台直接引用 .svg -->
<image src="/assets/icons/tab-square.svg" class="tab-icon" />
```

### 方式二：iconFont（适合 TabBar）

在 `app.json` 中配置：
```json
{
  "tabBar": {
    "iconFontSrc": "assets/iconfont/tabbar.ttf"
  }
}
```

### 方式三：内联 SVG（适合功能图标）

```xml
<!-- WXML -->
<view class="icon-back">
  <svg viewBox="0 0 44 44" width="22" height="22">
    <path d="M24 14 L16 22 L24 30" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>
</view>
```

### 方式四：WXSS background-image

```css
.tab-square {
  width: 40rpx;
  height: 40rpx;
  background-image: url('/assets/icons/tab-square.svg');
  background-size: contain;
  background-repeat: no-repeat;
}

.tab-square.active {
  background-image: url('/assets/icons/tab-square-active.svg');
}
```

---

## 导出建议

| 用途 | 格式 | 倍率 | 说明 |
|------|------|------|------|
| TabBar | SVG + PNG | 2x (81×81px) | SVG 用于 iconFont，PNG 备用 |
| 功能图标 | SVG | 2x (48×48px) | 直接引用 SVG 或转为 PNG |
| 装饰图标 | SVG | 2x | 内联 SVG 或 background-image |
| 头像底色 | SVG | 2x (160×160px) | 径向渐变，SVG 最佳 |
