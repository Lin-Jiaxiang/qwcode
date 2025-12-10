# CRM Platform

一个基于Vue3、TypeScript和Ant Design的现代化CRM管理系统前端。

## 项目概述

这是一个纯前端CRM（客户关系管理）平台，采用现代Web技术栈构建，旨在提供直观易用的客户管理界面。

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **UI库**: Ant Design Vue
- **路由**: Vue Router
- **状态管理**: Pinia
- **构建工具**: Vite
- **包管理器**: npm

## 功能模块

### 1. 仪表盘 (Dashboard)
- 销售数据概览
- 关键指标展示
- 数据可视化图表
- 最近活动记录

### 2. 客户管理 (Customers)
- 客户信息查看、添加、编辑、删除
- 客户分类和标签
- 客户详情页面
- 客户交互历史

### 3. 潜在客户 (Leads)
- 潜在客户录入
- 潜在客户状态跟踪
- 转化管理
- 潜在客户分配

### 4. 交易管理 (Deals)
- 交易流程跟踪
- 交易阶段管理
- 交易金额统计
- 交易历史记录

### 5. 报表分析 (Reports)
- 销售报表
- 客户分析
- 交易趋势
- 自定义报表

## 项目结构

```
crm-platform/
├── public/
├── src/
│   ├── assets/           # 静态资源
│   ├── components/       # 公共组件
│   │   ├── Sidebar.vue   # 侧边栏组件
│   │   └── Header.vue    # 头部组件
│   ├── views/            # 页面视图
│   │   ├── Dashboard.vue # 仪表盘页面
│   │   ├── Customers.vue # 客户管理页面
│   │   ├── Leads.vue     # 潜在客户页面
│   │   ├── Deals.vue     # 交易管理页面
│   │   └── Reports.vue   # 报表页面
│   ├── router/           # 路由配置
│   ├── store/            # 状态管理
│   ├── styles/           # 样式文件
│   ├── types/            # TypeScript类型定义
│   ├── utils/            # 工具函数
│   ├── App.vue           # 根组件
│   └── main.ts           # 入口文件
├── package.json          # 项目配置
└── README.md             # 项目说明
```

## 安装与运行

1. 确保已安装 Node.js (v16 或更高版本) 和 npm

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npm run dev
```

4. 构建生产版本
```bash
npm run build
```

5. 预览生产构建
```bash
npm run preview
```

## 开发规范

- 代码风格：遵循 ESLint 和 Prettier 配置
- 组件命名：使用 PascalCase 命名法
- 文件命名：组件文件使用 .vue 扩展名
- 类型定义：所有 API 接口和数据结构使用 TypeScript 接口定义

## 环境要求

- Node.js: >=16.0.0
- npm: >=8.0.0

## 部署

构建后的文件位于 `dist/` 目录，可部署到任何静态文件服务器。

## 许可证

MIT License