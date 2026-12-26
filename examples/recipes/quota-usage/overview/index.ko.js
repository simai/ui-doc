// 페이지는 사용 비율과 안내 문구를 계산하고 진행 막대는 warning-at 80, error-at 95와 비교해 색상을 정합니다. 슬라이더는 저장 공간이 차오르는 상황을 재현합니다.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('ko-KR', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent} %, ${gb(used)} / ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} / ${LIMIT} GB · 사용 가능 ${gb(left)} GB` : '장소 없음: 새 파일이 저장되지 않습니다.';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} / ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
