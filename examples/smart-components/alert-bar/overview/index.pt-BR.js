// A página recebe as ações e decide o que armazenar. O registro abaixo mostra cada evento. Neste exemplo, a página apenas cancela a navegação do link.
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
