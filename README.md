# 个人资料页面 (Personal Profile Page)

一个现代化、响应式的个人资料页面，使用 React + TypeScript + Tailwind CSS 构建。

## 功能特性

- 响应式设计，支持移动端和桌面端
- 个人信息展示（头像、姓名、职位、简介）
- 技能展示（带进度条）
- 工作经验时间线
- 项目展示卡片
- 教育背景
- 联系方式
- 社交媒体链接
- 美观的渐变色设计

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **Vite** - 构建工具

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看页面。

### 构建生产版本

```bash
npm run build
```

构建后的文件将生成在 `dist` 目录中。

### 预览生产版本

```bash
npm run preview
```

## 自定义内容

你可以在 `src/App.tsx` 文件中修改以下内容：

1. **个人信息**：修改姓名、职位、简介等
2. **技能**：在 Skills 部分添加或修改技能及熟练度
3. **工作经验**：添加你的工作经历
4. **项目展示**：展示你的项目
5. **教育背景**：添加教育经历
6. **联系方式**：更新你的联系信息
7. **社交链接**：更新 GitHub、LinkedIn 等链接

## 项目结构

```
.
├── src/
│   ├── App.tsx          # 主要组件
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.js   # Tailwind CSS 配置
├── vite.config.ts       # Vite 配置
└── README.md           # 项目文档
```

## 自定义样式

项目使用 Tailwind CSS，你可以：

1. 在 `tailwind.config.js` 中自定义主题
2. 在组件中直接使用 Tailwind 类名
3. 在 `src/index.css` 中添加自定义 CSS

## 部署

可以将构建后的 `dist` 目录部署到以下平台：

- Vercel
- Netlify
- GitHub Pages
- 任何静态网站托管服务

## License

MIT
