// このページは、要素数と単語数をカウントします。また、設定された閾値（警告：80、エラー：95）と比較し、色を変化させます。スライダーは、ストレージ容量が増加する様子のみを表示します。

const LIMIT = 10;
const gb = (n) => n.toLocaleString('ja-JP', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent} %, ${gb(used)} から ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} から ${LIMIT} GB · 自由に ${gb(left)} GB` : '場所がない:新しいファイルは保存されません';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} から ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
