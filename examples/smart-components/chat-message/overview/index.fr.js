// L’hôte fournit le message. Le composant l’affiche et signale les actions de l’utilisateur. Cet exemple ne charge aucune donnée.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>Congés</h2><p>Congés annuels — <strong>28 jours calendaires</strong>[1]. Le report se fait sur demande[2].</p><ul><li>Article <code>du Code du travail russe 115</code></li></ul>',
    text: 'Congés annuels — 28 jours calendaires[1]. Le report se fait sur demande[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Règlement sur les congés', excerpt: 'Le salarié bénéficie d’un congé annuel payé de 28 jours calendaires.'},
      {n: 2, kind: 'web', title: 'Code du travail russe, article 124'},
    ],
    summary: {text: 'J’ai trouvé 2 sources et vérifié la réponse'},
  };
};

initialize();
