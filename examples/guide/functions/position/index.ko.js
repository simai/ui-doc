const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': '아래쪽', 'block-start': '위쪽(아래쪽 공간 부족)', 'inline-start': '왼쪽', 'inline-end': '오른쪽'};

// 버튼에 한 번 연결하면 스크롤하거나 창 크기를 바꿀 때도 배치가 갱신됩니다.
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
