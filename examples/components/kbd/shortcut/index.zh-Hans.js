document.documentElement.lang = 'zh-Hans';

const registerWords = () => {
  SF.language.register('sf-kbd', 'zh-Hans', {
    "command": "Command 键",
    "control": "Control 键",
    "option": "Option 键",
    "shift": "Shift 键",
    "ctrl": "Ctrl 键",
    "alt": "Alt 键",
    "win": "Windows 键",
    "enter": "回车键",
    "escape": "Esc 键",
    "tab": "Tab 键",
    "space": "空格键",
    "backspace": "退格键",
    "delete": "删除键",
    "up": "上方向键",
    "down": "下方向键",
    "left": "左方向键",
    "right": "右方向键",
    "home": "Home 键",
    "end": "End 键",
    "pageup": "上一页键",
    "pagedown": "下一页键",
    "plus": "加号"
  });
};

if (window.SF?.language) registerWords();
else window.addEventListener('sf-loader-init', registerWords, {once: true});
