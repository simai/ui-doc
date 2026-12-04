// A guest sees one button in the same place. After sign-in the page puts the
// avatar there; the header keeps its height because both are size 1/2.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="Sign in" data-user-sign-in></sf-button>';
    result.textContent = 'Guest: the header shows Sign in.';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="AB" hue="auto" size="1/2" aria-label="Anna Belova, user menu" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="Sign out" data-user-sign-out></sf-button>';
    result.textContent = 'Signed in: the avatar replaces the button.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
