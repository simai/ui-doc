// 面板将用户的选择写入 <html>。无论页面上是否有面板，核心样式都会读取这些设置。这里监听变化并显示结果；刷新示例后设置即被清除。

const names = {scheme: '配色方案', textScale: '文字大小', textSpacing: '间距', images: '图片', motion: '动画', font: '字体', links: '链接', reset: '标准模式'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? '已恢复标准模式'
    : `已更改： ${names[setting] ?? setting}；文字缩放： ${settings?.textScale ?? 100} %`;
});

// 此示例框会以内联样式设置 <html> 的根字号，覆盖核心的文字缩放规则。因此在选择缩放比例时，示例会让核心规则接管字号。普通网站无需这一步。
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
