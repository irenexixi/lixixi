# 基于Vue3和MG-Admin的企业级后台管理系统

## 项目简介

这是一个基于 Vue 3 + MG-Admin 组件库构建的现代化企业级后台管理系统。采用最新的前端技术栈，提供完整的后台管理解决方案，包含Dashboard数据展示、系统管理、表单页面、列表管理等核心功能模块。

<img src="/webtemplate/home/img/admin.jpg" alt="后台管理系统"/>

## 技术栈

- **前端框架**: Vue 3.x (Composition API)
- **UI组件库**: MG-Admin + Element Plus
- **构建工具**: Vite
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **HTTP客户端**: Axios
- **代码规范**: ESLint + Prettier
- **CSS预处理器**: Sass/SCSS
- **图标库**: MG-Admin Icons
- **图表库**: ECharts 5.x

## 核心功能模块

### 🏠 Dashboard 仪表盘

- ✅ **工作台** - 数据概览、快捷操作面板
- ✅ **分析页** - 数据统计图表、业务分析
- ✅ **监控页** - 实时监控、系统状态展示

### 🔧 系统管理

- ✅ **用户管理** - 用户信息维护、状态管理
- ✅ **角色管理** - 角色权限分配、权限控制
- ✅ **菜单管理** - 动态菜单配置、路由管理

### 📝 表单页面

- ✅ **表单构建** - 动态表单生成、表单验证
- ✅ **高级表单** - 复杂表单场景、多步骤表单

### 📋 列表页面

- ✅ **基础列表** - 标准CRUD操作、数据展示
- ✅ **复杂列表** - 高级筛选、批量操作
- ✅ **卡片列表** - 卡片式数据展示
- ✅ **左树右表** - 树形结构与表格结合
- ✅ **项目列表** - 项目管理、状态跟踪

### 🚫 异常页面

- ✅ **403** - 权限不足提示
- ✅ **404** - 页面未找到
- ✅ **500** - 服务器错误

### 👤 个人中心

- ✅ **我的资料** - 个人信息管理、头像上传
- ✅ **安全设置** - 密码修改、安全配置

### 🧩 扩展组件

- ✅ **拖拽排序** - 可拖拽列表组件
- ✅ **地图组件** - 地理位置展示
- ✅ **视频播放** - 多媒体播放器
- ✅ **Markdown编辑器** - 富文本编辑

## 项目结构

```
frontend-admin/
├── public/                 # 静态资源
│   ├── mock/              # Mock数据文件
│   ├── images/            # 图片资源
│   └── json/              # JSON配置文件
├── src/
│   ├── api/               # API接口定义
│   ├── assets/            # 静态资源文件
│   ├── components/        # 公共组件
│   ├── config/            # 配置文件
│   ├── i18n/              # 国际化配置
│   ├── layout/            # 布局组件
│   ├── router/            # 路由配置
│   ├── store/             # 状态管理(Pinia)
│   ├── styles/            # 样式文件
│   ├── utils/             # 工具函数
│   ├── vendor/            # 第三方组件库
│   │   └── mg-admin/      # MG-Admin组件库
│   ├── views/             # 页面组件
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── package.json           # 依赖配置
├── vite.config.ts         # Vite配置
└── README.md              # 项目说明
```

## MG-Admin 组件库

### 📦 组件库简介

MG-Admin 是一个基于 Vue 3 + Element Plus 的企业级组件库，提供了丰富的业务组件和工具函数，专为后台管理系统设计。

**位置**: `src/vendor/mg-admin/`

### 🎨 核心组件分类

#### 布局组件

- **mg-admin-layout** - 管理后台布局框架
- **mg-page** - 页面容器组件
- **mg-card** - 卡片容器组件
- **mg-drawer** - 抽屉组件
- **mg-modal** - 模态框组件

#### 数据展示

- **mg-table** - 高级表格组件
- **mg-data-table** - 数据表格组件
- **mg-virtual-table** - 虚拟滚动表格
- **mg-pro-table** - 专业表格组件
- **mg-tree-table** - 树形表格

#### 表单组件

- **mg-pro-form** - 专业表单组件
- **mg-pro-form-builder** - 表单构建器
- **mg-select** - 高级选择器
- **mg-cascader** - 级联选择器
- **mg-tree-select** - 树形选择器
- **mg-upload-list** - 文件上传列表

#### 导航组件

- **mg-menus** - 菜单组件
- **mg-breadcrumb** - 面包屑导航
- **mg-tabs** - 标签页组件
- **mg-steps** - 步骤条组件
- **mg-pagination** - 分页组件

#### 反馈组件

- **mg-alert** - 警告提示
- **mg-loading** - 加载状态
- **mg-popover** - 气泡卡片
- **mg-popconfirm** - 气泡确认框
- **mg-tooltip** - 文字提示

#### 工具组件

- **mg-icon** - 图标组件
- **mg-copyable** - 可复制文本
- **mg-ellipsis** - 文本省略
- **mg-count-up** - 数字动画
- **mg-qr-code** - 二维码生成
- **mg-bar-code** - 条形码生成

#### 高级组件

- **mg-cropper** - 图片裁剪器
- **mg-file-list** - 文件列表
- **mg-map-picker** - 地图选择器
- **mg-xg-player** - 视频播放器
- **mg-viewer** - 图片查看器
- **mg-watermark** - 水印组件

### 🔧 使用方式

```typescript
// 全量引入
import MgAdmin from '@/vendor/mg-admin';
app.use(MgAdmin);

// 按需引入
import { MgTable, MgForm } from '@/vendor/mg-admin';
```

### 🎯 特色功能

- **TypeScript 支持** - 完整的类型定义
- **主题定制** - 支持主题色彩定制
- **国际化** - 内置多语言支持
- **响应式设计** - 适配各种屏幕尺寸
- **高性能** - 虚拟滚动、懒加载等优化
- **易于扩展** - 组件化设计，便于二次开发

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0 或 pnpm >= 7.0.0

### 安装依赖

```bash
# 推荐使用 pnpm
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 启动开发服务器

```bash
# 启动开发服务器 (默认端口: 5175)
pnpm dev

# 或指定端口
pnpm dev --port 3000
```

### 构建生产版本

```bash
# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

### 代码检查和格式化

```bash
# ESLint 检查
pnpm lint

# 自动修复 ESLint 问题
pnpm lint:fix

# Prettier 格式化
pnpm format
```

## 页面展示

### 主要页面

- **工作台**: 数据概览、快捷操作、最新动态
- **用户管理**: 用户列表、角色管理、权限分配
- **系统管理**: 菜单管理、字典管理、参数设置
- **数据分析**: 图表展示、报表统计
- **个人中心**: 个人信息、安全设置

### 组件库

- **表格组件**: 支持排序、筛选、分页
- **表单组件**: 动态表单、表单验证
- **图表组件**: 柱状图、折线图、饼图等
- **上传组件**: 文件上传、图片上传
- **编辑器**: 富文本编辑器

## 配置说明

### 环境变量

创建 `.env.local` 文件配置环境变量：

```env
# API基础地址
VITE_API_BASE_URL=http://localhost:3000/api

# 应用标题
VITE_APP_TITLE=企业级后台管理系统

# 是否开启Mock
VITE_USE_MOCK=true
```

### 主题配置

在 `src/styles/variables.scss` 中自定义主题色彩：

```scss
// 主色调
$primary-color: #409eff;
$success-color: #67c23a;
$warning-color: #e6a23c;
$danger-color: #f56c6c;
$info-color: #909399;
```

## 🚀 部署说明

### 生产环境部署

1. **构建项目**

```bash
# 安装依赖
pnpm install

# 构建生产版本
pnpm build

# 构建完成后，dist目录包含所有静态文件
```

2. **服务器部署**

```bash
# 将dist目录上传到服务器
scp -r dist/* user@server:/var/www/html/

# 或使用rsync
rsync -av dist/ user@server:/var/www/html/
```

### Nginx配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    # 处理Vue Router的history模式
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API代理
    location /api {
        proxy_pass http://backend-server;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### Docker部署

**Dockerfile:**

```dockerfile
# 构建阶段
FROM node:18-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# 生产阶段
FROM nginx:alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml:**

```yaml
version: '3.8'
services:
  frontend-admin:
    build: .
    ports:
      - '80:80'
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

**构建和运行：**

```bash
# 构建镜像
docker build -t frontend-admin .

# 运行容器
docker run -d -p 80:80 --name frontend-admin frontend-admin

# 或使用docker-compose
docker-compose up -d
```

## 开发指南

### 📁 目录说明

- `src/api/` - API接口定义和Mock数据映射
- `src/components/` - 公共组件和业务组件
- `src/config/` - 项目配置文件
- `src/i18n/` - 国际化语言包
- `src/layout/` - 页面布局组件
- `src/router/` - 路由配置和权限控制
- `src/store/` - Pinia状态管理
- `src/utils/` - 工具函数和公共方法
- `src/vendor/` - 第三方组件库
- `src/views/` - 页面视图组件
- `public/mock/` - Mock数据文件

### 🔧 开发规范

#### 代码风格

- 使用 **ESLint** + **Prettier** 进行代码检查和格式化
- 遵循 **Vue 3 Composition API** 开发规范
- 使用 **TypeScript** 进行类型约束
- 组件命名使用 **PascalCase**（如：`UserList.vue`）
- 文件命名使用 **kebab-case**（如：`user-list.vue`）
- 常量命名使用 **UPPER_SNAKE_CASE**

#### 组件开发

```vue
<template>
  <div class="component-name">
    <!-- 模板内容 -->
  </div>
</template>

<script setup lang="ts">
// 导入依赖
import { ref, computed, onMounted } from 'vue';
import type { ComponentProps } from './types';

// 定义Props
interface Props {
  title: string;
  data?: any[];
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
});

// 定义Emits
const emit = defineEmits<{
  change: [value: string];
}>();

// 响应式数据
const loading = ref(false);

// 计算属性
const computedValue = computed(() => {
  return props.data.length;
});

// 生命周期
onMounted(() => {
  // 初始化逻辑
});
</script>

<style scoped>
.component-name {
  /* 样式定义 */
}
</style>
```

#### API接口

```typescript
// src/api/modules/user.ts
import { request } from '@/utils/request';
import type { UserInfo, UserListParams } from './types';

// 获取用户列表
export const getUserList = (params: UserListParams) => {
  return request<UserInfo[]>({
    url: '/user/list',
    method: 'GET',
    params,
  });
};
```

#### 状态管理

```typescript
// src/store/modules/user.ts
import { defineStore } from 'pinia';
import { getUserInfo } from '@/api/user';

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null);

  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info;
  };

  const fetchUserInfo = async () => {
    try {
      const data = await getUserInfo();
      setUserInfo(data);
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };

  return {
    userInfo,
    setUserInfo,
    fetchUserInfo,
  };
});
```

### 🔄 Git提交规范

采用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```bash
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**提交类型说明：**

- `feat`: 新功能 (feature)
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响代码运行）
- `refactor`: 代码重构（既不是新增功能，也不是修复bug）
- `perf`: 性能优化
- `test`: 测试相关
- `build`: 构建系统或外部依赖项的更改
- `ci`: CI配置文件和脚本的更改
- `chore`: 其他不修改src或test文件的更改
- `revert`: 回滚之前的提交

**示例：**

```bash
feat(dashboard): 添加用户统计图表组件
fix(api): 修复登录接口返回数据格式问题
docs(readme): 更新项目部署说明
style(components): 统一组件代码格式
```

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 参考资源

- [Vue 3 官方文档](https://vuejs.org/)
- [Element Plus 官方文档](https://element-plus.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [Pinia 官方文档](https://pinia.vuejs.org/)

### 🔧 环境变量配置

在项目根目录创建环境变量文件：

**.env.development** (开发环境)

```bash
# 开发环境配置
VITE_APP_TITLE=MG Admin 开发环境
VITE_APP_BASE_API=/api
VITE_APP_MOCK_ENABLE=true
VITE_APP_BASE_URL=http://localhost:5175
```

**.env.production** (生产环境)

```bash
# 生产环境配置
VITE_APP_TITLE=MG Admin
VITE_APP_BASE_API=https://api.yourdomain.com
VITE_APP_MOCK_ENABLE=false
VITE_APP_BASE_URL=https://yourdomain.com
```

## ❓ 常见问题

### Q: 如何添加新的页面？

A:

1. 在 `src/views/` 下创建页面组件
2. 在 `src/router/modules/` 下添加路由配置
3. 在后台管理中配置菜单权限

### Q: 如何自定义主题？

A:

1. 修改 `src/styles/variables.scss` 中的CSS变量
2. 在 `src/config/theme.ts` 中配置主题色彩
3. 重启开发服务器查看效果

### Q: Mock数据不生效怎么办？

A:

1. 检查 `src/api/mock-api-map.ts` 中是否正确配置了API映射
2. 确认 `public/mock/` 目录下存在对应的JSON文件
3. 检查环境变量 `VITE_APP_MOCK_ENABLE` 是否为 `true`

### Q: 如何替换Element Plus组件为MG组件？

A:

1. 导入MG组件：`import { MgTable } from '@/vendor/mg-admin'`
2. 替换模板中的组件标签：`<el-table>` → `<mg-table>`
3. 调整组件属性和事件（参考MG组件文档）

### Q: 如何处理权限控制？

A:

1. 在路由配置中添加 `meta.roles` 字段
2. 使用 `v-permission` 指令控制按钮权限
3. 在组件中使用 `usePermission()` 钩子判断权限

## 🤝 贡献指南

我们欢迎所有形式的贡献，包括但不限于：

- 🐛 报告Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🔧 提交代码修复
- ⭐ 为项目点星

### 贡献流程

1. **Fork** 本仓库
2. **Clone** 你的Fork到本地
3. **创建** 新的功能分支 (`git checkout -b feature/amazing-feature`)
4. **提交** 你的修改 (`git commit -m 'feat: add amazing feature'`)
5. **推送** 到分支 (`git push origin feature/amazing-feature`)
6. **创建** Pull Request

### 开发规范

- 遵循现有的代码风格
- 添加适当的注释和文档
- 确保所有测试通过
- 提交前运行 `pnpm lint` 检查代码

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源协议，详情请查看 [LICENSE](LICENSE) 文件。

## 🙏 致谢

感谢以下开源项目的支持：

- [Vue.js](https://vuejs.org/) - 渐进式JavaScript框架
- [Element Plus](https://element-plus.org/) - Vue 3组件库
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [TypeScript](https://www.typescriptlang.org/) - JavaScript的超集
- [Pinia](https://pinia.vuejs.org/) - Vue状态管理库
- [Vue Router](https://router.vuejs.org/) - Vue.js官方路由

---

<div align="center">
  <p>如果这个项目对你有帮助，请给我们一个 ⭐️</p>
  <p>Made with ❤️ by MG Team</p>
</div>

---

**注**: 本项目仅供学习和参考使用，商业使用请遵循相关开源协议。
