const delivery = {kazan: '明日', moscow: '2 日後', ufa: '3 日後'};
const result = document.querySelector('#dropdown-change');

// リストは、選んだ値、ラベル、選択済みの値の一覧を通知します。
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}：配達は${delivery[value]}` : '都市が選択されていません';
});
