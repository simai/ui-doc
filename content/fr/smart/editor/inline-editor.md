---
title: "Édition sur place"
description: "Modifiez les titres et les paragraphes directement sur la page et récupérez les données dans le modèle content."
---

# Édition sur place

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

L’éditeur intégré permet de modifier les titres et les paragraphes (`content.heading` et `content.paragraph`) directement sur la page. Il prend en charge les fonctionnalités du modèle content : gras, italique, code, liens et composants intégrés (`badge`, `kbd`, `icon` et `button`). Le modèle ne prévoit pas de listes. L’éditeur transmet les modifications sous forme de données content ; l’application gère le rendu HTML.

## Exemple

:::example {id="smart-components/inline-editor/overview" label="Modifier les conditions de livraison"}
:::

## Balisage

Le composant n’ajoute aucun élément visible. Placez `<sf-editor-inline>` dans la page pour que le chargeur de SIMAI Framework récupère le code de l’éditeur à la demande.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Livraison en ville — <strong>gratuite</strong>.</p>
```

Aucun attribut n’est obligatoire : l’appel JavaScript désigne la cible. Démarrez l’édition avec `SF.Composition.startInlineEdit(element, options)` ou la méthode `edit({element, options})` de l’élément. Un appel avant le chargement échoue avec `inline_editor_not_loaded` ; attendez d’abord `customElements.whenDefined('sf-editor-inline')`. Si une session d’édition est déjà en cours sur la cible, un nouvel appel échoue avec `inline_edit_active`.

## Comportement

### Paramètres d’édition

- `content` : modèle content actuel. En son absence, l’éditeur lit le texte de l’élément ;
- `nodeId` : `id` du nœud Document transmis dans les événements ;
- `label` : nom accessible du champ d’édition, par exemple « Paragraphe » ;
- `marks` : mises en forme autorisées parmi `strong`, `em`, `code` et `strike` ;
- `links` : `false` désactive les liens ;
- `messages` : libellés personnalisés de la barre de mise en forme ;
- `toolbar` : visibilité de la barre de mise en forme. `'selection'` (par défaut) l’affiche au-dessus du texte sélectionné, uniquement pendant la sélection. `'session'` la laisse au-dessus de l’élément pendant toute l’édition. Sur téléphone (largeur inférieure à `md`), les deux modes affichent une barre d’icônes au-dessus du clavier virtuel pendant toute l’édition ;
- `enter` : effet de `Enter`. `'save'` valide la modification par défaut. `'new-block'` convient à un éditeur de blocs où Entrée crée un bloc : le texte avant le curseur est enregistré et `next` dans `sf-editor-inline-change` contient le texte suivant pour créer le prochain bloc. `Shift+Enter` insère un saut de ligne. La perte du focus valide l’édition dans les deux modes.

La barre de mise en forme répartit les boutons à icône de taille `1/2` en groupes (mise en forme, puis lien), avec un espacement de 4 et un séparateur entre les groupes. Les commandes en surplus passent dans « ⋯ », le menu « Plus ».

L’appel renvoie `{element, commit, cancel, value}`. `commit()` et `cancel()` terminent l’édition depuis le code ; `value()` renvoie le modèle actuel.

Dans cet exemple, le titre autorise uniquement l’italique (`marks: ['em']`) et refuse les liens (`links: false`). `Ctrl+B` et le collage d’un lien restent sans effet. Le journal affiche les événements d’édition.

:::example {id="smart-components/inline-editor/options" label="Titre avec italique uniquement" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Événements

Les événements sont émis sur l’élément modifié et remontent jusqu’à `document` :

- `sf-editor-inline-input` : `{id, content}` après chaque modification ;
- `sf-editor-inline-change` : `{id, content}` avec `Enter` ou à la perte du focus. Avec `enter: 'new-block'`, `Enter` transmet `{id, content, next}` ;
- `sf-editor-inline-cancel` : `{id}` avec `Escape`. Le HTML initial de l’élément est restauré à l’identique.

Enregistrez le résultat de `commit` selon vos règles de gestion des révisions, validez le Document et actualisez le rendu de la page.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Paragraphe',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

Le journal de l’exemple précédent affiche ces événements.

### Composants intégrés

Un composant intégré occupe une seule position du curseur. Son contenu interne n’est pas modifiable, il ne reçoit pas de mise en forme et ne peut pas faire partie d’un lien. Une flèche le franchit d’un pas, `Backspace` et `Delete` le suppriment en entier et une sélection peut l’englober. Un copier-coller dans l’éditeur conserve le composant. Le collage de `<kbd>`, `<sf-badge>`, `<sf-icon>` ou `<sf-button>` avec les attributs déclarés produit également un composant. Une entrée inconnue est conservée à l’identique et représentée par un emplacement réservé pendant l’édition. Consultez [Composants intégrés](/fr/guide/layouts/content-and-data/structured-text/#composants-en-ligne) pour les composants et les réglages autorisés.

Supprimez la touche `Ctrl+S` d’une pression sur `Backspace`, ou copiez l’icône et collez-la à la fin du paragraphe : le composant est conservé.

:::example {id="smart-components/inline-editor/components" label="Touche et icône dans un paragraphe" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Sécurité

- L’éditeur accepte uniquement les adresses relatives, les ancres et les protocoles `http`, `https`, `mailto` ou `tel`. Il refuse les autres adresses.
- Le collage depuis Word ou une page web conserve seulement les mises en forme autorisées. Tout élément absent du modèle content ou de `marks` est écarté.
- Les événements contiennent des données du modèle. Le Document reçoit ainsi uniquement les éléments de contenu validés par ce modèle.

## Accessibilité

- Pendant l’édition, l’élément devient un champ `role="textbox"` avec une bordure visible et le nom accessible défini par `label`. Renseignez `label` dans la langue de la page.
- `Ctrl+B`, `Ctrl+I` et `Ctrl+E` (`Cmd` sur Mac) basculent respectivement le gras, l’italique et le code. `Ctrl+K` ouvre le champ d’adresse du lien.
- `Ctrl+Z` annule une modification ; `Ctrl+Shift+Z` et `Ctrl+Y` la rétablissent.
- Les boutons de la barre de mise en forme possèdent `aria-pressed` et une infobulle indiquant le raccourci clavier.
- La barre de mise en forme compte pour un seul arrêt de `Tab`. `Tab` revient au dernier bouton visité. `←` et `→` parcourent les boutons dans le sens de lecture et bouclent d’une extrémité à l’autre. `Home` et `End` atteignent les extrémités. `Escape` depuis la barre rend le focus au texte. Le champ et les boutons du dialogue de lien conservent leur comportement habituel.
- `Enter` valide la modification. Avec `enter: 'new-block'`, il valide le texte avant le curseur et transmet la suite dans `next`. `Escape` annule et la perte du focus valide. La saisie avec un éditeur de méthode d’entrée (IME) peut se dérouler sans interruption.
- Les libellés de la barre suivent la langue de la page. Le paquet du Framework inclut un dictionnaire français pour ce composant.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `edit(args: object)` | objet | Démarre l’édition d’un élément du canevas (`SF.Composition.startInlineEdit`). Paramètres : `content`, `nodeId`, `label`, `marks`, `links`, `messages`, `toolbar` (`selection` pour afficher la barre au-dessus du texte sélectionné uniquement, par défaut ; `session` pour la laisser au-dessus de l’élément pendant toute l’édition) et `enter` (`save` pour valider avec Entrée, par défaut ; `new-block` pour valider le texte avant le curseur et transmettre le reste dans `next` afin de créer un nouveau bloc). Sur téléphone, la barre d’icônes reste au-dessus du clavier virtuel pendant toute l’édition. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | Le texte a changé pendant l’édition. L’événement est émis sur l’élément en cours d’édition. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Modification validée par Entrée ou à la perte du focus. L’événement contient les données à enregistrer et est émis sur l’élément modifié. Avec `enter: 'new-block'`, Entrée enregistre le texte avant le curseur et `detail` contient aussi `next` pour donner au bloc suivant de l’application le texte restant. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Modification annulée avec Échap. L’élément affiche de nouveau son HTML initial et émet cet événement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-editor-inline>`, contrat `smart.editor-inline`, version `1.13.2` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Le composant n’ajoute aucun rôle spécifique pour les lecteurs d’écran et fournit lui-même son nom. Commandes au clavier : `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter` et `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-inline` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-inline` |

## Voir aussi

- [Calque de l’éditeur](/fr/smart/editor/composition-overlay/) — choisir le nœud dont le texte sera modifié.
- [Édition du texte sur place](/fr/guide/layouts/editor/inline-text/) — démarrer l’édition depuis l’éditeur de pages et enregistrer le résultat.
