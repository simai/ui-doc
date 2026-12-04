// Le conteneur est présent dès le chargement et sert de région dynamique.
// Le lecteur d’écran annonce les notifications qui y sont ajoutées. Il est donc inutile
// d’attribuer un rôle à chaque notification. Le conteneur règle la position, l’ordre et
// l’espacement. Chaque notification se retire à la fermeture ou à l’expiration du délai.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'Brouillon enregistré');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'Fermer le message');
    container.append(toast);
  });
};

initializeToastContainer();
