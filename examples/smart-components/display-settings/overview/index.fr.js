// Le panneau inscrit le choix sur <html>. Le noyau l’applique à tout le site.
// La page écoute les changements pour les annoncer. Dans ce cadre isolé,
// les réglages sont perdus au rechargement.
const names = {scheme: 'palette de couleurs', textScale: 'taille du texte', textSpacing: 'espacement', images: 'images', motion: 'animations', font: 'police', links: 'liens'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'L’affichage standard a été rétabli.'
    : `Modification: ${names[setting] ?? setting}. Texte ${settings.textScale} %.`;
});
