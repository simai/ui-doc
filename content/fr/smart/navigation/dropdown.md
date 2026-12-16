---
title: "Liste déroulante"
description: "Sélectionnez une ou plusieurs valeurs dans une liste avec recherche, groupes et présentation en grille."
---

# Liste déroulante

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

La liste déroulante permet de rechercher et de sélectionner une ou plusieurs valeurs. Utilisez-la lorsque les options sont trop nombreuses pour des [boutons radio](/fr/smart/forms/radio/) ou des [cases à cocher](/fr/smart/forms/checkbox/), ou pour afficher la sélection sous forme d’étiquettes.

Équivalent CSS pour un balisage statique sans JavaScript : [Liste déroulante](/fr/components/navigation/dropdown/).

## Exemple

:::example {id="smart-components/dropdown/overview" label="Sélection" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Balisage

Le champ nécessite un nom, un libellé et des entrées définies par ses enfants [Entrées de la liste](/fr/smart/content/list-item/) :

```html
<sf-dropdown name="status" label="Statut" placeholder="Sélectionnez un statut">
  <sf-list-item value="open" text="Déplié"></sf-list-item>
  <sf-list-item value="done" text="Prêt."></sf-list-item>
</sf-dropdown>
```

`name` est le nom de la valeur envoyée avec le formulaire. `label` est le libellé visible du champ. `placeholder` invite à choisir une valeur et complète le libellé. `search-placeholder` concerne uniquement le champ de recherche dans la liste ouverte ; son texte français est « Rechercher ».

`aria-label` sur `<sf-dropdown>` remplace le libellé visible comme nom accessible. Réservez-le aux adaptateurs exigeant un nom distinct et conservez le sens localisé de `label`. Pour une barre d’outils compacte, gérez le masquage visuel du libellé dans sa mise en page.

Les entrées peuvent aussi provenir d’un tableau fourni à la propriété `options` au lieu des enfants `sf-list-item`.

`help` ajoute un « ? » après le libellé et ouvre une explication. La ligne conserve sa hauteur. Le nom accessible précise le sujet, par exemple « En savoir plus : zone de livraison ». `hint` ajoute une aide sous le champ.

## Variantes

### Apparence du champ

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

Utilisez `appearance` pour choisir `bordered` (par défaut pour les champs), `filled`, ou `band` pour une bande grise pleine largeur sans bordure.

:::example {id="smart-components/dropdown/appearance" label="Champ encadré et champ rempli"}
:::

### Afficher la sélection

`multiple`, `mode` • [référence](#attributs)

Activez `multiple` pour plusieurs valeurs. Utilisez `mode="tag"` pour afficher les sélections comme tags ou `select` (par défaut) pour une ligne d’étiquettes.

Avec `multiple`, chaque entrée comporte une case : la sélection se distingue autrement que par la couleur du fond. Lorsqu’une entrée possède une icône, une couleur ou un avatar, cette illustration occupe la place de la case.

:::example {id="smart-components/dropdown/mode" label="Afficher la sélection"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Choisissez `size` de `1/2`, `1` (par défaut), ou `2` pour correspondre à d’autres champs de formulaire.

:::example {id="smart-components/dropdown/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), le champ et les options de la liste descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/dropdown/density" label="Normale et compacte" preview=inline}
:::

### Grille d’options

`layout`, `columns` • [référence](#attributs)

Avec `layout="grid"`, plusieurs options tiennent sur une ligne. `columns` en fixe le nombre. Une longue grille défile dans la hauteur définie par `--sf-dropdown--grid-height`. Chaque cellule correspond à un contrôle de même taille. Avec un déclencheur personnalisé, la grille prend la largeur de ses colonnes. La cellule montre l’image ; le libellé permet la recherche et apparaît au survol. Cette présentation convient aux catalogues d’icônes.

:::example {id="smart-components/dropdown/grid" label="Grille d’options"}
:::

### Groupes

`options` • [référence](#attributs)

`group` dans les données `options` ou l’attribut `group` de `sf-list-item` précise le groupe de l’entrée. Les entrées successives ayant la même valeur `group` sont réunies sous un titre. Une longue liste reste ainsi lisible sans répéter le nom du groupe sur chaque ligne.

:::example {id="components/dropdown/groups" label="Options regroupées"}
:::

### Déclencheur personnalisé

Le déclencheur standard comporte un cadre, le libellé de la valeur sélectionnée et un chevron. Pour ouvrir la liste depuis un autre contrôle, par exemple un bouton « + » dans l’en-tête d’un groupe ou un bouton à icône, placez-le dans `slot="trigger"`. Le composant gère le clic et le site définit l’apparence du déclencheur. La largeur de la liste peut alors différer de celle du bouton.

:::example {id="components/dropdown/trigger" label="Liste ouverte depuis un bouton à icône"}
:::

## États

### Sélectionné

`value` • [référence](#attributs)

Définissez `value` à la valeur lisible par machine sélectionnée. Le champ affiche l’étiquette correspondante.

:::example {id="smart-components/dropdown/state-selected" label="Champ avec une valeur sélectionnée."}
:::

### Indisponible

`disabled` • [référence](#attributs)

Définir `disabled` pour empêcher l’ouverture de la liste.

:::example {id="smart-components/dropdown/state-disabled" label="Champ désactivé"}
:::

### Obligatoire.

`required` • [référence](#attributs)

Définir `required` pour exiger une sélection dans le formulaire.

:::example {id="smart-components/dropdown/state-required" label="Champ obligatoire en formulaire."}
:::

### Texte explicatif du libellé

`help` • [référence](#attributs)

Une explication facultative s’ouvre à l’aide du « ? » placé après le libellé.

:::example {id="smart-components/dropdown/help" label="Un point d’interrogation près du libellé"}
:::

### Erreur

`invalid`, `error-message` • [référence](#attributs)

L’erreur suit le style de [zones de saisie](/fr/smart/forms/inputs/#erreur) : bordure de la couleur d’erreur (fond d’erreur pour le style rempli) et message sous le champ, sans icône. La page définit et efface l’erreur avec les attributs `invalid` et `error-message` ou la méthode `setError({message})`. Un message vide la supprime. Cliquez sur « Enregistrer » sans statut, puis sélectionnez un statut pour effacer l’erreur.

:::example {id="smart-components/dropdown/state-error" label="Statut avec erreur" preview=sandbox log_console=true log_open=false}
:::

## Comportement

### Valeur et libellé

La propriété `value` renvoie la valeur machine sous forme de chaîne. Avec `multiple`, les valeurs sont séparées par des virgules. Sans sélection, la chaîne est vide. Affectez à `value` une chaîne ou un tableau de chaînes pour sélectionner les entrées correspondantes. La liste n’a pas de bouton d’effacement : affectez `value = ''` par code. Aucun événement `change` n’est émis. Remplacer le tableau `options` actualise les entrées et conserve la sélection si elle existe toujours.

Sélectionner une entrée ou retirer une étiquette émet `change`, qui remonte dans le DOM. Son `event.detail` contient les champs suivants.

| Champ | Contenu |
|:---|:---|
| `value` | Valeur de l’entrée activée, ou chaîne vide lorsqu’une étiquette est retirée |
| `label` | Libellé de l’entrée activée, ou chaîne vide lorsqu’une étiquette est retirée |
| `values` | Le tableau de toutes les valeurs sélectionnées après modification. |
| `item` | Les données de l’élément activé, ou `null` après avoir supprimé une balise |
| `root` | Élément `<sf-dropdown>` |
| `multiple` | `true` si la sélection multiple est activée |

`root` est une référence à un élément du DOM. `detail` ne peut donc pas être sérialisé en JSON : `JSON.stringify(event.detail)` rencontre une référence circulaire. Enregistrez ou transmettez seulement les champs utiles, par exemple `value`, `label` et `values` :

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

`event.detail.values` et `event.target.value` donnent la sélection complète après modification. Choisir à nouveau une entrée déjà sélectionnée ne déclenche pas `change`. Avec `multiple`, cette action désélectionne l’entrée et émet `change`.

Seul le composant émet `change` sur son élément. Il arrête la propagation du `change` natif de son champ de recherche. Un gestionnaire sur un ancêtre, tel que le formulaire, reçoit aussi les `change` des autres champs et doit donc vérifier `event.target`.

`selectedOptions` renvoie les données des entrées sélectionnées, comme `event.detail.item`. `triggerText` renvoie les libellés séparés par des virgules, tels qu’ils apparaissent dans le champ. Avec `mode="tag"`, cette chaîne reste vide puisque des étiquettes portent la sélection.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Liste dans un volet ou une fenêtre

La liste ouverte traite `Escape`. La page porte alors le marqueur commun `data-sf-popover-open` et le volet, la boîte de dialogue ou la barre d’enregistrement laisse passer `Escape`. La première pression ferme la liste ; la suivante ferme le volet ou la fenêtre qui la contient.

## Cas d’utilisation

### Langue dans les réglages du profil

Lorsque la langue fait partie des réglages, proposez un champ de formulaire. Une liste avec recherche accepte autant de langues que nécessaire. Affichez chaque langue sous son propre nom, par exemple « English », pour que le lecteur puisse la reconnaître. Sur `change`, la page appelle `SF.language.use(value)` et enregistre le choix. SIMAI Framework laisse la persistance à l’application.

[Sélecteur de langue](/fr/smart/navigation/language/) avec `mode="field"` génère ce champ sans code supplémentaire, appelle `SF.language.use()` et enregistre le choix avec `remember="site"`.

:::example {id="smart-components/dropdown/language" label="Langue"}
:::

## Accessibilité

- Chaque liste déroulante doit avoir un nom accessible : fournissez un libellé visible, `label` ou `aria-label`. `placeholder` seul ne suffit pas.
- Le déclencheur constitue un arrêt `Tab`. Les flèches ouvrent la liste et parcourent ses entrées. `Home` et `End` atteignent la première et la dernière. `Enter` ou `Space` sélectionne l’entrée. `Escape` ferme la liste et rend le focus au déclencheur, en laissant ouvert le volet ou la boîte de dialogue qui la contient.
- Le champ de recherche conserve le comportement normal `Home` et `End` lors de l’édition du texte.
- Dans `slot="trigger"`, fournissez un bouton nommé. Donnez un `aria-label` au déclencheur à icône seule.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `appearance` | chaîne de caractères | `bordered` | `filled`, `bordered`, `band` | `bordered` est le style de champ par défaut. `filled` est également disponible. `band` affiche une bande grise pleine largeur sans bordure ni arrondi, de la hauteur de l’en-tête de recherche (48 px ou 44 sur téléphone), avec un trait fin en bas. Le texte et le chevron s’alignent sur les entrées. Le fond s’assombrit au survol, pendant l’ouverture et après sélection. `--sf-dropdown-background-color` le colore ; `--sf-dropdown-band-edge` étend la bande dans la marge du panneau. L’ancien nom `outlined` conserve le rendu de `bordered` jusqu’au 1er janvier 2027, avec un signalement dans `SF.deprecations` et une fois par page dans la console. |
| `columns` | nombre | `6` | — | Nombre d’options par ligne dans la grille. Sans effet sur une liste. |
| `disabled` | oui/non | non | — | — |
| `error-message` | chaîne de caractères | vide | — | Message affiché sous le champ en cas d’erreur, avec la couleur et le style d’erreur. aria-describedby et aria-errormessage l’associent au bouton déclencheur. |
| `invalid` | oui/non | non | — | Marque la sélection comme invalide. Le champ reçoit une bordure d’erreur ou un fond d’erreur selon son style. Le déclencheur reçoit aria-invalid et error-message apparaît sous le champ, sans icône. |
| `label` | chaîne de caractères | vide | — | — |
| `hint` | chaîne de caractères | vide | — | Aide sous le champ, comme `hint` de sf-input. Elle utilise la couleur du texte secondaire, un niveau sous la valeur, et décrit le déclencheur (`aria-describedby`). Un message d’erreur la remplace pendant l’erreur. |
| `help` | chaîne de caractères | vide | — | Texte explicatif du « ? » (sf-help-mark, C133) après le libellé (C153 (8)). Le symbole a une taille inférieure d’un niveau, conserve la hauteur du libellé et annonce « En savoir plus : &lt;libellé&gt; ». Sans texte, le symbole est absent. |
| `layout` | chaîne de caractères | `list` | `list`, `grid` | Une liste affiche une option par ligne. Une grille en affiche plusieurs et facilite la consultation de grandes collections de symboles. En grille, l’image est visible et le texte reste disponible pour la recherche et l’infobulle. |
| `list-width` | chaîne de caractères | `field` | `field`, `list`, `trigger` | Largeur de la liste ouverte. `field` conserve au moins la largeur du champ et peut atteindre le palier adapté au libellé le plus long. `list` choisit le palier de liste (`--sf-popup-list-max-width`) indépendamment du champ, pratique pour un bouton de filtre étroit, entre la largeur du champ et celle de l’écran. `trigger` aligne exactement la liste sur le champ ou le déclencheur fourni, par exemple une condition pleine largeur dans un filtre. |
| `mode` | chaîne de caractères | `select` | `tag`, `select` | — |
| `multiple` | oui/non | non | — | Autorise plusieurs valeurs et conserve leur ordre de sélection lors de la sérialisation. Activé par défaut en mode étiquettes. |
| `name` | chaîne de caractères | vide | — | Nom du champ associé à la valeur soumise dans le formulaire. |
| `placeholder` | chaîne de caractères | — | — | Texte affiché tant que l’utilisateur n’a choisi aucune option. Le libellé par défaut dépend de la langue de la page. La valeur du formulaire reste vide. |
| `portal` | oui/non | oui | — | La liste s’ouvre au-dessus de la page et ne dépasse pas l’écran ; si elle ne tient pas, elle est retournée. `portal="false"` maintient la liste dans le flux de la page. |
| `required` | oui/non | non | — | — |
| `search` | oui/non | oui | — | — |
| `search-placeholder` | chaîne de caractères | — | — | Si la valeur est vide, utilise le texte de recherche dans la langue de la page. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du champ, selon la même échelle que sf-input (`1/3`, `1/2`, `1`, `2`, `3`). Le champ a la hauteur de sf-input, sf-button et sf-button-icon de même taille, soit 28, 32, 40, 48 ou 56 px sur ordinateur. La valeur utilise la taille de texte correspondante ; le libellé, l’aide et le message sont un niveau en dessous. Chaque ligne de la liste a la hauteur du contrôle correspondant. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur selon l’usage : `short` réserve 20 caractères (`--sf-field--width-short` ; date, numéro, code), `medium` en réserve 28 (nom, téléphone) et `long` en réserve 44 (chemin, courriel, adresse). Le champ reste limité à la largeur du conteneur. À 16 px, ces tailles donnent 160, 224 et 352 px ; en densité compacte et sur téléphone, 140, 196 et 308 px. |
| `value` | chaîne de caractères | vide | — | Valeur machine sélectionnée ou, en sélection multiple, valeurs séparées par des virgules. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `options` | liste | `[]` | — | Les options transmises par ces données, dans la section `sf-list-item` : `[{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]`. `dot` indique la couleur de l’état – `primary`, `tertiary`, `info`, `success`, `warning`, `error` ou `neutral` – et dessine un disque de `sf-dot` de 8 px devant le nom. `ink` indique la couleur du nom : `error` (excluant les conditions de la fenêtre de filtre). Une chaîne ou un nombre est utilisé à la fois comme légende et comme valeur. `label` – le nom de l’option, comme dans `sf-input-choice` et `sf-input-lookup` ; `text`, sa première apparition, est lue jusqu’au 01/01/2027 et est enregistrée dans `SF.deprecations`. Le parent qui dessine cette liste déroulante à partir du modèle transmet les options car la capture des éléments enfants signifie leur suppression, et le parent ne pourra plus récupérer la liste modifiée. Les options consécutives avec le même `group` sont affichées sous un même titre, afin que la longue liste indique d’où provient chaque fragment, plutôt que de le répéter dans chaque ligne. |
| `inherited-value` | chaîne de caractères | vide | — | Valeur par défaut, ou valeurs séparées par des virgules en sélection multiple. Tant que la sélection explicite est vide, le champ marque ces options comme héritées avec un indicateur coloré et un badge. Le formulaire conserve une valeur vide. Une fois une option sélectionnée, la réinitialisation rétablit cette valeur héritée. Ce comportement concerne le mode sélection et reste masqué en mode étiquettes. |
| `inherited-text` | chaîne de caractères | vide | — | Libellé du badge affiché tant que la valeur héritée s’applique. Par défaut, il dépend de la langue de la page. |
| `reset-label` | chaîne de caractères | vide | — | Nom accessible du bouton qui rétablit la valeur héritée. Par défaut, il dépend de la langue de la page. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `openDropdown()` | objet | Ouvre la liste si le champ est disponible et si elle est fermée. Renvoie l’élément. |
| `closeDropdown()` | objet | Ferme la liste et efface la recherche. Renvoie l’élément. |
| `toggleDropdown()` | objet | Ferme la liste ouverte ou ouvre la liste fermée. Renvoie l’élément. |
| `setError(args: object)` | objet | Affiche le message et l’état d’erreur. Un message vide efface les deux. Définit error-message et invalid, ainsi qu’une erreur de validation personnalisée qui empêche l’envoi du formulaire. Renvoie l’élément. |
| `resetToInherited()` | oui/non | Rétablit la valeur par défaut, comme le bouton de réinitialisation : émet `sf-field-reset`, efface la valeur explicite et rend le focus au champ. Renvoie `false` si rien ne peut être réinitialisé, si le champ est désactivé ou en lecture seule, ou si l’événement est annulé. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | La sélection a changé. L’événement est émis sur le composant. Nom utilisable pour une liaison. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande le rétablissement de la valeur par défaut. Cet événement commun aux champs est identifié par `detail.tag`. Il précède l’effacement ; `preventDefault()` conserve la valeur. Sinon, le champ efface sa valeur, émet `change`, affiche la valeur héritée et reprend le focus. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-dropdown>`, contrat `smart.dropdown`, version `1.25.3` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une liste combinée. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `↓`, `↑`, `Home`, `End`, `PageDown`, `PageUp`, `Enter`, `Espace` et `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## Voir aussi

- [Menu contextuel](/fr/smart/navigation/context-menu/) présente les actions disponibles pour un élément.
- [Élément de liste](/fr/smart/content/list-item/) définit une option dans la liste.
- [Liste déroulante en classes CSS](/fr/components/navigation/dropdown/) permet de reproduire ce champ avec du balisage statique.
- Recettes : [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/)
