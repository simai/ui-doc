// La page hôte conserve les valeurs, enregistre les modifications et affiche
// le résultat du rendu dans ses propres conteneurs.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// SF.whenFieldRenderers est disponible après le démarrage du chargeur.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // Aucune balise Smart ne charge cet ensemble. La méthode le charge depuis la base Smart
  // et attend son enregistrement.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI : paiements', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'Titre', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'Poids', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'Statut', propertyType: 'choice', options: [
      {value: 'live', label: 'Publié', color: 'success'},
      {value: 'draft', label: 'Brouillon', color: 'warning'},
    ]},
    public: {key: 'public', label: 'Accessible à tous', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // Pour null et `nothing`, aucune valeur n’est à afficher : la page montre un tiret.
  const row = (label, content) => html`
    <div class="flex gap-1 items-cross-center">
      <span class="color-on-surface-variant">${label}</span>
      ${content === null || content === undefined || content === SF.nothing ? '—' : content}
    </div>`;

  function showValues() {
    render(Object.values(fields).map((field) =>
      row(field.label, set.renderViewField(field, values[field.key]))), demo.querySelector('[data-field-view]'));
  }

  showValues();
  render([
    row(fields.title.label, set.renderEditField(fields.title, values.title, host, {size: '1/2'})),
    row(fields.public.label, set.renderEditField(fields.public, values.public, host, {size: '1/2'})),
  ], demo.querySelector('[data-field-edit]'));
  demo.querySelector('[data-field-cell]').textContent =
    `renderCellField(status, 'live') →\n${JSON.stringify(set.renderCellField(fields.status, 'live'), null, 2)}`;
}

start().catch((error) => { log.textContent = error.message; });
