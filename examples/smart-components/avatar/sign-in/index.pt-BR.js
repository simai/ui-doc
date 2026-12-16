// O usuário vê um botão no mesmo local. Após o login, a página coloca o avatar nesse espaço; o cabeçalho mantém sua altura porque ambos têm tamanho 1/2.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Entrar" data-user-sign-in></sf-button>';
    result.textContent = 'Convidado: na cabeçalho, o botão ”Entrar”».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Ana Belova, menu do usuário" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Sair" data-user-sign-out></sf-button>';
    result.textContent = 'Login concluído: na posição do botão de avatar.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
