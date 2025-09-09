# 📚 文档站点 (VitePress)

本项目使用 VitePress 构建组件库文档站点，提供了完整的组件使用指南和 API 文档。

<img src="/webtemplate/home/img/docs.jpg" alt="文档站点"/>

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## ⚙️ VitePress 配置

**配置文件**: `docs/.vitepress/config.mjs`

```javascript
export default {
  title: 'MG-Admin 组件库',
  description: '基于 Vue 3 + Element Plus 的企业级组件库',
  base: '/webtemplate/mgadmin/docs/',  // 部署路径前缀
  outDir: '../dist',
  themeConfig: {
    nav: [...],      // 顶部导航配置
    sidebar: [...]   // 侧边栏配置
  }
}
```

## 📁 目录结构

```
docs/
├── .vitepress/
│   └── config.mjs          # VitePress 配置文件
├── components/             # 组件文档目录
│   ├── layout/            # 布局组件文档
│   ├── data/              # 数据展示组件文档
│   ├── form/              # 表单组件文档
│   ├── navigation/        # 导航组件文档
│   ├── feedback/          # 反馈组件文档
│   ├── tools/             # 工具组件文档
│   └── advanced/          # 高级组件文档
├── index.md               # 首页
├── overview.md            # 组件概览
└── getting-started.md     # 快速开始
```

## 📝 文档编写规范

**Markdown 文件结构**:

```markdown
# 组件名称

组件描述和使用场景介绍。

## 基础用法

基本使用示例和代码演示。

## 属性

| 属性名 | 说明 | 类型 | 默认值 |
| ------ | ---- | ---- | ------ |
| prop1  | 描述 | type | value  |

## 事件

| 事件名 | 说明 | 参数 |
| ------ | ---- | ---- |
| event1 | 描述 | args |

## 插槽

| 插槽名 | 说明 | 参数 |
| ------ | ---- | ---- |
| slot1  | 描述 | args |
```

## 🌐 部署配置

**访问路径**: `https://[domain]/webtemplate/mgadmin/docs/`

**Nginx 配置示例**:

```nginx
location /webtemplate/mgadmin/docs/ {
    alias /path/to/docs/dist/;
    try_files $uri $uri/ /webtemplate/mgadmin/docs/index.html;
    index index.html;
}
```

## 🔧 自定义主题

VitePress 支持主题自定义，可以通过以下方式扩展：

```javascript
// docs/.vitepress/theme/index.js
import DefaultTheme from 'vitepress/theme';
import './custom.css';

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    // 注册全局组件
  },
};
```

## 📊 特性支持

- ✅ **热重载**: 开发时自动刷新
- ✅ **代码高亮**: 支持多种语言语法高亮
- ✅ **响应式设计**: 移动端友好
- ✅ **搜索功能**: 内置全文搜索
- ✅ **多语言**: 支持国际化配置
- ✅ **SEO 优化**: 静态生成，搜索引擎友好
