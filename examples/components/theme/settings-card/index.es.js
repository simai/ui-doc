// En tu página, el tema funciona sin código adicional. Core conecta cada .sf-theme-button y
// el grupo theme-switch, aplica theme-light o theme-dark a <html> y guarda
// la selección. Esta documentación conserva su propio tema (SF_BOOT_CONFIG.theme =
// false), por lo que el ejemplo aplica el tema elegido a su propia tarjeta.
const root = document.querySelector('[data-solution-theme="settings"]');
const card = root?.querySelector('[data-theme-card]');
const result = root?.querySelector('[data-theme-result]');
const names = {system: 'según el sistema', light: 'clara', dark: 'oscura'};
const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let preference = 'system';

const show = (theme, chosen) => {
  if (result) result.textContent = `Selección: ${names[chosen] ?? chosen} · Tema activo: ${names[theme]}`;
};

const applyToCard = async (chosen) => {
  preference = chosen;
  const theme = chosen === 'system' ? systemTheme() : chosen;
  card.classList.toggle('theme-dark', theme === 'dark');
  card.classList.toggle('theme-light', theme !== 'dark');
  // Así gestiona Core los controles en tu propia página.
  root.querySelectorAll('.sf-theme-button[data-theme]').forEach((button) => {
    const checked = button.dataset.theme === chosen;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(checked));
    button.classList.toggle('active', checked);
  });
  root.querySelectorAll('.sf-theme-button:not([data-theme])').forEach((button) => {
    button.querySelector('.sf-icon').textContent = theme === 'dark' ? 'dark_mode' : 'light_mode';
  });
  const group = root.querySelector('sf-segmented[theme-switch]');
  if (group) group.value = chosen;
  show(theme, chosen);
};

// La configuración inicial de la documentación puede llegar después de este script. La comprobación
// se ejecuta al terminar la carga de la página y cada vez que se hace clic.
const docsKeepTheme = () => window.SF_BOOT_CONFIG?.theme === false;

root?.addEventListener('click', (event) => {
  if (!docsKeepTheme()) return;
  const button = event.target.closest('.sf-theme-button, sf-segmented[theme-switch] button');
  if (!button) return;
  if (button.dataset.theme) return applyToCard(button.dataset.theme);
  const group = button.closest('sf-segmented');
  if (group) {
    const index = [...group.querySelectorAll('button')].indexOf(button);
    return applyToCard(group.themeItems?.[index]?.value ?? ['system', 'light', 'dark'][index]);
  }
  return applyToCard(card.classList.contains('theme-dark') ? 'light' : 'dark');
}, true);

const start = async () => {
  if (root?.querySelector('sf-segmented')) await customElements.whenDefined('sf-segmented');
  if (docsKeepTheme()) return applyToCard(preference);
  card?.classList.remove('theme-light');
  window.addEventListener('sf-theme-change', (event) => show(event.detail.theme, event.detail.preference));
  show(document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light', window.SF?.Loader?.themePreference ?? 'system');
};

if (document.readyState === 'complete') start();
else window.addEventListener('load', start, {once: true});
