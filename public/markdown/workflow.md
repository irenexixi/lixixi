# 工作流编排画布 Demo

一个基于 React + AntV X6 的可视化工作流编排系统，支持拖拽式节点编辑、流程验证和任务执行。

<img src="/webtemplate/home/img/workflow.jpg" alt="工作流画布截图"/>

## 🚀 功能特性

### 核心功能

- **可视化编排**：拖拽式节点创建，支持多种节点类型
- **流程验证**：智能检测工作流完整性和合规性
- **节点配置**：丰富的节点参数配置界面
- **实时预览**：所见即所得的流程设计体验
- **历史任务**：支持从历史任务中选择和复用

### 支持的节点类型

#### 程序节点

- **Shell 节点** 🖥️ - 执行 Shell 脚本
- **Python 节点** 🐍 - 执行 Python 代码
- **PromQL 节点** 📊 - 执行 Prometheus 查询
- **本地文件节点** 📁 - 处理本地文件
- **远程抓取节点** ☁️ - 远程数据获取

#### 控制节点

- **分支节点** 🔧 - 流程分支控制
- **汇聚节点** 🔗 - 分支汇聚合并
- **结束节点** 🏁 - 流程结束标记

### 流程验证规则

1. **端口连接检查** - 确保所有节点端口都有连接
2. **结束节点检查** - 工作流必须包含结束节点
3. **程序节点检查** - 至少需要一个程序节点
4. **配置完整性** - 所有程序节点必须保存详情配置
5. **分支匹配检查** - 分支节点和汇聚节点必须成对出现

## 🛠️ 技术栈

### 前端框架

- **React 18** - 用户界面构建
- **TypeScript** - 类型安全的 JavaScript
- **Vite** - 快速构建工具

### 图形引擎

- **AntV X6** - 图编辑引擎
- **AntV XFlow** - 图应用框架
- **AntV Layout** - 图布局算法

### UI 组件

- **Ant Design 4** - 企业级 UI 设计语言
- **Less** - CSS 预处理器

### 工具库

- **Dagre** - 有向图布局
- **UUID** - 唯一标识符生成
- **Day.js** - 日期时间处理
- **React Router** - 路由管理

## 📦 安装与运行

### 环境要求

- Node.js >= 16
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:8080

### 构建生产版本

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

### 预览构建结果

```bash
npm run preview
```

## 🎯 使用指南

### 基本操作

1. **选择业务系统** - 首先选择作业所属的业务系统
2. **拖拽节点** - 从左侧面板拖拽节点到画布
3. **连接节点** - 通过端口连接节点形成流程
4. **配置节点** - 双击节点进行详细配置
5. **验证流程** - 系统自动验证流程完整性
6. **保存流程** - 验证通过后保存工作流

### 快捷键

- **Ctrl+C** - 复制选中节点
- **Ctrl+V** - 粘贴节点
- **Delete** - 删除选中节点
- **Ctrl+Z** - 撤销操作
- **Ctrl+Y** - 重做操作

### 节点配置

每种程序节点都有专门的配置表单：

- **基础配置**：节点名称、描述等
- **执行策略**：重试次数、超时设置等
- **全局变量**：环境变量配置
- **操作日志**：日志级别和输出配置

## 📁 项目结构

```
src/
├── pages/
│   └── ConductorWorkflowGraph/
│       ├── components/
│       │   ├── ConfigForm/          # 配置表单组件
│       │   ├── NodeForm/            # 节点表单组件
│       │   ├── AppContext.tsx       # 全局状态管理
│       │   ├── DndPanel.tsx         # 拖拽面板
│       │   ├── HandlerArea.tsx      # 操作区域
│       │   ├── NodeClick.tsx        # 节点点击处理
│       │   ├── nodes.tsx            # 节点定义
│       │   ├── ports.tsx            # 端口定义
│       │   ├── edges.tsx            # 边定义
│       │   └── types.ts             # 类型定义
│       └── index.tsx                # 主组件
├── App.tsx                          # 应用入口
└── main.tsx                         # 程序入口
```

## 🔧 开发说明

### 添加新节点类型

1. 在 `nodes.tsx` 中定义节点样式
2. 在 `ports.tsx` 中定义端口配置
3. 在 `DndPanel.tsx` 中添加拖拽项
4. 在 `NodeForm/` 目录下创建配置表单

### 自定义验证规则

在 `HandlerArea.tsx` 的 `validateWorkflow` 函数中添加新的验证逻辑。

### 样式定制

项目使用 Less 预处理器，主要样式文件在 `components/index.less`。

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [AntV X6](https://x6.antv.vision/) - 强大的图编辑引擎
- [Ant Design](https://ant.design/) - 优秀的 React UI 库
- [React](https://reactjs.org/) - 用于构建用户界面的 JavaScript 库
