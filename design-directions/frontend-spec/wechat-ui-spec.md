# 思想者花园 — 微信小程序前端开发 UI 规范

> **设计方向**：Direction 1 禅意留白（Zen Minimalism）
> **产品形态**：微信小程序（原生 WXML/WXSS/JS）
> **主色调**：苔绿 `#4A7C59`
> **基准**：750rpx = 屏幕宽度（1rpx = 屏幕宽度 / 750）

---

## 一、微信小程序基础规范

### 1.1 屏幕适配

| 概念 | 规则 |
|------|------|
| **设计稿基准** | 以 iPhone 12 / 13（390px 物理像素）为基准，750rpx = 屏幕宽度 |
| **rpx 换算** | `px → rpx = px / 设计稿宽度(390) * 750`；实际开发中直接将设计稿 px ÷ 2 得到 rpx |
| **安全区域** | 使用 `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` 处理刘海屏和底部横条 |
| **最小字号** | 正文不小于 `24rpx`（对应 12px），推荐 `26rpx ~ 28rpx`（13~14px） |
| **最小触控目标** | 所有可点击元素 ≥ `88rpx × 88rpx`（44px × 44px） |

### 1.2 系统字体（WeChat 内置）

微信小程序使用系统默认字体，**不需要引入外部字体文件**：

| 平台 | 无衬线（正文/标题） | 等宽（代码/数字） |
|------|---------------------|-------------------|
| **iOS** | 苹方-简 (`PingFang SC`) | - |
| **Android** | 微软雅黑 (`Microsoft YaHei`) | - |
| **HarmonyOS** | HarmonyOS Sans | - |

```css
/* app.wxss — 全局字体 */
page {
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx; /* 14px 基准 */
  color: var(--text);
  background-color: var(--bg);
  -webkit-font-smoothing: antialiased;
}
```

### 1.3 全局 app.wxss 骨架

```css
/* app.wxss */
page {
  --bg: #F7F3EE;
  --surface: #FFFFFF;
  --text: #2C2C2C;
  --text-secondary: #767676;
  --text-tertiary: #999999;
  --accent: #4A7C59;
  --accent-light: #E8F0E4;
  --accent-dark: #3A6347;
  --border: #E8E2D8;
  --radius: 24rpx;       /* 12px */
  --radius-full: 999rpx;
  --shadow-card: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  --shadow-elevated: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  color: var(--text);
  background-color: var(--bg);
  line-height: 1.6;
}

page, .page {
  box-sizing: border-box;
  padding: 0;
  width: 750rpx;
}
```

---

## 二、设计 Tokens

### 2.1 颜色 Tokens

```css
/* tokens/colors.wxss */

/* --- 背景色 --- */
--color-bg-primary:      #F7F3EE;  /* 页面底色：暖米白 */
--color-bg-surface:      #FFFFFF;  /* 卡片表面：纯白 */
--color-bg-subtle:       #F9F7F4;  /* 微妙背景：浅米灰 */
--color-bg-accent-light: #E8F0E4;  /* 强调色浅色背景 */

/* --- 文字色 --- */
--color-text-primary:    #2C2C2C;  /* 主要文字 */
--color-text-secondary:  #767676;  /* 次要文字 */
--color-text-tertiary:   #999999;  /* 提示文字 */
--color-text-inverse:    #FFFFFF;  /* 深色背景上的文字 */
--color-text-accent:     #4A7C59;  /* 强调色文字 */

/* --- 强调色 --- */
--color-accent:          #4A7C59;  /* 苔绿：品牌主色 */
--color-accent-hover:    #3A6347;  /* 悬停/激活态加深 */
--color-accent-light:    #E8F0E4;  /* 强调色浅色背景 */

/* --- 边框色 --- */
--color-border:          #E8E2D8;  /* 默认边框 */
--color-border-strong:   #D0CABB;  /* 强调边框 */

/* --- 功能色 --- */
--color-success:         #16A34A;  /* 成功 */
--color-warning:         #D97706;  /* 警告 */
--color-error:           #DC2626;  /* 错误 */
--color-info:            #2563EB;  /* 信息 */

/* --- 大师个人色（用于头像/标识） --- */
--color-master-kahneman: #2563EB;  /* 卡尼曼：蓝 */
--color-master-auratus:  #DC2626;  /* 奥勒留：红 */
--color-master-rong:     #D97706;  /* 荣格：橙 */
--color-master-skiner:   #16A34A;  /* 斯金纳：绿 */
--color-master-james:    #7C3AED;  /* 詹姆斯：紫 */
--color-master-vearn:    #EC4899;  /* 薇恩：粉 */
```

### 2.2 圆角 Tokens

```css
/* tokens/radius.wxss */
--radius-sm:     8rpx;   /* 小按钮、标签、徽章 */
--radius-md:     16rpx;  /* 输入框、小卡片 */
--radius-lg:     24rpx;  /* 卡片、弹窗（默认） */
--radius-xl:     32rpx;  /* 大卡片、容器 */
--radius-full:   999rpx; /* 圆形头像、胶囊按钮 */
```

### 2.3 阴影 Tokens

```css
/* tokens/shadow.wxss */
--shadow-flat:       0 1rpx 4rpx rgba(0, 0, 0, 0.03);
--shadow-card:       0 2rpx 12rpx rgba(0, 0, 0, 0.04);
--shadow-elevated:   0 8rpx 24rpx rgba(0, 0, 0, 0.08);
--shadow-floating:   0 16rpx 40rpx rgba(0, 0, 0, 0.12);
--shadow-button:     0 4rpx 12rpx rgba(74, 124, 89, 0.25);  /* 强调色按钮 */
```

### 2.4 字号 Tokens

```css
/* tokens/typography.wxss */
/* 移动端字号范围：24rpx ~ 72rpx（12px ~ 36px） */

--font-size-xs:     22rpx;   /* 11px — 辅助文字、标签 */
--font-size-sm:     24rpx;   /* 12px — 次要信息、时间戳 */
--font-size-base:   28rpx;   /* 14px — 正文（全局基准） */
--font-size-md:     32rpx;   /* 16px — 副标题、卡片标题 */
--font-size-lg:     36rpx;   /* 18px — 模块标题 */
--font-size-xl:     44rpx;   /* 22px — 页面标题 */
--font-size-2xl:    56rpx;   /* 28px — 大标题 */
--font-size-3xl:    72rpx;   /* 36px — 英雄区标题 */

/* 字重 */
--font-weight-regular:   400;
--font-weight-medium:    500;
--font-weight-semibold:  600;
--font-weight-bold:      700;

/* 行高 */
--line-height-tight:     1.3;   /* 标题 */
--line-height-normal:    1.6;   /* 正文 */
--line-height-relaxed:   1.8;   /* 长段落 */
```

### 2.5 间距 Tokens

```css
/* tokens/spacing.wxss */
/* 基于 8px 基准缩放，小程序中用 16rpx = 8px 作为最小单位 */

--space-xs:   8rpx;    /* 4px */
--space-sm:   16rpx;   /* 8px */
--space-md:   24rpx;   /* 12px */
--space-base: 32rpx;   /* 16px（默认间距单位） */
--space-lg:   48rpx;   /* 24px */
--space-xl:   64rpx;   /* 32px */
--space-2xl:  96rpx;   /* 48px */
--space-3xl:  128rpx;  /* 64px */
```

---

## 三、字号规范（移动端适配）

| 层级 | 名称 | rpx | px | 字重 | 行高 | 使用场景 |
|------|------|-----|----|------|------|---------|
| H1 | 英雄区标题 | 72rpx | 36px | 700 | 1.2 | 首页欢迎语大标题 |
| H2 | 页面标题 | 44rpx | 22px | 700 | 1.3 | 模块标题 |
| H3 | 卡片标题 | 36rpx | 18px | 600 | 1.4 | 卡片/列表项标题 |
| Body L | 正文大 | 32rpx | 16px | 400 | 1.6 | 段落正文 |
| Body M | 正文中 | 28rpx | 14px | 400 | 1.6 | 标准正文（全局基准） |
| Body S | 正文小 | 24rpx | 12px | 400 | 1.5 | 辅助说明、时间戳 |
| Caption | 标注 | 22rpx | 11px | 400 | 1.4 | 标签、徽章、底部提示 |

**移动端注意事项**：
- 正文不低于 `28rpx`（14px），确保可读性
- 单行文字不超过 `600rpx`（300px ≈ 50个汉字），超出换行或截断
- 截断使用 `overflow: hidden; white-space: nowrap; text-overflow: ellipsis;`

---

## 四、间距规范

| Token | rpx | px | 使用场景 |
|-------|-----|----|---------|
| xs | 8rpx | 4px | 紧凑元素间（徽章内边距） |
| sm | 16rpx | 8px | 图标与文字间距、行间距 |
| md | 24rpx | 12px | 卡片内边距、元素间 |
| base | 32rpx | 16px | 模块间距、段落间距（默认） |
| lg | 48rpx | 24px | 大区块间距 |
| xl | 64rpx | 32px | 页面段间距 |
| 2xl | 96rpx | 48px | 页面级间距 |

**内边距惯例**：
- 卡片：`padding: 32rpx`（16px）
- 按钮：`padding: 0 48rpx`（左右 24px）
- 列表项：`padding: 24rpx 32rpx`
- 页面：`padding: 32rpx`（左右上下）

---

## 五、组件规范

### 5.1 按钮

```css
/* 主按钮 — 苔绿实心 */
.btn-primary {
  height: 88rpx;                    /* 44px 最小触控 */
  line-height: 88rpx;
  font-size: 32rpx;                 /* 16px */
  font-weight: 600;
  color: #FFFFFF;
  background-color: #4A7C59;
  border-radius: 44rpx;             /* 胶囊形 */
  box-shadow: 0 8rpx 24rpx rgba(74, 124, 89, 0.3);
  text-align: center;
}

.btn-primary:active {
  background-color: #3A6347;        /* 按下加深 */
  transform: scale(0.98);
}

/* 次按钮 — 描边 */
.btn-secondary {
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  font-weight: 600;
  color: #4A7C59;
  background-color: #FFFFFF;
  border: 2rpx solid #4A7C59;
  border-radius: 44rpx;
  text-align: center;
}

.btn-secondary:active {
  background-color: #E8F0E4;
  transform: scale(0.98);
}

/* 文字按钮 */
.btn-text {
  height: 64rpx;
  line-height: 64rpx;
  font-size: 28rpx;
  color: #4A7C59;
  background: transparent;
}
```

### 5.2 卡片

```css
.card {
  background: #FFFFFF;
  border-radius: 24rpx;             /* 12px */
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  padding: 32rpx;                   /* 16px */
  border: 1rpx solid #E8E2D8;
}

/* 悬浮卡片（弹窗/浮层） */
.card-elevated {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}
```

### 5.3 输入框

```css
.input {
  height: 88rpx;                    /* 44px 触控高度 */
  padding: 0 24rpx;                 /* 12px 左右 */
  font-size: 28rpx;                 /* 14px */
  background: #FFFFFF;
  border: 2rpx solid #E8E2D8;
  border-radius: 16rpx;             /* 8px */
  box-sizing: border-box;
}

.input:focus {
  border-color: #4A7C59;
  box-shadow: 0 0 0 4rpx rgba(74, 124, 89, 0.1);
}

.input::placeholder {
  color: #999999;
  font-size: 28rpx;
}
```

### 5.4 大师选择卡片（含 Checkbox）

```css
/* 未选中 */
.master-card {
  display: flex;
  align-items: center;
  gap: 24rpx;                       /* 12px */
  padding: 24rpx 28rpx;             /* 12px 14px */
  background: #FFFFFF;
  border: 4rpx solid #E8E2D8;       /* 2px border */
  border-radius: 24rpx;             /* 12px */
}

/* 选中 */
.master-card.selected {
  border-color: var(--master-color); /* 跟随大师色 */
  background: var(--master-color-light); /* 同色系浅色 */
}

.master-checkbox {
  width: 48rpx;                     /* 24px */
  height: 48rpx;
  border-radius: 50%;
  border: 4rpx solid var(--master-color); /* 2px */
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.master-card.selected .master-checkbox {
  background: var(--master-color);
  border-color: var(--master-color);
}

.master-checkbox .checkmark {
  font-size: 26rpx;                 /* 约 13px */
  color: #FFFFFF;
  font-weight: 700;
  line-height: 1;
}

.master-avatar {
  width: 80rpx;                     /* 40px */
  height: 80rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.master-info {
  flex: 1;
  min-width: 0;                     /* 防止文字溢出 */
}

.master-name {
  font-size: 28rpx;                 /* 14px */
  font-weight: 600;
  color: #2C2C2C;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.master-desc {
  font-size: 22rpx;                 /* 11px */
  color: #767676;
}

.master-specialty {
  font-size: 22rpx;                 /* 11px */
  font-weight: 500;
  color: var(--master-color);
  white-space: nowrap;
}
```

### 5.5 Tab Bar 导航

```css
/* 微信原生 TabBar 配置（app.json） */
{
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#4A7C59",
    "backgroundColor": "#FFFFFF",
    "borderStyle": "white",
    "list": [
      { "pagePath": "pages/square/index", "text": "广场", "iconPath": "assets/tab-square.png", "selectedIconPath": "assets/tab-square-active.png" },
      { "pagePath": "pages/chat/index", "text": "对话", "iconPath": "assets/tab-chat.png", "selectedIconPath": "assets/tab-chat-active.png" },
      { "pagePath": "pages/journey/index", "text": "旅程", "iconPath": "assets/tab-journey.png", "selectedIconPath": "assets/tab-journey-active.png" },
      { "pagePath": "pages/growth/index", "text": "成长", "iconPath": "assets/tab-growth.png", "selectedIconPath": "assets/tab-growth-active.png" },
      { "pagePath": "pages/mine/index", "text": "我的", "iconPath": "assets/tab-mine.png", "selectedIconPath": "assets/tab-mine-active.png" }
    ]
  }
}
```

**TabBar 图标规范**：
- 尺寸：81rpx × 81rpx（40.5px × 40.5px），建议导出 81px × 81px PNG
- 或采用 SVG 图标（微信 2024 起支持 tabBar iconFont）
- 未选中：灰色 `#999999`
- 选中：苔绿 `#4A7C59`

### 5.6 标签 / 徽章

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4rpx 16rpx;             /* [2px, 8px] */
  font-size: 20rpx;                 /* 10px */
  font-weight: 500;
  border-radius: 12rpx;             /* 6px */
  line-height: 1;
}

.badge-accent {
  background: #E8F0E4;
  color: #4A7C59;
}

.badge-success {
  background: #DCFCE7;
  color: #16A34A;
}

.badge-warning {
  background: #FEF3C7;
  color: #D97706;
}

.badge-error {
  background: #FEE2E2;
  color: #DC2626;
}
```

### 5.7 分割线

```css
.divider {
  height: 1rpx;                    /* 0.5px */
  background-color: #E8E2D8;
  width: 100%;
}

/* 带间距的分隔 */
.divider-spaced {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 24rpx;
}

.divider-spaced::before,
.divider-spaced::after {
  content: '';
  flex: 1;
  height: 1rpx;
  background-color: #E8E2D8;
}
```

---

## 六、页面布局规范

### 6.1 页面结构

```
┌─────────────────────┐
│  Status Bar         │  env(safe-area-inset-top)
│  (约 44-54rpx)      │
├─────────────────────┤
│  Navigation Bar     │  44px / 88rpx（自定义导航栏）
├─────────────────────┤
│  Page Content       │
│  padding: 32rpx     │  左右 16px
│                     │  上下根据设计
├─────────────────────┤
│  TabBar             │  50px / 100rpx + env(safe-area-inset-bottom)
└─────────────────────┘
```

### 6.2 安全区域处理

```css
/* app.wxss */
.page {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: 32rpx;
  padding-right: 32rpx;
}

/* 自定义导航栏 */
.custom-navbar {
  height: calc(88rpx + env(safe-area-inset-top));
  padding-top: env(safe-area-inset-top);
  padding-bottom: 16rpx;
}

/* TabBar 底部 */
.tabbar-wrapper {
  padding-bottom: env(safe-area-inset-bottom);
}
```

### 6.3 页面背景色惯例

| 页面类型 | 背景色 | 说明 |
|---------|--------|------|
| 主页面（广场/对话/旅程/成长/我的） | `--bg-primary` #F7F3EE | 暖米白底色 |
| 卡片/弹窗容器 | `--surface` #FFFFFF | 纯白卡片 |
| 输入页/表单页 | `--bg-primary` #F7F3EE | 与主页面一致 |
| 弹窗蒙层 | `rgba(0, 0, 0, 0.4)` | 半透明黑 |

---

## 七、动效规范

| 场景 | 持续时间 | 缓动函数 | 说明 |
|------|---------|---------|------|
| 页面切换 | 300ms | `ease-out` | 左右滑入/退出 |
| 卡片弹出 | 250ms | `ease-out` | scale(0.95) → scale(1) |
| 按钮按下 | 100ms | `ease-in` | scale(0.98) 反馈 |
| 按钮释放 | 150ms | `ease-out` | 恢复原状 |
| 下拉刷新 | 无 | — | 使用微信原生 |
| 上拉加载 | 无 | — | 淡入骨架屏 |

```css
/* 通用过渡 */
.transition-fast {
  transition: all 150ms ease-out;
}

.transition-normal {
  transition: all 250ms ease-out;
}

.transition-slow {
  transition: all 300ms ease-out;
}
```

---

## 八、SVG 图标规范

### 8.1 图标使用方式

**方式一：图片形式**（兼容性好，推荐）
```
assets/icons/
  ├── tab-square.wxs        ← TabBar 图标 40×40px
  ├── tab-chat.wxs
  ├── tab-journey.wxs
  ├── tab-growth.wxs
  ├── tab-mine.wxs
  ├── tab-square-active.wxs
  ├── ...（选中态）
  ├── icon-back.wxs         ← 页面内图标 44×44px
  ├── icon-voice.wxs
  ├── icon-send.wxs
  └── icon-checkbox-.wxs    ← 选择框状态
```

**方式二：iconFont**（微信客户端 7.0+ 支持）
```javascript
// app.json tabBar 中配置 iconFont
"tabBar": {
  "centerStyle": "#4A7C59",
  "iconFontSrc": "assets/iconfont.ttf"
}
```

### 8.2 图标尺寸规范

| 用途 | rpx | px | 导出尺寸 |
|------|-----|----|---------|
| TabBar | 81rpx | 40.5px | 81×81px（2x） |
| 页面内功能图标 | 44-48rpx | 22-24px | 48×48px（2x） |
| 按钮内图标 | 32-36rpx | 16-18px | 36×36px（2x） |
| 装饰性小图标 | 24-28rpx | 12-14px | 28×28px（2x） |

### 8.3 图标描边规范

| 规格 | 描边宽度 | 适用场景 |
|------|---------|---------|
| 细线体 | 1.5px | 页面内功能图标 |
| 标准体 | 2px | 按钮图标、TabBar |
| 粗体 | 2.5px | 强调操作图标 |

所有图标使用统一的 **stroke-linecap="round"** 和 **stroke-linejoin="round"**。

---

## 九、色板完整映射（大师个人色）

| 大师 | 个人色 | 浅色背景 | 头像底色 |
|------|--------|---------|---------|
| 卡尼曼 | `#2563EB` | `#DBEAFE` | `#E3F0FD` |
| 奥勒留 | `#DC2626` | `#FEE2E2` | `#FDE8E8` |
| 荣格 | `#D97706` | `#FEF3C7` | `#FDEBD4` |
| 斯金纳 | `#16A34A` | `#DCFCE7` | `#E8F5E9` |
| 詹姆斯 | `#7C3AED` | `#EDE9FE` | `#EDE7F6` |
| 薇恩 | `#EC4899` | `#FCE7F3` | `#FDF2F8` |

---

## 十、WXSS 工具类

### 10.1 文本截断

```css
.text-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.text-ellipsis-multi {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

### 10.2 Flex 布局

```css
.flex { display: flex; }
.flex-center { display: flex; align-items: center; justify-content: center; }
.flex-between { display: flex; align-items: center; justify-content: space-between; }
.flex-wrap { flex-wrap: wrap; }
.flex-1 { flex: 1; min-width: 0; }
.flex-col { flex-direction: column; }
```

### 10.3 可见性

```css
.hidden { display: none !important; }
.block { display: block; }
.inline-block { display: inline-block; }
```

---

## 十一、开发 Checklist

### 视觉一致性
- [ ] 所有颜色使用 CSS 变量（`var(--color-accent)`），禁止硬编码 hex
- [ ] 所有字号使用 Tokens（`--font-size-base` 等）
- [ ] 所有间距使用 Tokens（`--space-base` 等）
- [ ] 所有圆角使用 Tokens（`--radius-lg` 等）
- [ ] 同一页面内不使用两套以上的圆角/间距体系

### 移动端适配
- [ ] 所有触控目标 ≥ 88rpx × 88rpx
- [ ] 正文字号 ≥ 24rpx
- [ ] 长文本使用 `text-overflow: ellipsis` 截断
- [ ] 安全区域已处理（刘海屏 + 底部横条）
- [ ] 在 iPhone 和 Android 真机上各测试一遍

### 性能
- [ ] 图片使用 WebP 格式（微信支持）
- [ ] 大图使用懒加载（`lazy-load` 属性）
- [ ] 长列表使用 `wx:key` 虚拟滚动
- [ ] 避免在 `setData` 中传递过大数据

### 无障碍
- [ ] 所有图标按钮设置 `aria-label`（微信中用 `hover-class` 提供视觉反馈）
- [ ] 表单输入框使用 `<label>` 关联
- [ ] 功能色不仅依赖颜色（添加图标/文字说明）
