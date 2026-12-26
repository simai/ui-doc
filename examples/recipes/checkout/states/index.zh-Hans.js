(async () => {
  const delivery = [
    {value: 'courier', label: '送货上门', caption: '按您选择的时段送达', price: '350 卢布', term: '2–3天'},
    {value: 'pickup', label: '自提点取货', caption: '全国设有超过2,000个自提点', price: '150 卢布', term: '1–2天', badge: '实惠'},
    {value: 'post', label: '俄罗斯邮政', caption: '配送至附近的邮局', price: '290 卢布', term: '5–9天'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: '此地址不支持配送'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: '在线银行卡支付', caption: 'Mir、Visa、Mastercard'},
    {value: 'sbp', label: '俄罗斯快速支付系统（SBP）', caption: '通过手机银行付款'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: '加急配送', caption: '今天22:00前送达，仅限莫斯科', price: '690 卢布', term: '今天'},
    {value: 'locker', label: '自助取件柜', caption: '凭取件码领取', price: '120 卢布', term: '1–2天'},
    {value: 'self', label: '到店自取', caption: '莫斯科波克罗夫卡街12号', price: '免费', term: '明天'},
  ]);
})();
