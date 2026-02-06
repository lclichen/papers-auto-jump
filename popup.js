// 输入验证函数

// 当前翻译缓存
let currentTranslations = null;

// 获取翻译文本
function t(key) {
  return currentTranslations?.[key] || key;
}

// 默认按钮配置
const DEFAULT_BUTTONS = [
  {
    id: 'default-1',
    name: "ModelScope",
    template: "https://modelscope.cn/papers/{id}",
    color: "#66ccff",
    logo: "https://g.alicdn.com/sail-web/maas/2.9.88/favicon/128.ico"
  },
  {
    id: 'default-2',
    name: "PaperScope",
    template: "https://paperscope.ai/hf/{id}",
    color: "#008a10",
    logo: "https://www.paperscope.ai/favicon.svg"
  },
  {
    id: 'default-3',
    name: "alphaXiv",
    template: "https://www.alphaxiv.org/abs/{id}",
    color: "#ff3838",
    logo: "https://www.alphaxiv.org/assets/pwa/alphaxiv_app_1024.png"
  }
];

// 验证URL格式是否安全
function isValidUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

// 验证颜色格式（支持十六进制和RGB）
function isValidColor(color) {
  if (!color) return false;
  // 十六进制格式
  if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) {
    return true;
  }
  // RGB格式
  if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(color)) {
    return true;
  }
  // 颜色名称
  const colorNames = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'black', 'white', 'gray', 'grey'];
  if (colorNames.includes(color.toLowerCase())) {
    return true;
  }
  return false;
}

// 验证模板URL是否包含{id}占位符
function isValidTemplate(template) {
  if (!template || typeof template !== 'string') return false;
  return template.includes('{id}');
}

// 验证并清理用户输入，防止注入攻击
function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  // 移除可能的HTML标签和特殊字符
  return input.replace(/<[^>]*>/g, '').trim();
}

// 页面加载时读取当前设置
document.addEventListener('DOMContentLoaded', async () => {
  await loadLanguage();
  await loadButtons();
  setupEventListeners();
});

// 加载语言设置
async function loadLanguage() {
  try {
    const result = await chrome.storage.sync.get({
      language: 'zh_CN'
    });
    const language = result.language;

    // 设置语言选择器的值
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
      languageSelector.value = language;
    }

    // 应用语言
    applyLanguage(language);
  } catch (error) {
    console.error('Failed to load language:', error);
  }
}

// 应用语言设置
function applyLanguage(lang) {
  const translations = {
    'en': {
      'button_management': 'Button Management',
      'button_name': 'Button Name:',
      'target_url_template': 'Target URL Template:',
      'logo_url': 'Logo URL (optional):',
      'button_color': 'Button Color:',
      'button_preview': 'Button Preview:',
      'add_button': 'Add Button',
      'update_button': 'Update Button',
      'cancel': 'Cancel',
      'configured_buttons': 'Configured Buttons:',
      'edit': 'Edit',
      'delete': 'Delete',
      'no_configured_buttons': 'No configured buttons',
      'preview_button': 'Preview Button',
      'error_fill_required': 'Please fill in the button name and target URL template!',
      'error_template_placeholder': 'Template must contain {id} placeholder!',
      'error_invalid_logo': 'Invalid logo URL format!',
      'error_invalid_color': 'Incorrect color format. Please use hexadecimal format (e.g. #ff0000) or RGB format (e.g. rgb(255, 0, 0))',
      'confirm_delete': 'Are you sure you want to delete this button?',
      'saved_successfully': 'Saved successfully!',
      'deleted_successfully': 'Deleted successfully!',
      'save_failed': 'Failed to save button. Please try again.',
      'delete_failed': 'Failed to delete button. Please try again.',
      'placeholder_button_name': 'e.g., ModelScope',
      'placeholder_button_template': 'e.g., https://modelscope.cn/papers/{id}',
      'placeholder_logo': 'e.g., https://example.com/logo.png',
      'placeholder_color': 'e.g., #66ccff or rgb(102, 204, 255)'
    },
    'zh_CN': {
      'button_management': '跳转按钮管理',
      'button_name': '按钮名称：',
      'target_url_template': '目标网址模板：',
      'logo_url': 'Logo URL（可选）：',
      'button_color': '按钮颜色：',
      'button_preview': '按钮预览：',
      'add_button': '添加按钮',
      'update_button': '更新按钮',
      'cancel': '取消',
      'configured_buttons': '已配置的按钮：',
      'edit': '编辑',
      'delete': '删除',
      'no_configured_buttons': '暂无配置的按钮',
      'preview_button': '预览按钮',
      'error_fill_required': '请填写按钮名称和目标网址模板！',
      'error_template_placeholder': '模板必须包含 {id} 占位符！',
      'error_invalid_logo': 'Logo URL 格式不正确！',
      'error_invalid_color': '颜色格式不正确，请使用十六进制格式（如 #ff0000）或RGB格式（如 rgb(255, 0, 0)）',
      'confirm_delete': '确定要删除这个按钮吗？',
      'saved_successfully': '保存成功！',
      'deleted_successfully': '删除成功！',
      'save_failed': '保存按钮失败，请重试。',
      'delete_failed': '删除按钮失败，请重试。',
      'placeholder_button_name': '例如：ModelScope',
      'placeholder_button_template': '例如：https://modelscope.cn/papers/{id}',
      'placeholder_logo': '例如：https://example.com/logo.png',
      'placeholder_color': '例如：#66ccff 或 rgb(102, 204, 255)'
    }
  };

  const trans = translations[lang] || translations['zh_CN'];

  // 保存到全局变量
  currentTranslations = trans;

  // 应用翻译到所有带有 data-i18n 属性的元素
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (trans[key]) {
      element.textContent = trans[key];
    }
  });

  // 应用翻译到所有带有 data-i18n-placeholder 属性的元素
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (trans[key]) {
      element.setAttribute('placeholder', trans[key]);
    }
  });
}

// 设置事件监听器
function setupEventListeners() {
  const saveBtnEl = document.getElementById('save-button');
  const cancelBtnEl = document.getElementById('cancel-edit');
  const buttonColor = document.getElementById('button-color');
  const buttonColorText = document.getElementById('button-color-text');
  const buttonName = document.getElementById('button-name');
  const buttonLogo = document.getElementById('button-logo');
  const languageSelector = document.getElementById('language-selector');

  if (saveBtnEl) {
    saveBtnEl.addEventListener('click', saveButton);
  }

  if (cancelBtnEl) {
    cancelBtnEl.addEventListener('click', cancelEdit);
  }

  // 语言切换事件
  if (languageSelector) {
    languageSelector.addEventListener('change', async (e) => {
      const lang = e.target.value;
      await chrome.storage.sync.set({ language: lang });
      applyLanguage(lang);
      await loadButtons(); // 重新加载按钮以应用语言设置
    });
  }

  // 颜色选择器同步
  if (buttonColor) {
    buttonColor.addEventListener('input', function() {
      const colorText = document.getElementById('button-color-text');
      if (colorText) {
        colorText.value = this.value;
      }
      updatePreview();
    });
  }

  if (buttonColorText) {
    buttonColorText.addEventListener('input', function() {
      const colorPicker = document.getElementById('button-color');
      if (colorPicker) {
        colorPicker.value = this.value;
      }
      updatePreview();
    });
  }

  // 其他输入框事件监听器用于预览
  if (buttonName) {
    buttonName.addEventListener('input', updatePreview);
  }

  if (buttonLogo) {
    buttonLogo.addEventListener('input', updatePreview);
  }
}

// 更新按钮预览
function updatePreview() {
  const nameInputEl = document.getElementById('button-name');
  const logoInputEl = document.getElementById('button-logo');
  const colorTextInputEl = document.getElementById('button-color-text');
  const colorPickerEl = document.getElementById('button-color');
  const previewContainerEl = document.getElementById('button-preview-container');
  const previewButtonEl = document.getElementById('button-preview');

  if (!nameInputEl || !logoInputEl || !colorTextInputEl || !colorPickerEl || !previewContainerEl || !previewButtonEl) {
    return;
  }

  const name = nameInputEl.value;
  const logo = logoInputEl.value;
  const color = colorTextInputEl.value || colorPickerEl.value;

  if (name || logo) {
    previewContainerEl.classList.remove('hidden');

    // 清空预览按钮
    previewButtonEl.innerHTML = '';

    // 设置按钮文本（安全方式，防止XSS）
    const previewText = t('preview_button');
    if (logo && isValidUrl(logo)) {
      const img = document.createElement('img');
      img.src = logo;
      img.style.cssText = 'height: 16px; margin-right: 5px; vertical-align: middle;';
      img.alt = name || previewText;
      previewButtonEl.appendChild(img);

      const span = document.createElement('span');
      span.textContent = name || previewText;
      previewButtonEl.appendChild(span);
    } else {
      previewButtonEl.textContent = name || previewText;
    }

    // 设置按钮颜色
    previewButtonEl.style.backgroundColor = color || '#f7931e';
  } else {
    previewContainerEl.classList.add('hidden');
  }
}

// 加载所有按钮并显示在列表中
async function loadButtons() {
  try {
    // 首先检查存储中是否有按钮配置
    const checkResult = await chrome.storage.sync.get('redirectButtons');
    let buttons = checkResult.redirectButtons;

    // 如果存储中没有按钮配置，则初始化默认按钮
    if (!buttons || buttons.length === 0) {
      buttons = DEFAULT_BUTTONS;
      await chrome.storage.sync.set({ redirectButtons: buttons });
    }

    const container = document.getElementById('buttons-container');

    if (!container) {
      console.error('buttons-container element not found');
      return;
    }

    // 清空现有内容
    container.innerHTML = '';

    // 如果没有按钮，显示提示信息
    if (!buttons || buttons.length === 0) {
      const emptyMessage = t('no_configured_buttons');
      container.innerHTML = `<p>${emptyMessage}</p>`;
      return;
    }

    // 为每个按钮创建DOM元素
    buttons.forEach((button, index) => {
      try {
        const buttonElement = document.createElement('div');
        buttonElement.className = 'button-item';

        // 创建标题
        const h4 = document.createElement('h4');
        h4.textContent = button.name || '';
        buttonElement.appendChild(h4);

        // 创建模板显示
        const p1 = document.createElement('p');
        p1.textContent = button.template || '';
        buttonElement.appendChild(p1);

        // 如果有Logo，安全地添加Logo信息
        if (button.logo) {
          const p2 = document.createElement('p');
          p2.textContent = `Logo: ${button.logo}`;
          buttonElement.appendChild(p2);
        }

        // 创建颜色预览
        const colorDiv = document.createElement('div');
        colorDiv.style.cssText = `width: 20px; height: 20px; background-color: ${button.color || '#f7931e'}; border-radius: 4px; display: inline-block; margin-right: 10px;`;
        buttonElement.appendChild(colorDiv);

        // 创建按钮操作区域
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'button-actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit';
        editButton.setAttribute('data-index', index);
        editButton.textContent = t('edit');
        actionsDiv.appendChild(editButton);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete';
        deleteButton.setAttribute('data-index', index);
        deleteButton.textContent = t('delete');
        actionsDiv.appendChild(deleteButton);

        buttonElement.appendChild(actionsDiv);
        container.appendChild(buttonElement);
      } catch (error) {
        console.error(`Failed to render button at index ${index}:`, error);
      }
    });

    // 为编辑和删除按钮添加事件监听器
    document.querySelectorAll('.edit').forEach(button => {
      button.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        editButton(index);
      });
    });

    document.querySelectorAll('.delete').forEach(button => {
      button.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        deleteButton(index);
      });
    });
  } catch (error) {
    console.error('Failed to load buttons:', error);
  }
}

// 保存按钮（新增或更新）
async function saveButton() {
  const buttonNameEl = document.getElementById('button-name');
  const buttonTemplateEl = document.getElementById('button-template');
  const buttonLogoEl = document.getElementById('button-logo');
  const buttonColorTextEl = document.getElementById('button-color-text');
  const buttonColorEl = document.getElementById('button-color');
  const editIndexInputEl = document.getElementById('edit-index');

  if (!buttonNameEl || !buttonTemplateEl || !buttonLogoEl || !buttonColorTextEl || !buttonColorEl || !editIndexInputEl) {
    console.error('Required form elements not found');
    return;
  }

  const name = sanitizeInput(buttonNameEl.value);
  const template = sanitizeInput(buttonTemplateEl.value);
  const logo = sanitizeInput(buttonLogoEl.value);
  const color = buttonColorTextEl.value.trim() || buttonColorEl.value;
  const editIndex = editIndexInputEl.value;

  // 验证必填字段
  if (!name || !template) {
    alert(t('error_fill_required'));
    return;
  }

  // 验证模板包含{id}占位符
  if (!isValidTemplate(template)) {
    alert(t('error_template_placeholder'));
    return;
  }

  // 验证Logo URL（如果提供）
  if (logo && !isValidUrl(logo)) {
    alert(t('error_invalid_logo'));
    return;
  }

  // 验证颜色格式
  if (color && !isValidColor(color)) {
    alert(t('error_invalid_color'));
    return;
  }

  try {
    // 获取现有按钮
    const checkResult = await chrome.storage.sync.get('redirectButtons');
    let buttons = checkResult.redirectButtons;

    // 如果存储中没有按钮配置，则初始化默认按钮
    if (!buttons || buttons.length === 0) {
      buttons = DEFAULT_BUTTONS;
      await chrome.storage.sync.set({ redirectButtons: buttons });
    }

    const buttonData = {
      id: Date.now(),
      name: name,
      template: template,
      color: color || "#f7931e",
      logo: logo
    };

    if (editIndex !== '') {
      // 更新现有按钮
      const index = parseInt(editIndex);
      if (index >= 0 && index < buttons.length) {
        buttonData.id = buttons[index].id; // 保持原有ID
        buttons[index] = buttonData;
      }
    } else {
      // 添加新按钮
      buttons.push(buttonData);
    }

    // 保存更新
    await chrome.storage.sync.set({ redirectButtons: buttons });

    // 重置表单
    resetForm();

    // 重新加载按钮列表
    await loadButtons();

    alert(t('saved_successfully'));
  } catch (error) {
    console.error('Failed to save button:', error);
    alert(t('save_failed'));
  }
}

// 编辑按钮
async function editButton(index) {
  try {
    // 获取现有按钮
    const checkResult = await chrome.storage.sync.get('redirectButtons');
    let buttons = checkResult.redirectButtons;

    // 如果存储中没有按钮配置，则初始化默认按钮
    if (!buttons || buttons.length === 0) {
      buttons = DEFAULT_BUTTONS;
      await chrome.storage.sync.set({ redirectButtons: buttons });
    }

    if (index >= 0 && index < buttons.length) {
      const button = buttons[index];

      // 填充表单
      const buttonNameEl = document.getElementById('button-name');
      const buttonTemplateEl = document.getElementById('button-template');
      const buttonLogoEl = document.getElementById('button-logo');
      const buttonColorEl = document.getElementById('button-color');
      const buttonColorTextEl = document.getElementById('button-color-text');
      const editIndexInputEl = document.getElementById('edit-index');
      const saveBtnEl = document.getElementById('save-button');
      const cancelBtnEl = document.getElementById('cancel-edit');

      if (buttonNameEl) buttonNameEl.value = button.name || '';
      if (buttonTemplateEl) buttonTemplateEl.value = button.template || '';
      if (buttonLogoEl) buttonLogoEl.value = button.logo || '';
      if (buttonColorEl) buttonColorEl.value = button.color || '#f7931e';
      if (buttonColorTextEl) buttonColorTextEl.value = button.color || '#f7931e';
      if (editIndexInputEl) editIndexInputEl.value = index;

      // 更新按钮文本
      if (saveBtnEl) saveBtnEl.textContent = t('update_button');
      if (cancelBtnEl) cancelBtnEl.classList.remove('hidden');

      // 更新预览
      updatePreview();
    }
  } catch (error) {
    console.error('Failed to edit button:', error);
  }
}

// 删除按钮
async function deleteButton(index) {
  try {
    if (!confirm(t('confirm_delete'))) {
      return;
    }

    // 获取现有按钮
    const checkResult = await chrome.storage.sync.get('redirectButtons');
    let buttons = checkResult.redirectButtons;

    // 如果存储中没有按钮配置，则初始化默认按钮
    if (!buttons || buttons.length === 0) {
      buttons = DEFAULT_BUTTONS;
      await chrome.storage.sync.set({ redirectButtons: buttons });
    }

    if (index >= 0 && index < buttons.length) {
      buttons.splice(index, 1);
      await chrome.storage.sync.set({ redirectButtons: buttons });
      await loadButtons();

      alert(t('deleted_successfully'));
    }
  } catch (error) {
    console.error('Failed to delete button:', error);
    alert(t('delete_failed'));
  }
}

// 取消编辑
function cancelEdit() {
  resetForm();
}

// 重置表单
function resetForm() {
  const buttonNameEl = document.getElementById('button-name');
  const buttonTemplateEl = document.getElementById('button-template');
  const buttonLogoEl = document.getElementById('button-logo');
  const buttonColorEl = document.getElementById('button-color');
  const buttonColorTextEl = document.getElementById('button-color-text');
  const editIndexEl = document.getElementById('edit-index');
  const saveBtnEl = document.getElementById('save-button');
  const cancelBtnEl = document.getElementById('cancel-edit');
  const previewContainer = document.getElementById('button-preview-container');

  if (buttonNameEl) buttonNameEl.value = '';
  if (buttonTemplateEl) buttonTemplateEl.value = '';
  if (buttonLogoEl) buttonLogoEl.value = '';
  if (buttonColorEl) buttonColorEl.value = '#f7931e';
  if (buttonColorTextEl) buttonColorTextEl.value = '#f7931e';
  if (editIndexEl) editIndexEl.value = '';

  if (saveBtnEl) saveBtnEl.textContent = t('add_button');
  if (cancelBtnEl) cancelBtnEl.classList.add('hidden');
  if (previewContainer) previewContainer.classList.add('hidden');
}