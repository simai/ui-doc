// Le visiteur voit un bouton de connexion. Après connexion, l’avatar le remplace. Tous deux utilisent la taille 1/2 pour préserver la hauteur de l’en-tête.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Se connecter" data-user-sign-in></sf-button>';
    result.textContent = 'Visiteur : le bouton « Se connecter » dans l’en-tête ».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Anna Belova, menu utilisateur" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Se déconnecter" data-user-sign-out></sf-button>';
    result.textContent = 'Après connexion : l’avatar remplace le bouton.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
