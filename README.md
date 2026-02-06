# Papers2Assistant

<div align="center">

![Chrome Extension Version](https://img.shields.io/badge/Chrome%20Extension-0.7-brightgreen)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange)
![License](https://img.shields.io/badge/License-MIT-blue)
![Language](https://img.shields.io/badge/JavaScript-F7DF1E)

**A powerful browser extension that helps you jump from arXiv and HuggingFace paper pages to various paper reading assistant platforms with one click.**

[中文文档](README_CN.md) | [Features](#features) | [Installation](#installation) | [Usage](#usage) | [Contributing](#contributing)

</div>

## 📸 Screenshots

| Main Interface | Button Management |
|--------------|------------------|
| ![Interface](screenshots/interface.png) | ![Management](screenshots/management.png) |

> **Note**: Screenshots will be added. Please take screenshots of your extension and update the image paths above.

## ✨ Features

- 🚀 **One-Click Navigation**: Quickly jump from paper pages to your favorite reading platforms
- 🎯 **Multi-Platform Support**: Supports arXiv, HuggingFace, and more
- ⚙️ **Customizable Buttons**: Add, edit, or delete custom redirect buttons
- 🎨 **Visual Customization**: Customize button colors, logos, and names
- 🌍 **Bilingual Interface**: Full support for English and Chinese
- 🔒 **Secure & Safe**: Content Security Policy, input validation, and XSS protection
- 💾 **Sync Across Devices**: Settings are synced via Chrome storage sync

## 🌐 Supported Target Platforms

The extension is pre-configured with the following platforms:

| Platform | Template Example |
|----------|------------------|
| [ModelScope](https://modelscope.cn) | `https://modelscope.cn/papers/{id}` |
| [PaperScope](https://paperscope.ai) | `https://paperscope.ai/hf/{id}` |
| [alphaXiv](https://www.alphaxiv.org) | `https://www.alphaxiv.org/abs/{id}` |

**Supported Paper Sources**:
- arXiv (https://arxiv.org/abs/*)
- HuggingFace (https://huggingface.co/papers/*)
- HF Mirror (https://hf-mirror.com/papers/*)

## 📦 Installation

### From Chrome Web Store[Not yet available]

1. Visit the Chrome Web Store (link to be added)
2. Click "Add to Chrome"
3. That's it!

### Manual Installation (Development Version)

1. Clone or download this repository
   ```bash
   git clone https://github.com/lclichen/papers-auto-jump.git
   cd papers-auto-jump
   ```

2. Open Chrome/Edge browser and navigate to `chrome://extensions/`

3. Enable "Developer mode" (toggle in the top right corner)

4. Click "Load unpacked" and select the `papers-auto-jump` directory

5. The extension is now installed and ready to use!

## 🚀 Usage

### Basic Usage

1. **Visit a Paper Page**
   - Go to any arXiv paper page (e.g., https://arxiv.org/abs/2106.12345)
   - Or visit a HuggingFace paper page

2. **See Jump Buttons**
   - Above the paper title, you'll see redirect buttons
   - Click any button to jump to the corresponding platform

### Managing Custom Buttons

1. Click the extension icon in your browser toolbar
2. In the popup interface:
   - **Add Button**: Fill in the form and click "Add Button"
   - **Edit Button**: Click "Edit" on any button to modify it
   - **Delete Button**: Click "Delete" to remove a button

3. **Button Configuration Fields**:
   - **Button Name**: Display text on the button (e.g., "Semantic Scholar")
   - **Target URL Template**: The URL pattern, use `{id}` as placeholder for the paper ID
     - Example: `https://www.semanticscholar.org/paper/{id}`
   - **Logo URL** (optional): URL to a button icon
   - **Button Color**: Choose a color using the color picker or enter a hex/RGB value

### Language Switching

- Use the language selector in the top-right corner to switch between English and Chinese
- Your preference is saved automatically

## 🛠️ Development

### Project Structure

```
papers-auto-jump/
├── manifest.json              # Extension configuration
├── popup.html                 # Popup interface HTML
├── popup.js                   # Popup logic and management
├── content.js                 # Content script (injected into paper pages)
├── assets/
│   └── icons/
│       └── icon-v2.png        # Extension icons
└── _locales/
    ├── en/
    │   └── messages.json      # English translations
    └── zh_CN/
        └── messages.json      # Chinese translations
```

### Key Technologies

- **Manifest V3**: Latest Chrome extension standard
- **Chrome Storage API**: For syncing user settings
- **Content Scripts**: For injecting buttons into web pages
- **Internationalization (i18n)**: Multi-language support

### Building from Source

No build process required! This is a vanilla JavaScript extension.

### Running Tests

```bash
# Currently, manual testing is required
# Automated tests are planned for future releases
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Bugs**: Open an issue with the bug report template
2. **Suggest Features**: Share your ideas for improvement
3. **Submit Pull Requests**: Fork the repo, make changes, and submit a PR

### Development Setup

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Style

- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure all user inputs are sanitized (see `sanitizeInput()` function)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to all paper platforms that provide public APIs
- Thanks to the open-source community for various browser extension examples

## 📧 Contact

- **Author**: Haolin Shi
- **Email**: mar@mail.ustc.edu.cn
- **Issues**: [GitHub Issues](https://github.com/lclichen/papers-auto-jump/issues)

## 🗺️ Roadmap

- [ ] Support more paper platforms (OpenReview, Semantic Scholar, etc.)
- [ ] Add button drag-and-drop sorting
- [ ] Import/Export button configurations
- [ ] Usage statistics
- [ ] Dark mode support
- [ ] Keyboard shortcuts

## 📊 Changelog

### Version 0.7 (Current)
- ✅ Initial release
- ✅ Support for arXiv and HuggingFace
- ✅ Custom button management
- ✅ Bilingual interface (English/Chinese)
- ✅ Content Security Policy
- ✅ Input validation and XSS protection

---

<div align="center">

**Made with ❤️ for the research community**

[⬆ Back to Top](#papers2assistant)

</div>
