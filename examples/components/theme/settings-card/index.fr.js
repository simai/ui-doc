// Sur votre site, le thème ne demande aucun script : Core relie les .sf-theme-button
// et le groupe theme-switch, applique theme-light ou theme-dark sur <html> et mémorise
// le choix. La documentation gère son propre thème (SF_BOOT_CONFIG.theme =
// false). L’exemple applique donc le thème choisi à sa carte.
const root = document.querySelector('[data-solution-theme="settings"]');
const card = root?.querySelector('[data-theme-card]');
const result = root?.querySelector('[data-theme-result]');
const names = {system: 'réglage du système', light: 'clair', dark: 'sombre'};
const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let preference = 'system';

const show = (theme, chosen) => {
  if (result) result.textContent = `Choix : ${names[chosen] ?? chosen} · thème appliqué : ${names[theme]}`;
};

const applyToCard = async (chosen) => {
  preference = chosen;
  const theme = chosen === 'system' ? systemTheme() : chosen;
  card.classList.toggle('theme-dark', theme === 'dark');
  card.classList.toggle('theme-light', theme !== 'dark');
  // Sur votre site, Core gère directement ces contrôles.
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

// La configuration de démarrage de la documentation peut être disponible après ce script.
// La vérification s’exécute donc au chargement de la page, puis à chaque clic.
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
