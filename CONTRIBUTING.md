# Contributing to Papers2Assistant

感谢您考虑为 Papers2Assistant 做出贡献！我们欢迎各种形式的贡献。

## 🤝 如何贡献

### 报告问题

如果您发现了 bug 或有任何建议：

1. 在 [Issues](https://github.com/yourusername/papers-auto-jump/issues) 中搜索是否已有相同问题
2. 如果没有，创建一个新的 issue，使用以下模板：

```
### Bug 报告模板

**描述**
简短描述问题是什么

**复现步骤**
1. 访问页面 '...'
2. 点击按钮 '....'
3. 滚动到 '....'
4. 看到错误

**预期行为**
应该发生什么

**实际行为**
实际发生了什么

**截图**
如果适用，添加截图来帮助解释问题

**环境**
- 操作系统: [e.g. Windows 11, macOS 14]
- 浏览器: [e.g. Chrome 120, Edge 120]
- 扩展版本: [e.g. 0.6]

**附加信息**
其他相关信息
```

### 提交代码更改

1. **Fork 本仓库**
   - 点击页面右上角的 Fork 按钮

2. **克隆您的 fork**
   ```bash
   git clone https://github.com/lclichen/papers-auto-jump.git
   ```

3. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **进行更改**
   - 编写代码
   - 添加测试（如果有）
   - 更新文档（如需要）

5. **提交更改**
   ```bash
   git add .
   git commit -m "Add some feature"
   ```

   提交消息应该：
   - 描述做了什么和为什么
   - 使用清晰的、有意义的消息
   - 例如："Add button drag-and-drop sorting"

6. **推送到分支**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **开启 Pull Request**
   - 访问您的 fork 页面
   - 点击 "New Pull Request"
   - 填写 PR 描述模板

## 📋 Pull Request 模板

```markdown
### 描述
简要描述此 PR 的更改内容

### 类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 代码重构
- [ ] 文档更新
- [ ] 性能优化
- [ ] 其他（请说明）

### 更改内容
- 列出此 PR 包含的所有更改

### 相关 Issue
关闭 #issue_number

### 测试
描述您如何测试这些更改：
- [ ] 手动测试
- [ ] 自动化测试

### 截图
如果适用，添加截图展示更改

### 检查清单
- [ ] 我的代码遵循此项目的代码风格
- [ ] 我已自我审查我的代码
- [ ] 我已对代码进行了注释（特别是在难以理解的区域）
- [ ] 我已更新了相应的文档
- [ ] 我的更改不会产生新的警告
- [ ] 我已在支持的平台（Chrome、Edge）上测试了更改
```

## 🎨 代码风格指南

### JavaScript

- 使用 2 空格缩进
- 使用驼峰命名法（camelCase）命名变量和函数
- 使用有意义的变量和函数名
- 函数名应该使用动词开头（例如：`getButtonConfigs`、`isValidUrl`）
- 为复杂逻辑添加注释

```javascript
// 好的示例
function isValidUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

// 避免这样
function check(u) {
  let a;
  // ...
}
```

### HTML

- 使用 2 空格缩进
- 使用双引号包裹属性值
- 为可访问性添加适当的标签

```html
<!-- 好的示例 -->
<input type="text" id="button-name" data-i18n="button_name" placeholder="例如：ModelScope">

<!-- 避免这样 -->
<input type=text id=name placeholder="xxx">
```

### 注释

- 为复杂函数添加 JSDoc 风格的注释
- 为难以理解的逻辑添加行内注释

```javascript
/**
 * 验证 URL 格式是否安全
 * @param {string} url - 要验证的 URL
 * @returns {boolean} URL 是否安全
 */
function isValidUrl(url) {
  // ...
}
```

## 🐛 调试

### 使用 Chrome 开发者工具

1. 打开扩展的 popup 页面进行调试：
   - 访问 `chrome://extensions/`
   - 找到 Papers2Assistant
   - 点击"检查视图"

2. 查看 Content Script 日志：
   - 打开论文页面
   - 打开开发者工具（F12）
   - 查看 Console 标签页

### 常见问题

**按钮没有显示**
- 检查是否在支持的论文页面上
- 查看浏览器控制台是否有错误
- 确认扩展已启用

**按钮无法点击**
- 检查是否有 JavaScript 错误
- 尝试禁用其他扩展看是否有冲突

**语言切换不工作**
- 清除浏览器缓存
- 检查存储权限

## 📧 联系我们

如有问题，请通过以下方式联系：

- 提交 [GitHub Issue](https://github.com/yourusername/papers-auto-jump/issues)
- 发送邮件至：your.email@example.com

---

再次感谢您的贡献！🎉
