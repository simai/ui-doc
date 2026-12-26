const delivery = {hangzhou: '明日送达', beijing: '两天后送达', changsha: '三天后送达'};
const result = document.querySelector('#dropdown-change');

// 选择改变时，列表提供 value、label 及所有选中值。
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}：${delivery[value]}` : '尚未选择城市';
});
