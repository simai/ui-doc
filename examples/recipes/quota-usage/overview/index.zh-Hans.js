// 页面计算用量占比并生成说明；进度条按 80% 和 95% 两个阈值切换颜色。
// 滑块用于模拟存储空间逐渐被占用。

const LIMIT = 10;
const gb = (n) => n.toLocaleString('zh-CN', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent}%，${LIMIT} GB 中已用 ${gb(used)} GB`;
  const help = left > 0 ? `${LIMIT} GB 中已用 ${gb(used)} GB · 剩余 ${gb(left)} GB` : '空间已用尽，无法保存新文件';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${LIMIT} GB 中已用 ${gb(used)} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
