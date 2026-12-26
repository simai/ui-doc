// La barre ne conserve rien. La page reçoit l’action de l’utilisateur et la mémorise.
// Le journal sous l’aperçu affiche chaque événement. Ici, la page
// annule la navigation pour que l’exemple reste visible.
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
