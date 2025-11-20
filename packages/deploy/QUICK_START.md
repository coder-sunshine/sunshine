# 快速开始

## 5 分钟快速上手

### 1️⃣ 安装

```bash
npm install -g @sunshine-monorepo/deploy
```

### 2️⃣ 配置

在项目根目录创建 `.env.local`：

```bash
touch .env.local
```

编辑 `.env.local`，填入你的信息：

```env
PRIVATE_KEY_PATH=/Users/your-name/.ssh/id_rsa
TARGET_DIR_PREFIX=/Users/your-name/Desktop/projects
```

### 3️⃣ 部署

```bash
deploy choice
```

选择项目，开始部署！

---

## 常见命令

| 命令 | 说明 |
|------|------|
| `deploy choice` | 交互式选择项目部署 |
| `deploy choice anshu_admin_uat` | 直接部署指定项目 |

---

## 环境变量

| 变量 | 说明 | 示例 |
|------|------|------|
| `PRIVATE_KEY_PATH` | SSH 私钥路径 | `/Users/john/.ssh/id_rsa` |
| `TARGET_DIR_PREFIX` | 项目目录前缀 | `/Users/john/Desktop/projects` |

---

## 遇到问题？

查看详细文档：
- 📖 [完整指南](./SETUP.md)
- 📋 [README](./README.md)

---

## 工作流程

```
选择项目 → 读取配置 → 打包 → 压缩 → 上传 → 解压 → 部署完成
```
