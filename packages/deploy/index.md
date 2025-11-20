# @sunshine-monorepo/deploy 文档索引

## 📚 文档导航

### 🚀 快速开始
- **[QUICK_START.md](./QUICK_START.md)** - 5 分钟快速上手指南
  - 安装、配置、部署三步走
  - 常用命令速查表

### 📖 详细文档
- **[README.md](./README.md)** - 完整项目文档
  - 功能介绍
  - 工作流程
  - 常见问题

- **[SETUP.md](./SETUP.md)** - 详细配置指南
  - 同事使用步骤
  - 环境变量说明
  - 多人协作方案
  - 故障排除

### 📦 发布指南
- **[PUBLISH.md](./PUBLISH.md)** - NPM 发布步骤
  - 发布前检查清单
  - 版本管理
  - 常见问题

---

## 🎯 使用场景

### 我是新用户，想快速上手
→ 阅读 [QUICK_START.md](./QUICK_START.md)

### 我需要详细的配置说明
→ 阅读 [SETUP.md](./SETUP.md)

### 我想了解工具的完整功能
→ 阅读 [README.md](./README.md)

### 我想发布这个工具到 NPM
→ 阅读 [PUBLISH.md](./PUBLISH.md)

---

## 🔑 关键概念

### 环境变量

工具需要两个环境变量：

| 变量 | 说明 |
|------|------|
| `PRIVATE_KEY_PATH` | SSH 私钥路径 |
| `TARGET_DIR_PREFIX` | 项目目录前缀 |

### 配置文件

创建 `.env.local` 文件存储环境变量：

```env
PRIVATE_KEY_PATH=/Users/your-name/.ssh/id_rsa
TARGET_DIR_PREFIX=/Users/your-name/Desktop/projects
```

### 工作流程

```
选择项目 → 读取配置 → 打包 → 压缩 → 上传 → 解压 → 完成
```

---

## 💡 最佳实践

### 1. 安全性
- ✅ 使用 `.env.local` 存储敏感信息
- ✅ 确保 `.env.local` 在 `.gitignore` 中
- ✅ 保护你的 SSH 私钥

### 2. 多人协作
- ✅ 每个开发者使用自己的 `.env.local`
- ✅ 提供 `.env.example` 作为模板
- ✅ 在文档中明确说明配置步骤

### 3. CI/CD 集成
- ✅ 使用环境变量而不是硬编码
- ✅ 在 CI/CD 系统中安全地存储敏感信息
- ✅ 测试部署流程

---

## 📞 获取帮助

### 常见问题
查看各文档中的 "常见问题" 部分

### 故障排除
参考 [SETUP.md](./SETUP.md) 中的 "故障排除" 部分

### 提交反馈
- 提交 Issue
- 联系维护者
- 查看源代码 `src/config/index.ts`

---

## 📋 文件清单

```
packages/deploy/
├── README.md              # 完整文档
├── QUICK_START.md         # 快速开始
├── SETUP.md               # 详细配置
├── PUBLISH.md             # 发布指南
├── .env.example           # 环境变量模板
├── .gitignore             # Git 忽略配置
├── package.json           # 项目配置
├── src/
│   ├── config/index.ts    # 项目配置
│   ├── commands/          # 命令实现
│   └── ...
├── bin/
│   └── index.js           # CLI 入口
└── dist/                  # 构建产物
```

---

## 🔄 更新日志

### v1.0.0
- ✨ 初始版本发布
- 🎯 支持交互式项目选择
- 🔐 支持环境变量配置
- 📦 自动化打包、压缩、上传、解压

---

## 📄 许可证

ISC

---

**最后更新**: 2024-11-19
