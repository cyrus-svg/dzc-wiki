# Dzc's Wiki

一个现代化的个人 Wiki 系统，使用 Next.js + TypeScript + Tailwind CSS 构建。

## 功能特点

- ✨ **苹果风格设计** - 简洁优雅的界面
- 📝 **Markdown 写作** - 本地文件 + Web 编辑器
- 🏷️ **标签分类** - 灵活的文章分类系统
- 🔍 **全文搜索** - 快速定位内容
- 🌙 **深色模式** - 明暗主题切换
- 📱 **响应式设计** - 支持各种设备

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 使用说明

### 创建文章

1. **Web 编辑器**: 访问 `/wiki/new` 页面
2. **本地文件**: 在 `content/wiki/` 目录下创建 `.mdx` 文件

### 文章格式

```markdown
---
title: "文章标题"
date: "2024-01-01"
description: "文章描述"
tags: ["标签1", "标签2"]
---

# 文章内容

这里写正文...
```

### 目录结构

```
├── app/                 # Next.js 页面
├── components/          # React 组件
│   ├── layout/         # 布局组件
│   └── wiki/           # Wiki 相关组件
├── content/
│   └── wiki/           # Markdown 文章
├── lib/                # 工具函数
└── styles/             # 样式文件
```

## 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 技术栈

- [Next.js 14](https://nextjs.org/) - React 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架
- [MDX](https://mdxjs.com/) - Markdown + React
- [gray-matter](https://github.com/jonschlinkert/gray-matter) - Frontmatter 解析

## 许可证

MIT