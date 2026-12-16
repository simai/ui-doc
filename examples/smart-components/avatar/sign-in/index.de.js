customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'de', {
    "aria-label": "Avatar",
    "status-online": "online",
    "status-away": "abwesend",
    "status-offline": "offline"
  });
  SF.language.register('sf-badge', 'de', {
    "count": {
      "one": "{count} ungelesene Nachricht",
      "other": "{count} ungelesene Nachrichten"
    },
    "dot": "Neuer Inhalt"
  });
});

// Für Gäste steht hier eine Schaltfläche. Nach der Anmeldung zeigt die Seite den
// Avatar. Beide haben Größe 1/2, weshalb die Höhe der Kopfzeile gleich bleibt.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Anmelden" data-user-sign-in></sf-button>';
    result.textContent = 'Gast: In der Kopfzeile steht „Anmelden“.';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Anna Berger, Benutzermenü" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Abmelden" data-user-sign-out></sf-button>';
    result.textContent = 'Angemeldet: Anstelle der Schaltfläche erscheint der Avatar.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
