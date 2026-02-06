# Papers2Assistant

<div align="center">

![Chrome 扩展版本](https://img.shields.io/badge/Chrome%20Extension-0.7-brightgreen)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange)
![许可证](https://img.shields.io/badge/License-MIT-blue)
![语言](https://img.shields.io/badge/JavaScript-F7DF1E)

**一款强大的浏览器扩展，帮助您从 arXiv 和 HuggingFace 论文页面一键跳转到各种论文阅读助手平台。**

[English](README.md) | [功能特性](#功能特性) | [安装方法](#安装方法) | [使用说明](#使用说明) | [贡献指南](#贡献指南)

</div>

## 📸 截图

| 主界面 | 按钮管理 |
|--------------|------------------|
| ![界面](screenshots/interface.png) | ![管理](screenshots/management.png) |

> **注意**：截图待添加。请截图您的扩展界面并更新上方的图片路径。

## ✨ 功能特性

- 🚀 **一键导航**：快速从论文页面跳转到您喜欢的阅读平台
- 🎯 **多平台支持**：支持 arXiv、HuggingFace 等多个平台
- ⚙️ **自定义按钮**：添加、编辑或删除自定义跳转按钮
- 🎨 **视觉定制**：自定义按钮颜色、Logo 和名称
- 🌍 **双语界面**：完整的中英文支持
- 🔒 **安全可靠**：内容安全策略、输入验证和 XSS 防护
- 💾 **跨设备同步**：通过 Chrome 存储同步设置

## 🌐 支持的目标平台

扩展预配置了以下平台：

| 平台 | 模板示例 |
|----------|------------------|
| [ModelScope](https://modelscope.cn) | `https://modelscope.cn/papers/{id}` |
| [PaperScope](https://paperscope.ai) | `https://paperscope.ai/hf/{id}` |
| [alphaXiv](https://www.alphaxiv.org) | `https://www.alphaxiv.org/abs/{id}` |

**支持的论文来源**：
- arXiv (https://arxiv.org/abs/*)
- HuggingFace (https://huggingface.co/papers/*)
- HF Mirror (https://hf-mirror.com/papers/*)

## 📦 安装方法

### 从 Chrome 应用商店安装[暂未上架]

1. 访问 Chrome 应用商店（链接待添加）
2. 点击"添加至 Chrome"
3. 完成！

### 手动安装（开发版本）

1. 克隆或下载此仓库
   ```bash
   git clone https://github.com/lclichen/papers-auto-jump.git
   cd papers-auto-jump
   ```

2. 打开 Chrome/Edge 浏览器，访问 `chrome://extensions/`

3. 在右上角启用"开发者模式"

4. 点击"加载已解压的扩展程序"，选择 `papers-auto-jump` 目录

5. 扩展安装完成，可以使用！

## 🚀 使用说明

### 基本使用

1. **访问论文页面**
   - 访问任何 arXiv 论文页面（例如 https://arxiv.org/abs/2106.12345）
   - 或访问 HuggingFace 论文页面

2. **查看跳转按钮**
   - 在论文标题上方，您会看到跳转按钮
   - 点击任何按钮即可跳转到对应平台

### 管理自定义按钮

1. 点击浏览器工具栏中的扩展图标
2. 在弹出界面中：
   - **添加按钮**：填写表单并点击"添加按钮"
   - **编辑按钮**：点击任何按钮的"编辑"进行修改
   - **删除按钮**：点击"删除"移除按钮

3. **按钮配置字段**：
   - **按钮名称**：按钮上显示的文本（例如："Semantic Scholar"）
   - **目标网址模板**：URL 模式，使用 `{id}` 作为论文 ID 的占位符
     - 例如：`https://www.semanticscholar.org/paper/{id}`
   - **Logo URL**（可选）：按钮图标的 URL
   - **按钮颜色**：使用颜色选择器或输入十六进制/RGB 值

### 语言切换

- 使用右上角的语言选择器在中英文之间切换
- 您的选择会自动保存

## 🛠️ 开发指南

### 项目结构

```
papers-auto-jump/
├── manifest.json              # 扩展配置文件
├── popup.html                 # 弹出界面 HTML
├── popup.js                   # 弹出界面逻辑和管理
├── content.js                 # 内容脚本（注入到论文页面）
├── assets/
│   └── icons/
│       └── icon-v2.png        # 扩展图标
└── _locales/
    ├── en/
    │   └── messages.json      # 英文翻译
    └── zh_CN/
        └── messages.json      # 中文翻译
```

### 核心技术

- **Manifest V3**：最新的 Chrome 扩展标准
- **Chrome Storage API**：用于同步用户设置
- **Content Scripts**：用于向网页注入按钮
- **国际化 (i18n)**：多语言支持

### 从源码构建

无需构建过程！这是一个原生 JavaScript 扩展。

### 运行测试

```bash
# 目前需要手动测试
# 自动化测试计划在未来的版本中推出
```

## 🤝 贡献指南

欢迎贡献！以下是如何提供帮助的方式：

1. **报告错误**：使用错误报告模板提交 issue
2. **建议功能**：分享您的改进想法
3. **提交 Pull Request**：Fork 仓库，进行修改，然后提交 PR

### 开发设置

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码风格

- 遵循现有的代码风格
- 使用有意义的变量和函数名
- 为复杂逻辑添加注释
- 确保所有用户输入都经过清理（参见 `sanitizeInput()` 函数）

## 📝 开源协议

本项目采用 MIT 协议开源 - 详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- 感谢所有提供公开 API 的论文平台
- 感谢开源社区提供的各种浏览器扩展示例

## 📧 联系方式

- **作者**：离离沐雪
- **邮箱**：mar@mail.ustc.edu.cn
- **问题反馈**：[GitHub Issues](https://github.com/lclichen/papers-auto-jump/issues)

## 🗺️ 发展路线图

- [ ] 支持更多论文平台（OpenReview、Semantic Scholar 等）
- [ ] 添加按钮拖拽排序功能
- [ ] 导入/导出按钮配置
- [ ] 使用统计功能
- [ ] 深色模式支持
- [ ] 键盘快捷键

## 📊 更新日志

### 版本 0.7（当前版本）
- ✅ 首次发布
- ✅ 支持 arXiv 和 HuggingFace
- ✅ 自定义按钮管理
- ✅ 双语界面（中文/英文）
- ✅ 内容安全策略
- ✅ 输入验证和 XSS 防护

---

<div align="center">

**为研究社区用 ❤️ 制作**

[⬆ 返回顶部](#papers2assistant)

</div>
