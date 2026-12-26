const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'SIMAIニュース', supporting: 'SIMAI Frameworkの新バージョンを公開しました', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '青木 花', supporting: '12月の納入契約書は昼食後にお送りします。', avatar: {text: '青'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'アシスタント Pro', supporting: '受付番号4417の件で返信をお願いします', avatar: {icon: 'smart_toy'}, badge: {text: '返信待ち', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '高橋 悟', supporting: '年次報告書：集計表の最新版', avatar: {text: '高'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: '株式会社アクアブル', supporting: '11月分の請求書（No. 1182）', avatar: {text: '青', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: '木村 真理', supporting: '現場写真（12ファイル）', avatar: {text: '木'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: '配達サービス', supporting: '注文番号10231の商品をお届けしました', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'イリーナ・セドヴァ', supporting: '会議は木曜日に延期。', avatar: {text: 'イス'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'バックアップが完了しました', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'オレッジ・ミロノフ', supporting: '設置工事の見積もり', avatar: {text: 'オム'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: '読む', icon: 'drafts'}, {id: 'archive', text: 'アーカイブに移動', icon: 'archive'}, {id: 'delete', text: '削除', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': '青木 花', text: 'こんにちは。12月の納入契約書がまもなく完成します。'},
  {id: 'f2', author: 'me', own: true, text: 'ありがとうございます。今回もポンプ40台でよろしいですか？'},
  {id: 'f3', author: 'anna', 'author-name': '青木 花', text: 'はい。加えてフィルターが12個あります。契約書は昼食後にお送りします。'}];
Promise.all(['sf-list', 'sf-list-feed'].map((t) => customElements.whenDefined(t))).then(() => {
  const inbox = document.getElementById('inbox');
  let rows = MAIL.slice(), more = true;
  const draw = () => { inbox.items = rows; inbox.actions = ACTIONS; inbox.toggleAttribute('has-more', more); };
  draw();
  document.getElementById('mail-thread').items = THREAD;
  inbox.addEventListener('sf-list-open', (event) => {
    const id = event.detail.id;
    inbox.setAttribute('selected', id);
    rows = rows.map((row) => { if (row.id !== id) return row; const {count, ...rest} = row; return rest; });
    draw();
    document.getElementById('mail-subject').textContent = rows.find((row) => row.id === id)?.supporting ?? '';
  });
  inbox.addEventListener('sf-list-load-more', () => {
    if (!more) return;
    more = false;
    setTimeout(() => { rows = rows.concat(OLDER); draw(); }, 600);
  });
});
