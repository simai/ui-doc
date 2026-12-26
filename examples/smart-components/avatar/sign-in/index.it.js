// L’avatar sostituisce il pulsante di accesso. Entrambi hanno dimensione 1/2, quindi l’intestazione mantiene la stessa altezza.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Accedi" data-user-sign-in></sf-button>';
    result.textContent = 'Ospite: nell’intestazione compare il pulsante «Accedi».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Anna Bianchi, menu utente" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Esci" data-user-sign-out></sf-button>';
    result.textContent = 'Accesso effettuato: l’avatar sostituisce il pulsante.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
