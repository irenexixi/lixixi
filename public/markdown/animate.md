# 前端动画效果模板库

一个基于 Vue 3 + Vite 构建的前端动画效果展示和模板库项目，集成了多种常用的动画效果，为前端开发提供丰富的动画解决方案。

<img src="/webtemplate/home/img/animate.jpg" alt="前端动画效果模板库"/>

## 🚀 项目特性

- **Vue 3 + Vite**: 使用最新的 Vue 3 框架和 Vite 构建工具，提供快速的开发体验
- **Animate.css 集成**: 集成了流行的 Animate.css 动画库，提供丰富的CSS动画效果
- **Anime.js 支持**: 集成 Anime.js 库，支持更复杂的JavaScript动画
- **Element Plus UI**: 使用 Element Plus 组件库，提供美观的用户界面
- **响应式设计**: 支持多种屏幕尺寸的响应式布局

## 📦 技术栈

- **前端框架**: Vue 3.5.18
- **构建工具**: Vite 7.1.2
- **路由管理**: Vue Router 4.5.1
- **UI组件库**: Element Plus 2.10.7
- **动画库**:
  - Animate.css 4.1.1
  - Anime.js 4.1.3
- **样式预处理**: Less 4.4.0

## 🎨 功能模块

### 1. Animate.css 文字效果

- 基于 Animate.css 的文字动画效果演示
- 包含多种动画类型：bounce、flash、pulse、rubberBand、shake等
- 实时切换动画效果，直观展示动画表现

### 2. 烟花动画

- 基于 Canvas 实现的烟花爆炸效果
- 支持自定义颜色和爆炸参数

### 3. 彩带动画

- 基于 Canvas 实现的彩带飘落动画
- 适用于庆祝场景和节日效果

### 4. 弹幕动画（规划中）

- 模拟视频弹幕的滚动效果
- 支持自定义弹幕内容和样式

### 5. 边框流光动画（规划中）

- 炫酷的边框流光效果
- 支持自定义颜色和流光速度

## 🛠️ 安装与使用

### 环境要求

- Node.js >= 16.0.0
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 开发模式

```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 预览生产版本

```bash
npm run preview
# 或
yarn preview
```

## 📁 项目结构

```
frontend-animate/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 公共组件
│   │   └── Footer.vue     # 页脚组件
│   ├── views/             # 页面组件
│   │   ├── Home.vue       # 首页
│   │   ├── About.vue      # 关于页面
│   │   └── TextAnimation.vue # 文字动画演示页
│   ├── router/            # 路由配置
│   ├── assets/            # 资源文件
│   ├── App.vue           # 根组件
│   ├── main.js           # 入口文件
│   └── style.css         # 全局样式
├── package.json          # 项目配置
├── vite.config.js        # Vite 配置
└── README.md            # 项目说明
```

## 🎯 使用示例

### 基本的 Animate.css 动画使用

```vue
<template>
  <h1 class="animate__animated animate__bounce">Hello World!</h1>
</template>

<script setup>
import 'animate.css';
</script>
```

### 动态切换动画效果

```vue
<template>
  <div>
    <h1 :class="animationClass">动画文字</h1>
    <button @click="changeAnimation">切换动画</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const animationClass = ref('animate__animated animate__bounce');

const changeAnimation = () => {
  animationClass.value = 'animate__animated animate__pulse';
};
</script>
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进项目！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👥 开发团队

© 咪咕文化科技有限公司 大前端团队

---

如果这个项目对你有帮助，请给它一个 ⭐️！
