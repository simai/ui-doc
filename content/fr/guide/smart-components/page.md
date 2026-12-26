---
title: "Intégration dans une page"
description: "Pilotez un composant Smart en HTML et en JavaScript avec les attributs, les propriétés, les événements de changement, les requêtes annulables et les boutons data-sf-action."
---

# Intégration dans une page

Un composant Smart peut être utilisé directement dans le balisage ou en JavaScript, sans assemblage. Passez les réglages par attributs ou propriétés, lisez les valeurs sur l’élément, écoutez les événements DOM et déclenchez les actions par les méthodes de l’élément ou par des boutons munis de `data-sf-action`.

## Ajouter un composant à une page

La distribution `ui` comprend des composants Smart dans `distr/smart/`. Loader les localise en utilisant `window.sfPath`, que le modèle de projet définit une fois avant le chargement de `core.js`. Voir [Ordre de chargement](/fr/guide/connection/project-setup/#ordre-de-chargement) et [Paramètres mondiaux](/fr/guide/connection/project-setup/#paramètres-globaux). Inclure ces trois lignes dans la tête de page :

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Une fois Core chargé, ajouter la balise de composant à la page :

:::internal_preview {size="tall" title="Exemple en direct"}
[Ouvrez la démo](/fr/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.fr.html" lang="html" title="index.html"}
:::

Lorsque Loader trouve `<sf-button>`, il charge le bouton intelligent et ses dépendances. Il prend également des éléments ajoutés plus tard, comme le balisage reçu du serveur.

- Le premier composant Smart charge le [durée d'exécution partagée](/fr/guide/smart-components/runtime/) une fois pour la page.
- Pin Core et composants Smart à la même version. Utilisez tous les fichiers de cette version. Voir [Dossier de sortie et de sortie](/fr/guide/connection/delivery/#version-et-fiche-de-version).
- Pour utiliser un composant d'un paquet, déclarez le paquet dans `SF_BOOT_CONFIG.packages` avant de charger Core , puis ajoutez la balise composant . Si le paquet est absent de la configuration , Loader saute le composant et enregistre la balise et la raison dans la console . Ceci s'applique à `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>`, et d'autres composants du paquet `pro`. Voir [Paquet préconstruit `pro`](/fr/guide/introduction/structure/#paquet-pro-précompilé) et [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/).

## Attendez la définition de l'élément

Si votre script doit utiliser un élément dès qu'il apparaît sur la page, attendez que son tag soit défini :

```js
await SF.whenDefined('button'); // même que les éléments custom.whenDefined('sf-bouton')
const button = document.querySelector('sf-button');
```

- Attendre même si le script du composant a déjà été chargé. La balise ne peut être définie qu'après que le temps d'exécution partagé est disponible.
- Les paramètres et les valeurs sont prêts à être utilisés dès que l'étiquette est définie.
- `SF.whenDefined()` ne charge pas le composant. Si la balise est absente de la page, la promesse reste en suspens. Pour créer un nouvel élément, utilisez `await SF.createAsync('button')`. Voir [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur).
- L’élément émet l’événement de base `sf-after-render` après chaque rendu. Voir [Interface de base](/fr/guide/smart-components/model/#interface-de-base).

## Exemple

```html
<sf-switch id="notify" label="Notifications" name="notify"></sf-switch>

<sf-modal id="confirm" heading="Delete record?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Supprimer</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Membre de l'interface | Comment l'utiliser sur la page |
|:---|:---|
| Configuration | Définir un attribut tag comme `label` ou `size`. Listes de passage et objets comme propriétés, par exemple `element.items = [...]`. |
| Valeur | Lisez une propriété sur l'élément, comme `element.checked` ou `element.selected`. |
| Événement | Appelez `addEventListener` sur l'élément. |
| Décision | Appelez une méthode comme `element.open()` ou utilisez un bouton avec `data-sf-action="<id>.<action>"`. |

## Noms des événements

Les noms d'événement et les charges utiles proviennent de la [Vocabulaire partagé](/fr/guide/smart-components/names/). Le manifeste déclare un événement avec un **verbe** tel que `close`, `saved`, ou `change`. La construction dérive le nom d'événement DOM :

| Genre | Modèle | Exemple |
|:---|:---|:---|
| Demande | `<tag>-<verb>` | `sf-view-properties-close` |
| Événement de fin | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| Événement de trait partagé | `sf-<trait>-<verb>` avec `tag` dans `detail` | `sf-field-reset` |
| Événement du navigateur natif | Nom natif lorsque `"carries": "native"` | `change`, `input` |
| Événement du module de partenariat | `<tag>-<verb>` avec le préfixe du paquet | `acme-map-pick` |

Les règles d'assemblage reçoivent l'événement sous `<role>.<verb>`. Entrez seulement le verbe dans la liste manifeste `events`. Un nom `sf-…` il y a une erreur parce que la compilation génère ce nom. Marquez un verbe spécifique à un composant avec `"own-verb": true` et stockez son label faisant face à l'utilisateur dans le fichier de langue sous `events.<name>.label`.

- `detail` est toujours un objet, comme dans `select {ids}` et `delete {ids, revisions}`.
- Inclure uniquement les identifiants et les données dans `detail`. Laisser les éléments DOM hors de la charge utile.
- Les noms d’événements ne contiennent ni deux-points ni suffixe `-intent`. Pendant l’adoption de la nouvelle convention, les anciens noms `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset` et `sf-code-input:complete` restent utilisables sous forme d’alias assortis d’une échéance.
- Chaque action produit un événement, envoyé par le composant qui possède l'action. Une étape de l'assemblage `emit` crée un événement d'assemblage distinct. Il ne transmet pas un événement partie sous le nom de l'assemblage.

## L'événement de changement

`change` signale une action **user** : l'utilisateur a modifié une valeur directement ou a appuyé sur un bouton qui a invoqué une action comme la réinitialisation.

- La configuration d'une valeur externe par un réglage, une action ou une réinitialisation de formulaire ne renvoie pas une notification de changement. Les champs HTML natifs se comportent de la même manière.
- Une règle d'assemblage qui doit également observer des changements externes écoute `data.<key>` sur la clé liée à la valeur.
- Un champ de formulaire peut utiliser les événements natifs `input` et `change` (`"carries": "native"`). Ils doivent atteindre l'élément hôte. Lisez la valeur de l'hôte dans l'auditeur parce que `event.target` peut être l'entrée interne.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Lisez la valeur de l'hôte; event.target peut être une entrée interne.
  console.log(quantity.value);
});
```

## Demandes annulables

Déclarez `"cancelable": true` lorsqu'un composant dépêche un événement **avant** et attend une décision.

| Qui peut décliner | Comment |
|:---|:---|
| Page | Appelez `event.preventDefault()`. |
| Règle de l’Assemblage | Utilisez l'étape `refuse`. Voir [Règles](/fr/guide/smart-components/rules/). |

Si la requête est refusée, l'action retourne `refused`. Exemples de réinitialisation d'un champ à sa valeur héréditaire et de fermeture d'une fenêtre.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // garder la boîte de dialogue ouverte
  }
});
```

## Boutons avec `data-sf-action`

Définissez `data-sf-action="<element ID>.<action>"` sur un bouton page pour invoquer une action sans écrire JavaScript. Les actions disponibles sont générées à partir de la liste `actions` du composant.

```html
<sf-drawer id="filters" label="Filtres">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filtres</button>
<button type="button" data-sf-action="orders.refresh">Aggiorner la liste</button>
```

Le contenu de l’emplacement simple utilise également cet attribut pour demander une action de son assemblage. Voir [Emplacements](/fr/guide/smart-components/slots/).

## Mesure d'un élément

De nombreux composants Smart utilisent `display: contents`. Leurs enfants ont des dimensions, mais l'hôte occupe zéro pixel. Par exemple, `<sf-button>` peut avoir un `offsetHeight` de `0` même si son bouton est visible et fonctionne. Dans les tests automatisés et les outils d'IA, mesurer le contenu rendu, comme `element.querySelector('button')`, ou le premier élément enfant.

Les styles définis sur le tag atteignent toujours le balisage rendu. Outre `display: contents`, le balisage conserve des styles hérités pour la couleur, la police (sauf la taille de la police), l’alignement et le retour à la ligne du texte et `direction`, ainsi que toutes les propriétés personnalisées de `--sf-…`. Le balisage du composant hérite des styles fournis par un attribut `style`, `element.style.color`, ou `element.style.setProperty('--sf-…', …)`. La taille de la police est exclue de l'hôte pour éviter d'appliquer une taille relative deux fois.

## Limites de l'interface de page

- Lisez l'état par des valeurs. L'interface n'a pas de méthodes de getter.
- Écoutez les événements de l’assemblage. Ses parties sont internes à l’assemblage.
- L'état est visible dans le balisage sans classes d'état ajoutées par un script. Voir [Balisage et modèles](/fr/guide/smart-components/markup/).

## Voir aussi

- [Modèle de composant](/fr/guide/smart-components/model/) décrit les quatre parties de l'interface.
- [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/) explique l'ordre de chargement.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) couvre les raisons de la clôture et de l'événement `<tag>-close`.
- [Noms et vocabulaire commun](/fr/guide/smart-components/names/) liste les verbes d'événements et leurs charges utiles.
