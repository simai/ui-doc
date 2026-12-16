const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'SIMAI 新闻', supporting: 'SIMAI Framework 已发布新版本', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '李安', supporting: '十二月供货合同将在午后发出', avatar: {text: '李'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro 助手', supporting: '申请 4417 等待回复', avatar: {icon: 'smart_toy'}, badge: {text: '待处理', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '葛鹏', supporting: '年度报告：最新版表格', avatar: {text: '葛'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: '清泉有限公司', supporting: '十一月账单 1182', avatar: {text: '李', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: '刘敏', supporting: '现场照片，共 12 个文件', avatar: {text: '刘'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: '配送服务', supporting: '订单 10231 已送达', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: '沈怡', supporting: '会议改到星期四', avatar: {text: '沈'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: '备份已完成', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: '莫磊', supporting: '安装预算', avatar: {text: '莫'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: '已读', icon: 'drafts'}, {id: 'archive', text: '归档', icon: 'archive'}, {id: 'delete', text: '删除', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': '李安', text: '你好！十二月的供货合同快准备好了。'},
  {id: 'f2', author: 'me', own: true, text: '谢谢。数量还是 40 台水泵吗？'},
  {id: 'f3', author: 'anna', 'author-name': '李安', text: '是的，另外还有 12 个过滤器。我下午发给你。'}];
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
