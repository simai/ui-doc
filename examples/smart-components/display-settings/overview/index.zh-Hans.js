// 面板把用户选择写到 <html>，全站核心样式据此调整。页面监听变化并给出说明。本例的选择只在当前框架内有效，刷新后重置。
const names = {scheme: '配色方案', textScale: '文字大小', textSpacing: '间距', images: '图片', motion: '动画', font: '字体', links: '链接'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? '已恢复标准模式。'
    : `已更改：${names[setting] ?? setting}。文字缩放为 ${settings.textScale}%。`;
});
