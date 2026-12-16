// Cada clique cria dois indicadores por três segundos. O padrão aparece após um segundo. Com delay="0", aparece imediatamente.
document.querySelector('#spinner-delay-run')?.addEventListener('click', () => {
  document.querySelectorAll('#spinner-delay-places [data-place]').forEach((place) => {
    const spinner = document.createElement('sf-spinner');
    spinner.setAttribute('infinite', '');
    spinner.setAttribute('label-hidden', '');
    spinner.setAttribute('label', 'Carregando');
    if (place.dataset.place === '0') spinner.setAttribute('delay', '0');
    place.replaceChildren(spinner);
    setTimeout(() => spinner.remove(), 3000);
  });
});
