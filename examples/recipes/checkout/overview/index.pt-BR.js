(async () => {
  const delivery = [
    {value: 'courier', label: 'Entrega por transportadora', caption: 'Escolha uma janela de entrega conveniente', price: 'R$ 350,00', term: '2–3 dias'},
    {value: 'pickup', label: 'Ponto de retirada', caption: 'Mais de 2.000 locais em todo o país', price: 'R$ 150,00', term: '1–2 dias', badge: 'Melhor custo-benefício'},
    {value: 'post', label: 'Post russo', caption: 'Recolha em uma agência de correios próxima', price: 'R$ 290,00', term: '5–9 dias'},
  ];
  const payment = [
    {value: 'card', label: 'Pagar online com cartão', caption: 'Elo, Visa, Mastercard'},
    {value: 'sbp', label: 'Sistema de Pagamentos Mais Rápido', caption: 'Use seu aplicativo bancário'},
    {value: 'cash', label: 'Pagar na entrega', caption: 'Pagar o correio por dinheiro ou cartão'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  // Os passos ocultos são carregados quando abertos. Aguarde apenas pelo conteúdo visível.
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
    const word = current === 3 ? 'Colocar ordem' : 'Avançar';
    // Nos telefones, a coluna “Sua ordem” está oculta e o total se move para o botão principal.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // O resumo carrega quando o passo se torna visível. Forneça os dados depois de mostrar o passo.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'Entrega', value: 'Transportadora, 18 de novembro'},
      {label: 'Endereço', value: 'Pokrovka Street, Moscovo, 12, apt. 4'},
      {label: 'Destinatário', value: 'Irina Kotova, +1 202-5555-0105'},
      {label: 'Pagamento', value: 'Pagar online com cartão'},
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
    SF.notify({status: 'success', title: 'N.o de ordem 48215 colocado', text: 'Envie os detalhes do seu pedido por e-mail.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
