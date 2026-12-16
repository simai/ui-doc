const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': '下方', 'block-start': '上方：下方空间不足', 'inline-start': '左侧', 'inline-end': '右侧'};

// 只需绑定一次锚点。滚动或调整示例框大小时，SF.Position 会让面板紧贴按钮；接近下边缘时向上翻转，接近侧边缘时向内移动。
const start = async () => {
  const SF = await sfReady();
  const anchor = document.getElementById('position-anchor');
  const panel = document.getElementById('position-panel');
  const scroller = anchor.closest('.position-scroller');
  scroller.scrollTop = scroller.scrollHeight;
  SF.Position.anchor(anchor, panel, {
    side: 'block-end',
    onPosition: ({side}) => { panel.querySelector('[data-side]').textContent = SIDES[side] ?? side; },
  });
};

start();
