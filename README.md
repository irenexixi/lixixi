# 前端模板中心

一个基于 Vue 3 + Vite 构建的前端模板展示平台，帮助开发者快速选择和使用各种前端模板。

## 项目特点

- **现代化技术栈**：基于 Vue 3、Vite 和 Element Plus 构建
- **响应式设计**：适配各种屏幕尺寸的设备
- **美观的 UI**：精心设计的界面，包括随机渐变背景和动画效果
- **Markdown 支持**：使用 GitHub 风格的 Markdown 渲染模板详情
- **完整的模板展示**：包含模板预览、详情说明、源码链接和演示链接

## 页面介绍

### 首页 (Home)

首页展示了所有可用的前端模板，特点包括：

- 动态渐变背景的 Banner 区域，带有粒子动画效果
- 模板卡片以网格形式展示，每个卡片有随机的渐变背景色
- 卡片显示模板名称、简短描述和标签（如 NEW、HOT 等）
- 点击卡片可跳转到对应模板的详情页面

### 详情页 (Detail)

详情页展示了选定模板的详细信息，特点包括：

- 保持与首页卡片相同的渐变背景色，提供一致的视觉体验
- 左侧箭头返回按钮，方便导航回首页
- 使用 GitHub 风格的 Markdown 渲染模板详细说明
- 提供查看源码和演示的快捷链接

## 技术实现

- **状态传递**：使用 localStorage 在页面间传递渐变背景色信息
- **动态组件**：使用 Vue 3 的组件系统构建可复用的界面元素
- **Markdown 渲染**：使用 marked 库将 Markdown 文件转换为 HTML
- **路由管理**：使用 Vue Router 实现页面导航
- **UI 框架**：集成 Element Plus 提供丰富的 UI 组件
- **代码规范**：使用 ESLint 和 Prettier 确保代码质量和一致性

## 开发指南

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 代码检查与修复

```bash
# 检查代码
npm run lint

# 自动修复问题
npm run lint:fix
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 添加新模板

要添加新的模板，请在 `src/data/index.js` 文件中的 `templates` 数组中添加新的模板对象，格式如下：

```javascript
{
  name: "模板名称",
  description: "模板简短描述",
  markdown: "markdown文件名.md", // 放在 src/markdown 目录下
  gitRepo: "https://github.com/yourusername/repo",
  demoUrl: "https://demo-url.example.com",
  tag: "NEW" // 可选，显示在卡片上的标签
}
```

## 贡献指南

欢迎提交 Pull Request 或提出 Issue 来帮助改进这个项目。

## 许可证

[MIT](LICENSE)

## 联系我们

咪咕文化科技有限公司 大前端团队
