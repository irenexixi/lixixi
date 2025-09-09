# Frontend Three - Vue3 + Three.js 3D Web 应用模板

一个基于 Vue3、Three.js 和 TresJS 构建的现代化 3D Web 应用开发模板，提供了丰富的 3D 场景演示和开箱即用的开发环境。

<img src="/webtemplate/home/img/three.jpg" alt="3D场景" />

## ✨ 特性

- 🎯 **Vue3 + TypeScript** - 现代化的前端开发体验
- 🎨 **Three.js + TresJS** - 强大的 3D 图形渲染能力
- 🎮 **丰富的演示组件** - 包含材质、模型、动画、阴影等多种 3D 效果
- 🛠️ **完整的开发工具链** - ESLint、Prettier、Vue DevTools
- 📱 **响应式设计** - 适配不同屏幕尺寸
- ⚡ **Vite 构建** - 快速的开发和构建体验

## 🎪 演示功能

- **基础 3D 场景** - 基本的 3D 几何体展示
- **材质渲染** - 纹理和材质效果演示
- **3D 模型加载** - 外部 3D 模型导入和展示
- **动画系统** - 3D 对象动画效果
- **轨道控制** - 交互式相机控制
- **阴影效果** - 真实感光影渲染

## 🚀 快速开始

### 环境要求

- Node.js >= 20.19.0 或 >= 22.12.0（建议使用 nvm 管理）
- npm >= 10.9.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📦 技术栈

- **前端框架**: Vue 3.5+
- **3D 引擎**: Three.js 0.179+
- **Vue 3D 库**: TresJS 4.3+
- **状态管理**: Pinia 3.0+
- **路由**: Vue Router 4.5+
- **构建工具**: Vite 7.0+
- **类型检查**: TypeScript 5.8+
- **代码规范**: ESLint + Prettier

## 📁 项目结构

```
src/
├── components/
│   ├── demo/              # 3D 演示组件
│   │   ├── DemoShow.vue           # 基础场景
│   │   ├── DemoShowTexture.vue    # 材质演示
│   │   ├── DemoShowModel.vue      # 模型加载
│   │   ├── DemoShowAnimation.vue  # 动画演示
│   │   ├── DemoShowOrbitControl.vue # 轨道控制
│   │   └── DemoShowShadow.vue     # 阴影效果
│   └── router/             # 路由组件
├── router/                 # 路由配置
├── stores/                 # 状态管理
├── style/                  # 样式文件
├── views/                  # 页面组件
└── typings/                # 类型定义
```

## 🛠️ 开发脚本

```bash
# 开发模式
npm run dev

# 类型检查
npm run type-check

# 代码检查和修复
npm run lint

# 代码格式化
npm run format

# 构建项目
npm run build

# 预览构建结果
npm run preview
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个模板！

## 📄 许可证

本项目采用 MIT 许可证。
