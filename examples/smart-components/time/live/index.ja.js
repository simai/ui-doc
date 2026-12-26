// 今すぐ：要素の数はリーダーの時計からカウントされ、タイミングが相対的であるとき毎分自身を再描画します。
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
