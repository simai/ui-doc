(async () => {
  const delivery = [
    {value: 'courier', label: '送货上门', caption: '按您选择的时段送达', price: '350 卢布', term: '2–3天'},
    {value: 'pickup', label: '自提点取货', caption: '全国设有超过2,000个自提点', price: '150 卢布', term: '1–2天', badge: '实惠'},
    {value: 'post', label: '俄罗斯邮政', caption: '配送至附近的邮局', price: '290 卢布', term: '5–9天'},
  ];
  const payment = [
    {value: 'card', label: '在线银行卡支付', caption: 'Mir、Visa、Mastercard'},
    {value: 'sbp', label: '俄罗斯快速支付系统（SBP）', caption: '通过手机银行付款'},
    {value: 'cash', label: '货到付款', caption: '收货时向配送员付现金或刷卡'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('zh-CN') + ' 卢布';
  // 隐藏步骤中的组件在打开时才加载，因此只等待当前可见的组件。
  await Promise.all(['sf-steps', 'sf-input-choice', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const steps = $('#checkout-steps');
  const next = $('#next');
  const back = $('#back');
  const narrow = matchMedia('(width < 44rem)');
  let current = 1;
  let total = GOODS + 350;

  $('#delivery').items = delivery;
  $('#payment').setAttribute('items', JSON.stringify(payment));

  const render = () => {
    document.querySelectorAll('[data-step]').forEach((section) => { section.hidden = Number(section.dataset.step) !== current; });
    steps.setAttribute('current', String(current));
    back.hidden = current === 0;
    const word = current === 3 ? '提交订单' : '下一步';
    // 手机上不显示订单摘要栏，总额改为显示在主按钮中。
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // 显示确认步骤后再传入摘要数据。
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: '配送', value: '11月18日送货上门'},
      {label: '地址', value: '莫斯科波克罗夫卡街12号4室'},
      {label: '收件人', value: '伊琳娜·科托娃，+7 900 111-22-33'},
      {label: '付款', value: '在线银行卡支付'},
    ];
  };

  $('#delivery').addEventListener('change', () => {
    const chosen = delivery.find((item) => item.value === $('#delivery').value);
    if (!chosen) return;
    const price = Number(chosen.price.replace(/\D/g, '')) || 0;
    total = GOODS + price;
    $('#sum-delivery').textContent = chosen.price;
    $('#sum-total').textContent = money(total);
    render();
  });
  steps.addEventListener('sf-steps-change', (event) => {
    const index = event.detail?.current ?? event.detail?.index;
    if (index != null) { current = Number(index); render(); }
  });
  next.addEventListener('click', () => {
    if (current < 3) { current += 1; render(); return; }
    SF.notify({status: 'success', title: '订单 48215 已提交', text: '订单详情已发送至您的邮箱。'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
