# 发布到 NPM 指南

## 发布前检查清单

- [ ] 更新版本号在 `package.json`
- [ ] 更新 `CHANGELOG.md`（如果有）
- [ ] 运行 `pnpm build` 确保构建成功
- [ ] 运行测试（如果有）
- [ ] 确保 `.env.local` 在 `.gitignore` 中
- [ ] 确保所有文档已更新

## 发布步骤

### 1. 构建项目

```bash
cd packages/deploy
pnpm build
```

### 2. 验证构建产物

```bash
# 检查 dist 目录是否生成
ls -la dist/

# 检查 bin 目录是否存在
ls -la bin/
```

### 3. 登录 NPM

```bash
npm login
# 输入用户名、密码和邮箱
```

### 4. 发布

```bash
# 发布到 npm
npm publish

# 或使用 pnpm
pnpm publish
```

### 5. 验证发布

```bash
# 检查包是否已发布
npm view @sunshine/deploy

# 安装验证
npm install -g @sunshine/deploy
deploy choice
```

## 版本管理

遵循 [Semantic Versioning](https://semver.org/)：

- **MAJOR**: 不兼容的 API 更改
- **MINOR**: 向后兼容的新功能
- **PATCH**: 向后兼容的 bug 修复

示例：`1.0.0` → `1.1.0` → `1.1.1`

## 更新版本

```bash
# 自动更新 patch 版本
npm version patch

# 自动更新 minor 版本
npm version minor

# 自动更新 major 版本
npm version major

# 手动设置版本
npm version 1.2.3
```

## 发布后

### 通知同事

发送消息告知同事新版本已发布：

```
@sunshine/deploy 已发布到 npm！

版本: 1.0.0
安装: npm install -g @sunshine/deploy
文档: https://npm.im/@sunshine/deploy

快速开始:
1. npm install -g @sunshine/deploy
2. 创建 .env.local 文件
3. 运行 deploy choice
```

### 更新项目文档

在主项目 README 中添加使用说明。

## 常见问题

### Q: 如何撤销已发布的版本？

A: 使用 `npm unpublish` 命令（仅在发布 72 小时内可用）

```bash
npm unpublish @sunshine/deploy@1.0.0
```

### Q: 如何发布测试版本？

A: 使用 `--tag` 参数

```bash
npm publish --tag beta
```

### Q: 如何更新已发布的版本？

A: 不能直接更新，需要发布新版本。更新版本号后重新发布。

## 私有 NPM 仓库

如果使用私有仓库，配置 `.npmrc`：

```
registry=https://your-private-registry.com
//your-private-registry.com/:_authToken=YOUR_TOKEN
```

## 相关链接

- [NPM 官方文档](https://docs.npmjs.com/)
- [Semantic Versioning](https://semver.org/)
- [NPM CLI 命令](https://docs.npmjs.com/cli/v8/commands)
