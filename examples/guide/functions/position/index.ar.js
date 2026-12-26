const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': 'في الأسفل', 'block-start': 'في الأعلى (المساحة أسفل الزر غير كافية)', 'inline-start': 'left', 'inline-end': 'right'};

// تُربط اللوحة بالزر مرة واحدة. تتولّى SF.Position إبقاءها بمحاذاته عند
// تمرير الإطار أو تغيير حجمه. تقلبها قرب الحافة السفلى وتزيحها نحو الداخل.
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
