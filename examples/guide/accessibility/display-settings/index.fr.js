// Le panneau applique les préférences à <html>. Dans cet aperçu isolé, elles
// restent actives jusqu’au rechargement. Le texte ci-dessous annonce le réglage modifié.
const labels = {
  "label-text": "Réglages d’affichage",
  "text-label": "Texte",
  "text-smaller": "Réduire la taille du texte",
  "text-larger": "Augmenter la taille du texte",
  "text-smaller-mark": "A−",
  "text-larger-mark": "A+",
  "text-value": "{value} %",
  "colour-label": "Couleur",
  "scheme-site": "Couleurs du site",
  "scheme-black-on-white": "Noir sur blanc",
  "scheme-white-on-black": "Blanc sur noir",
  "scheme-yellow-on-black": "Jaune sur noir",
  "scheme-blue-on-sky": "Bleu sur bleu clair",
  "scheme-brown-on-cream": "Brun sur crème",
  "colour-system": "Les couleurs sont définies par votre appareil",
  "spacing-label": "Espacement",
  "spacing-normal": "Normal",
  "spacing-wide": "Élargi",
  "images-label": "Images",
  "images-colour": "Couleur",
  "images-grey": "Niveaux de gris",
  "images-hide": "Masquer",
  "motion-label": "Animations",
  "motion-system": "Selon l’appareil",
  "motion-reduce": "Arrêter",
  "motion-device": "Votre appareil réduit déjà les animations",
  "font-label": "Police",
  "site-font": "Police du site",
  "sans-font": "Sans empattement",
  "serif-font": "Avec empattement",
  "links-label": "Liens",
  "underline-links": "Souligner",
  "reset-text": "Affichage standard",
  "skip-link-text": "Aller au contenu"
};
function registerLabels() {
  window.SF.language.register('sf-display-settings', 'fr', labels);
}
if (window.SF?.language?.register) registerLabels();
else window.addEventListener('sf-loader-init', registerLabels, {once: true});

const names = {scheme: 'palette', textScale: 'taille du texte', textSpacing: 'espacement', images: 'images', motion: 'animations', font: 'police', links: 'liens', reset: 'affichage standard'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'Affichage standard rétabli'
    : `Réglage modifié : ${names[setting] ?? setting}. Taille du texte : ${settings?.textScale ?? 100} %.`;
});

// Cet aperçu Docara reçoit une taille de police racine en style en ligne.
// Laissez la règle de Core gérer le grossissement tant qu’il est actif.
// Un site ordinaire n’a pas besoin de cette adaptation.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
