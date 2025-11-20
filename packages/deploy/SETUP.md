# @sunshine-monorepo/deploy 配置指南

## 同事使用步骤

### 第一步：安装工具

```bash
npm install -g @sunshine-monorepo/deploy
# 或使用 pnpm
pnpm add -g @sunshine-monorepo/deploy
```

### 第二步：创建配置文件

在你的项目根目录创建 `.env.local` 文件：

```bash
# macOS / Linux
touch ~/.env.local

# 或在项目目录中
touch .env.local
```

### 第三步：配置环境变量

编辑 `.env.local` 文件，根据你的本地环境填写：

```env
# 你的 SSH 私钥路径
PRIVATE_KEY_PATH=/Users/your-name/.ssh/id_rsa

# 你的项目目录前缀
TARGET_DIR_PREFIX=/Users/your-name/Desktop/projects
```

### 第四步：运行部署

```bash
# 进入项目目录
cd /path/to/your/project

# 运行部署命令
deploy choice

# 或直接指定项目
deploy choice anshu_admin_uat
```

## 环境变量说明

### PRIVATE_KEY_PATH

SSH 私钥的完整路径。

**获取方式：**

1. 确保你有 SSH 密钥对
   ```bash
   # 如果没有，生成一个
   ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa
   ```

2. 获取私钥路径
   ```bash
   # macOS / Linux
   echo ~/.ssh/id_rsa
   
   # Windows (Git Bash)
   echo ~/.ssh/id_rsa
   ```

3. 将公钥添加到服务器
   ```bash
   # 复制公钥内容
   cat ~/.ssh/id_rsa.pub
   
   # 登录服务器，添加到 ~/.ssh/authorized_keys
   ssh root@server-ip
   echo "your-public-key" >> ~/.ssh/authorized_keys
   ```

### TARGET_DIR_PREFIX

你的项目目录前缀。工具会根据项目配置自动拼接完整路径。

**示例：**

- 如果 `TARGET_DIR_PREFIX=/Users/john/Desktop/projects`
- 项目配置中 `targetDir` 为 `${targetDirPrefix}/anshu_admin/dist`
- 最终路径为 `/Users/john/Desktop/projects/anshu_admin/dist`

## 多人协作

### 场景：不同的开发者有不同的本地路径

**开发者 A:**
```env
PRIVATE_KEY_PATH=/Users/alice/.ssh/id_rsa
TARGET_DIR_PREFIX=/Users/alice/work/projects
```

**开发者 B:**
```env
PRIVATE_KEY_PATH=/Users/bob/.ssh/id_rsa
TARGET_DIR_PREFIX=/Users/bob/Desktop/projects
```

每个开发者在自己的 `.env.local` 中配置自己的路径即可。

## CI/CD 集成

在 CI/CD 环境中，通过环境变量设置：

```yaml
# GitHub Actions 示例
- name: Deploy
  env:
    PRIVATE_KEY_PATH: ${{ secrets.DEPLOY_PRIVATE_KEY_PATH }}
    TARGET_DIR_PREFIX: ${{ secrets.DEPLOY_TARGET_DIR_PREFIX }}
  run: deploy choice anshu_admin_pro
```

## 故障排除

### 问题 1：找不到 SSH 私钥

**错误信息：** `Error: ENOENT: no such file or directory`

**解决方案：**
1. 检查 `PRIVATE_KEY_PATH` 是否正确
2. 确保文件存在：`ls -la ~/.ssh/id_rsa`
3. 确保文件权限正确：`chmod 600 ~/.ssh/id_rsa`

### 问题 2：SSH 连接失败

**错误信息：** `Error: connect ECONNREFUSED`

**解决方案：**
1. 检查服务器 IP 和端口是否正确
2. 确保 SSH 密钥已添加到服务器
3. 测试 SSH 连接：`ssh -i ~/.ssh/id_rsa root@server-ip`

### 问题 3：权限拒绝

**错误信息：** `Permission denied`

**解决方案：**
1. 确保 SSH 密钥权限正确：`chmod 600 ~/.ssh/id_rsa`
2. 确保服务器上的目录权限允许写入
3. 确保 SSH 用户有足够权限

### 问题 4：找不到项目目录

**错误信息：** `Error: ENOENT: no such file or directory`

**解决方案：**
1. 检查 `TARGET_DIR_PREFIX` 是否正确
2. 确保项目目录存在
3. 检查路径是否有空格或特殊字符

## 安全建议

1. **不要提交 `.env.local` 到 git**
   - 已在 `.gitignore` 中配置
   - 确保你的私钥永远不会被上传

2. **保护你的 SSH 私钥**
   - 设置正确的文件权限：`chmod 600 ~/.ssh/id_rsa`
   - 不要分享你的私钥
   - 定期更换密钥

3. **使用强密码**
   - 如果 SSH 密钥有密码，使用强密码
   - 考虑使用 SSH Agent 管理密钥

## 更多帮助

如有问题，请查看：
- 项目 README：`README.md`
- 源代码：`src/config/index.ts`
- 提交 Issue 或联系维护者
