项目说明文档

  项目概览
  Papers 跳转助手 (Papers2Assistant) - 一款浏览器扩展,用于从 arXiv 和 HuggingFace 论文页面一键跳转到各种论文阅读助手站点。

  基本信息
   - 版本: 0.6
   - Manifest 版本: 3
   - 默认语言: 中文 (zh_CN)
   - 支持语言: 中文、英文

  功能特性
   1. 论文页面跳转
      - 在 arXiv 论文页面自动插入跳转按钮
      - 支持 HuggingFace 论文页面 (hf-mirror.com, hf.co, huggingface.co)
      - 一键跳转到其他论文阅读平台

   2. 自定义按钮管理
      - 用户可添加自定义跳转按钮
      - 支持设置按钮名称、目标URL模板、Logo和颜色
      - 支持编辑和删除已有按钮
      - 实时预览按钮效果

   3. 多语言支持
      - 支持中文和英文界面切换
      - 所有界面元素均可本地化

  技术架构

  文件结构
   papers-auto-jump/
   ├── manifest.json              # 扩展配置文件
   ├── popup.html                 # 弹出界面HTML
   ├── popup.js                   # 弹出界面逻辑
   ├── content.js                 # 内容脚本(注入到目标页面)
   ├── icon.png                   # 扩展图标
   ├── assets/
   │   └── icons/
   │       └── icon-v2.png        # 各尺寸图标
   └── _locales/
       ├── en/
       │   └── messages.json      # 英文翻译
       └── zh_CN/
           └── messages.json      # 中文翻译

  核心组件

  1. manifest.json
   - 定义扩展权限、图标、内容脚本
   - 配置支持的目标网站 (arxiv.org, huggingface.co, modelscope.cn, paperswithcode.com)
   - 声明默认语言和国际化资源

  2. content.js (content.js:1-91)
   - extractArxivId(): 从URL中提取arXiv论文ID
   - getButtonConfigs(): 从存储中获取用户配置的按钮
   - addButtons(): 在论文页面动态创建并插入跳转按钮

  3. popup.html (popup.html:1-158)
   - 提供按钮管理界面
   - 包含表单输入、按钮列表、预览功能
   - 支持语言切换器

  4. popup.js (popup.js:1-471)
   - 语言设置加载和应用
   - 按钮的增删改查操作
   - 表单验证和预览更新
   - 使用 chrome.storage.sync 同步配置

  默认配置
  扩展预置了3个跳转按钮:
   1. ModelScope - https://modelscope.cn/papers/{id}
   2. PaperScope - https://paperscope.ai/hf/{id}
   3. alphaXiv - https://www.alphaxiv.org/abs/{id}

  使用说明

  安装
   1. 下载或克隆项目代码
   2. 打开Chrome/Edge浏览器,进入扩展管理页面
   3. 启用"开发者模式"
   4. 点击"加载已解压的扩展程序",选择项目目录

  配置按钮
   1. 点击扩展图标打开管理界面
   2. 填写按钮信息:
      - 按钮名称: 显示在按钮上的文本
      - 目标网址模板: 使用 {id} 作为论文ID占位符
      - Logo URL: 可选的按钮图标
      - 按钮颜色: 支持十六进制或RGB格式
   3. 点击"添加按钮"保存
   4. 在按钮列表中可编辑或删除已有按钮

  使用跳转
   1. 访问 arXiv 或 HuggingFace 论文页面
   2. 页面标题下方会自动显示配置的跳转按钮
   3. 点击按钮即可在新标签页打开对应的论文阅读平台

  技术特点
   - 使用 Manifest V3 最新标准
   - 数据同步使用 chrome.storage.sync API
   - 动态DOM操作注入按钮
   - 响应式设计,支持多种屏幕尺寸
   - 完整的表单验证和错误提示

  权限说明
   - activeTab: 访问当前活动标签页
   - storage: 存储用户配置
   - host_permissions: 访问特定域名以注入内容脚本

  ---

  完善计划

  基于对代码的分析,我提出以下完善建议:

  1. 代码质量优化
   - [ ] 添加单元测试覆盖核心功能
   - [ ] 使用 ESLint 进行代码规范检查
   - [ ] 重构 popup.js,将功能模块化
   - [ ] 添加代码注释和类型定义 (考虑使用 TypeScript)

  2. 功能增强
   - [ ] 支持更多论文平台 (OpenReview, Semantic Scholar 等)
   - [ ] 添加按钮排序功能 (拖拽排序)
   - [ ] 支持导入/导出按钮配置 (JSON格式)
   - [ ] 添加使用统计功能 (记录跳转次数)
   - [ ] 支持快捷键操作

  3. 用户体验改进
   - [ ] 优化按钮样式,增加悬停效果
   - [ ] 添加深色模式支持
   - [ ] 改进表单验证的错误提示UI
   - [ ] 添加首次使用引导
   - [ ] 支持按钮分组管理

  4. 国际化完善
   - [ ] 添加更多语言支持 (日语、韩语等)
   - [ ] 完善已存在的翻译文件
   - [ ] 使用 chrome.i18n API 替换硬编码翻译

  5. 安全性改进
   - [ ] 验证Logo URL的合法性
   - [ ] 防止XSS攻击 (对用户输入进行转义)
   - [ ] 添加CSP策略

  6. 文档完善
   - [ ] 添加详细的 README.md
   - [ ] 创建贡献指南 (CONTRIBUTING.md)
   - [ ] 添加变更日志 (CHANGELOG.md)
   - [ ] 创建用户使用教程

  7. 性能优化
   - [ ] 优化按钮注入时机,避免页面闪烁
   - [ ] 减少存储读写次数
   - [ ] 添加缓存机制

  8. 开发流程
   - [ ] 设置 CI/CD 流程
   - [ ] 添加自动化测试
   - [ ] 配置发布流程 (Chrome Web Store)

✦ 这个计划可以分阶段实施,优先级建议: 代码质量优化 → 功能增强 → 用户体验改进 → 其他项目。