// Un invitado ve un botón en el mismo lugar. sign-in la página pone el avatar allí; el encabezado mantiene su altura porque ambos son tamaño 1/2.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Iniciar sesión" data-user-sign-in></sf-button>';
    result.textContent = 'Invitado: en la cabecera, el botón «Iniciar sesión»».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Ana Beltrán, menú de usuario" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Cerrar sesión" data-user-sign-out></sf-button>';
    result.textContent = 'Sesión iniciada: el avatar sustituye al botón.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
