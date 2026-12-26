// The panel writes the choice on <html>; the core styles of the site show it
// on every page. The page only listens to say what changed. In this example
// frame the browser keeps nothing: the choice lasts until the page reloads.
const names = {scheme: 'color scheme', textScale: 'text size', textSpacing: 'spacing', images: 'images', motion: 'motion', font: 'font', links: 'links'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'Standard view restored.'
    : `Modified: ${names[setting] ?? setting}. Text ${settings.textScale} %.`;
});
