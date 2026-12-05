---
title: "Sélecteur segmenté"
description: "Choisissez une seule valeur parmi plusieurs — période, affichage d’une liste, filtre ou thème — avec des boutons jointifs ou des segments sur une piste."
---

# Sélecteur segmenté

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

Le sélecteur segmenté choisit une seule valeur et l’applique immédiatement, par exemple la période d’un rapport, l’affichage d’une liste, un filtre ou un thème. Par défaut, une piste porte un fond mobile sous le segment actif. L’autre style réunit des boutons jointifs et colore le bouton actif. Dans les deux cas, la sélection, le clavier, les événements et le fonctionnement dans un formulaire restent identiques.

Pour des actions indépendantes que l’utilisateur peut combiner librement, choisissez [boutons jointifs](/fr/smart/actions/buttons/#groupe-de-boutons). Pour un groupe statique de boutons jointifs sans sélection, consultez [Groupe de boutons](/fr/components/actions/button-group/).

## Exemple

:::example {id="smart-components/button-group/overview" label="Affichage de la liste des tâches" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Période du rapport"}
:::

Donnez au sélecteur un nom, des options et une valeur active. Sans `appearance`, il utilise une piste ; `appearance="buttons"` choisit les boutons jointifs :

```html
<sf-segmented aria-label="Période du rapport" value="week"
  items="day::Jour|week::Semaine|month::Mois"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Période du rapport" value="week"
  items="day::Jour|week::Semaine|month::Mois"></sf-segmented>
```

Sans `value`, aucune option n’est mise en évidence.

## Quand l’utiliser

- **Une valeur parmi deux à cinq.** Période de rapport, affichage, mode ou filtre : le choix modifie immédiatement la page.
- **Boutons ou piste.** Les boutons sont plus visibles : ils conviennent si le choix est l’action principale de l’écran. Une piste discrète convient à un réglage secondaire près de l’action principale.
- **Libellés courts.** Pour de nombreux choix ou de longs libellés, utilisez [liste déroulante](/fr/smart/navigation/dropdown/) ou [boutons radio](/fr/smart/forms/radio/).
- **Les options affichent différents panneaux de contenu.** Utilisez des [onglets](/fr/smart/navigation/tabs/), auxquels chaque panneau est associé.
- **Actions indépendantes.** Utilisez [boutons jointifs](/fr/smart/actions/buttons/#groupe-de-boutons).
- **Place pour un seul bouton.** Pour des valeurs cycliques (vitesse, tri ou thème), choisissez un [bouton cyclique](/fr/smart/actions/buttons/#parcourir-plusieurs-valeurs). Chaque pression sélectionne la valeur suivante.

## Usages courants

### Sélecteur de thème

`theme-switch` • [référence](#attributs)

Le sélecteur de thème intégré présente trois icônes : thème du système, clair et sombre.

:::example {id="smart-components/segmented/theme-switch" label="Interrupteur" preview=sandbox log_console=true log_open=false}
:::

Le site de documentation fixe le thème de ses exemples. Ici, le choix reste inchangé et `change` n’est pas émis. Sur votre page, la sélection applique immédiatement le nouveau thème.

Vous pouvez omettre `items` : les libellés et le nom « Thème » suivent la langue de la page. La sélection est mémorisée et appliquée immédiatement ; `change` est émis une fois le thème modifié. L’option sélectionnée reste celle de l’utilisateur : « Système » ne devient pas « Sombre » parce que le système est sombre. Le sélecteur suit aussi les changements de thème déclenchés ailleurs sur la page.

Si vous disposez de la place pour un seul bouton de thème, utilisez `theme-cycle` sur un [bouton](/fr/smart/actions/buttons/#parcourir-plusieurs-valeurs) ou un [bouton à icône](/fr/smart/actions/icon-buttons/#parcourir-plusieurs-valeurs). Chaque activation passe au thème suivant.

### Deux langues dans l’en-tête

Avec deux langues, affichez les deux options directement. Une pression suffit pour changer de langue. Dans cet exemple, le sélecteur traduit le menu de l’en-tête.

:::example {id="smart-components/segmented/language" label="FR et EN dans l’en-tête" preview=sandbox log_console=true log_open=false}
:::

Utilisez des codes de langue courts pour les libellés (`FR`, `EN`). Ils ne dépendent pas de la langue de la page. En réponse à `change`, la page appelle `SF.language.use(value)` et définit `lang` sur le document.

### Compteur dans une option

`items` • champ `count` • [référence](#attributs)

Un nombre après le libellé indique combien d’enregistrements correspondent à chaque filtre.

:::example {id="smart-components/segmented/counts" label="Filtre avec compteurs" preview=sandbox log_console=true log_open=false}
:::

Le nombre fait partie du nom de l’option et figure dans `event.detail.item`. Définissez-le dans une entrée `items` au format tableau JSON.

## Apparence

Comme pour les [boutons](/fr/smart/actions/buttons/#apparence), le style, la couleur, la taille et la forme ont des attributs indépendants.

### Style

`appearance` • valeur par défaut : `track` • [référence](#attributs)

Le style change l’apparence du sélecteur. La sélection et le fonctionnement au clavier restent identiques.

:::example {id="smart-components/button-group/appearance" label="Styles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `track` | piste avec fond sous le segment actif : choix discret, style par défaut |
| `buttons` | boutons jointifs avec bordure et fond plein sur le bouton actif : choix bien visible à côté des autres boutons |

### Couleur

`scheme` • valeur par défaut : `primary` • [référence](#attributs)

Détermine la couleur du bouton sélectionné ou, sur une piste, celle de l’indicateur.

:::example {id="smart-components/button-group/scheme" label="Couleurs" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `primary` | sélection à mettre en évidence, sans action principale à proximité |
| `secondary` | sélection discrète près de l’action principale, uniquement avec une piste (`appearance="track"`) |
| `on-surface` | sélection neutre sans couleur de marque |

### Indicateur de sélection

`plate` • valeur par défaut : `raised` • piste uniquement • [référence](#attributs)

L’indicateur met le segment actif en évidence par sa couleur ou son relief.

:::example {id="smart-components/segmented/plate" label="Indicateur et couleur" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `raised` | surface neutre avec ombre, par défaut : la couleur d’accent reste disponible pour l’action principale |
| `scheme` | indicateur de couleur `scheme` : à réserver à un seul sélecteur mis en avant sur l’écran |

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Utilisez la même échelle que pour les boutons pour aligner le sélecteur avec les boutons et les champs voisins.

:::example {id="smart-components/button-group/sizes" label="Tailles" preview=inline}
:::

La piste a la hauteur d’un bouton de même taille et s’aligne avec lui. Les segments intérieurs utilisent le pas inférieur ; la marge intérieure de la piste compense la différence.

:::example {id="smart-components/segmented/sizes" label="Piste à côté de boutons" preview=inline}
:::

### Hauteur

`height` • valeur par défaut : `default` • [référence](#attributs)

`height` choisit la hauteur au sein du pas de taille, comme sur [Boutons](/fr/smart/actions/buttons/) : `low`, `default`, `high` ou `highest`. Seules la hauteur et les marges latérales changent ; le texte et les icônes gardent leur taille. À taille et hauteur égales, la piste s’aligne avec la rangée de boutons.

:::example {id="smart-components/segmented/height" label="Quatre hauteurs" preview=inline}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte, définie par `data-sf-density="compact"` sur la racine de la page ou du panneau, le sélecteur diminue d’un pas avec les boutons et les champs. Il ne possède pas d’attribut de densité distinct.

:::example {id="smart-components/segmented/density" label="Densités normale et compacte" preview=inline}
:::

### Arrondi

`radius` • [référence](#attributs)

L’arrondi concerne les angles extérieurs du sélecteur. Sans attribut, il reprend celui des autres contrôles. `square` rend les angles droits ; `rounded` arrondit entièrement les extrémités.

:::example {id="smart-components/button-group/radius" label="Arrondi des boutons" preview=inline}
:::

Sur la piste, les angles de l’indicateur et du contour sont concentriques. `square` donne un indicateur rectangulaire, tandis que `rounded` donne une forme de capsule à la piste et à l’indicateur.

:::example {id="smart-components/segmented/radius" label="Arrondi de la piste"}
:::

### Orientation

`orientation` • valeur par défaut : `horizontal` • [référence](#attributs)

Disposez les options en ligne ou en colonne. Les flèches des deux axes fonctionnent dans les deux orientations.

:::example {id="smart-components/button-group/options" label="Orientation" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Piste verticale" preview=inline}
:::

### Icônes

`items` • champs `icon` et `icon-only` • [référence](#attributs)

L’icône précède le libellé ou le remplace à l’écran.

:::example {id="smart-components/segmented/icons" label="Icônes" preview=inline}
:::

Avec `icon-only`, le libellé est masqué visuellement. Fournissez aussi `aria-label` pour nommer l’option auprès des lecteurs d’écran. Les icônes seules conviennent aux symboles familiers : liste, grille, thème.

### Pleine largeur

`full-width` • piste uniquement • [référence](#attributs)

La piste occupe toute la largeur du conteneur et la répartit également entre les segments, par exemple sous le titre d’une carte.

:::example {id="smart-components/segmented/full-width" label="Toute la largeur d’une carte" preview=inline}
:::

### Conteneur étroit

La piste reste sur une ligne. Si les segments manquent de place, seul le contenu de la piste défile : la page garde sa largeur.

:::example {id="smart-components/segmented/narrow" label="Cinq options dans une colonne étroite" preview=inline}
:::

Réservez le défilement aux cas occasionnels. Si les options débordent souvent, raccourcissez leurs libellés, utilisez des icônes ou choisissez une liste déroulante.

### Couleurs personnalisées

Définissez les couleurs de la piste, des segments et de l’indicateur avec les variables publiques sur `<sf-segmented>` ou sur un ancêtre.

:::example {id="smart-components/segmented/variables" label="Variables personnalisées"}
:::

| Variable | Rôle |
|:---|:---|
| `--sf-button-group-background-color` | fond de la piste |
| `--sf-button-group-padding` | marge intérieure de la piste et espace entre les segments |
| `--sf-button-group-radius` | arrondi des segments et de l’indicateur ; celui de la piste ajoute la marge intérieure |
| `--sf-button-group-color` | texte et icône d’un segment inactif |
| `--sf-button-group-plate-background-color` | fond de l’indicateur |
| `--sf-button-group-plate-color` | texte, icône et compteur du segment actif |
| `--sf-button-group-count-color` | compteur d’un segment inactif |

Utilisez des rôles du thème (`--sf-secondary-container`, `--sf-on-secondary`) pour que le sélecteur reste lisible en clair comme en sombre. Le libellé d’un segment inactif doit atteindre un contraste de 4,5:1 sur le fond de la piste. L’attribut `radius` est prioritaire sur la variable `--sf-button-group-radius`.

## États

Le sélecteur gère le survol, l’appui et le focus. Utilisez ses attributs et les champs de chaque option pour les autres états.

### État désactivé

`disabled` • [référence](#attributs)

`disabled` sur le sélecteur désactive tout le groupe. `disabled` sur une option désactive seulement celle-ci.

:::example {id="smart-components/button-group/state-disabled" label="Boutons désactivés" preview=inline}
:::

Une option désactivée ne peut pas être sélectionnée. Les flèches la sautent.

### Chargement d’une option

`items` • champ `loading` • [référence](#attributs)

Pendant la préparation d’une option, celle-ci affiche un indicateur de chargement et ignore les activations.

:::example {id="smart-components/button-group/loading" label="Options en cours de chargement" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Chargement d’une option" preview=inline}
:::

L’indicateur remplace l’icône ou, s’il n’y en a pas, recouvre le libellé sans modifier la largeur de l’option. Pour terminer le chargement, transmettez de nouveau `items` sans le champ `loading`.

## Utilisation en JavaScript

Créez, écoutez et modifiez le sélecteur en JavaScript comme un élément ordinaire.

### Variantes

`items` • [référence](#attributs)

Passez les options dans `items` en utilisant la notation courte ou un tableau JSON.

:::example {id="smart-components/button-group/items" label="Définition des options" preview=inline}
:::

Dans la notation courte, `|` sépare les options et `::` leurs parties : valeur, libellé et indicateurs séparés par des virgules, par exemple `day::Jour|year::Année::disabled`. `icon=nom` ajoute une icône.

| Champ JSON | Effet |
|:---|:---|
| `value`, `label` | valeur et libellé |
| `icon`, `icon-only` | icône avant le libellé ou à sa place |
| `count` | nombre après le libellé |
| `aria-label` | nom accessible d’une option à icône seule |
| `disabled`, `loading` | option désactivée et option en cours de chargement |
| `lang` | langue du libellé si elle diffère de celle de la page : un lecteur d’écran prononce « Deutsch » en allemand |

Les valeurs doivent être uniques. Le sélecteur ignore toute option qui répète une valeur existante.

### Sélection

`value` • [référence](#événements)

Une pression ou une flèche sélectionne une option et émet `change`, qui remonte dans le DOM. `select({value})` et `clear()` modifient la sélection depuis le code et émettent le même événement.

:::example {id="smart-components/button-group/events" label="Sélection depuis le code" preview=sandbox log_console=true log_open=false}
:::

| Champ `detail` | Contenu |
|:---|:---|
| `previous` | valeur précédente ou chaîne vide en l’absence de sélection initiale |
| `value` | nouvelle valeur ou chaîne vide après `clear()` |
| `item` | données de l’option sélectionnée ; après `clear()`, vaut `null` |

Choisir de nouveau l’option courante ou tenter de choisir une option désactivée reste sans effet. La page conserve la sélection et applique l’affichage correspondant.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Période du rapport',
  appearance: 'segmented',
  items: 'day::Jour|week::Semaine|month::Mois',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### Dans un formulaire

`name` • [référence](#attributs)

Avec `name`, le sélecteur transmet la valeur choisie avec le formulaire.

:::example {id="smart-components/button-group/form" label="Formulaire" preview=sandbox log_console=true log_open=false}
:::

Le formulaire reçoit `name=value` de l’option choisie. Une réinitialisation rétablit la valeur initiale du sélecteur. Un groupe désactivé est omis lors de l’envoi.

## Accessibilité

Donnez un nom au groupe avec `aria-label` : les libellés des options ne le remplacent pas. Le sélecteur de thème possède le nom « Thème » par défaut. Une option à icône seule utilise son libellé ou `aria-label` ; le libellé masqué à l’écran reste annoncé par les lecteurs d’écran.

Le sélecteur constitue un seul groupe de boutons radio (`radiogroup`). Tab s’arrête sur l’option active. Les flèches parcourent les options disponibles en boucle, Début et Fin atteignent les extrémités, et l’option atteinte est immédiatement sélectionnée.

La couleur accompagne l’état accessible `aria-checked="true"`, annoncé par les lecteurs d’écran. La piste dessine l’anneau de focus à l’intérieur du segment pour laisser les segments voisins dégagés.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `name` | chaîne de caractères | vide | — | Nom du champ. La valeur choisie est transmise avec le formulaire. Une réinitialisation rétablit la valeur initiale ; un groupe désactivé est omis lors de l’envoi. |
| `theme-switch` | oui/non | non | — | Sélecteur de thème intégré : trois boutons à icône pour le système, le thème clair et le thème sombre, avec des libellés dans la langue de la page. Il affiche le thème courant et permet de le changer. `items` est facultatif dans ce mode. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille de toutes les options du groupe, de `1/3` (la plus petite) à `3` (la plus grande). |
| `height` | chaîne de caractères | `default` | `low`, `default`, `high`, `highest` | Hauteur du contrôle, comme sur `sf-button`. `size` définit le texte, les icônes et l’échelle interne ; `height` sélectionne la hauteur parmi `low`, `default`, `high` et `highest`. La piste a la même hauteur que `sf-button` à taille et hauteur égales. Le style à boutons utilise `sf-button` avec cette hauteur. Une valeur inconnue équivaut à `default` avec un avertissement unique. |
| `scheme` | chaîne de caractères | `primary` | `primary`, `secondary`, `on-surface` | Schéma de couleurs du bouton choisi en mode `buttons` ou de l’indicateur sur une piste lorsque celui-ci vaut `scheme`. En mode `buttons`, `secondary` s’affiche comme `on-surface` ; sf-button est le nom correspondant (C116). |
| `appearance` | chaîne de caractères | `track` | `track`, `buttons` | Style du sélecteur (D11c). `track`, par défaut, affiche une piste semi-transparente avec un indicateur sous le segment actif. `buttons` affiche des boutons jointifs avec bordure et colore le bouton actif, pour les formulaires ou les barres d’outils sur fond ordinaire. Les deux styles gèrent de façon identique la sélection, le clavier et les événements. `segmented` et `default` sont les anciens noms de `track` et `buttons`. |
| `plate` | chaîne de caractères | `raised` | `raised`, `scheme` | Indicateur du segment sélectionné sur la piste. `raised`, valeur par défaut, affiche une surface neutre en relief avec une ombre. Elle est blanche en thème clair et utilise le niveau enfoncé du fond en thème sombre, pour rester plus claire que la piste sur tous les supports. `scheme` utilise la couleur du schéma : réservez cet accent à un seul sélecteur sur l’écran. |
| `backdrop` | chaîne de caractères | `surface` | `surface`, `color`, `media` | Support de la piste. `surface`, par défaut, convient aux pages, cartes et panneaux : la piste utilise le fond du conteneur. Sur une zone colorée, comme un en-tête de marque, `color` reprend la couleur du texte du support pour la piste et les libellés. `media` convient aux photos et vidéos : verre sombre (noir à 48 % avec flou), libellés et indicateur blancs, dans les deux thèmes. |
| `full-width` | oui/non | non | — | En mode piste, étend le sélecteur à toute la largeur du conteneur et la répartit également entre ses options. |
| `radius` | chaîne de caractères | vide | vide, `default`, `square`, `rounded` | Arrondi, comme sur `sf-button`. À défaut, utilise celui des contrôles. Sur une piste, l’indicateur a le même arrondi que le bouton correspondant, et la piste ajoute sa propre marge intérieure. Avec `rounded`, les deux ont une forme de capsule. |
| `orientation` | chaîne de caractères | `horizontal` | `horizontal`, `vertical` | Orientation : `horizontal` dispose les boutons en ligne, `vertical` en colonne. Le clavier suit l’orientation. |
| `disabled` | oui/non | non | — | Désactive le groupe entier. |
| `invalid` | oui/non | non | — | État d’erreur visible : colore le bord du groupe (contour de la piste ou bordure des boutons) et ajoute `aria-invalid` au groupe de boutons radio. |
| `error-message` | chaîne de caractères | vide | — | Message sous le contrôle pendant l’état d’erreur, dans la couleur d’erreur. Expliquez le problème comme pour les autres champs (`sf-input`, `sf-input-choice`). Ce texte décrit le contrôle natif. Sans `invalid`, aucun message n’apparaît. |
| `value` | chaîne de caractères | vide | — | Valeur de l’option sélectionnée. |
| `aria-label` | chaîne de caractères | vide | — | Nom du groupe pour les lecteurs d’écran. |
| `items` | liste d’objets | `[]` | par exemple `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]`, `[{"value":"all","label":"Tous","count":24},{"value":"light","label":"Clairs","count":17},{"value":"dark","label":"Sombres","count":7}]` | Liste des boutons du groupe. Chaque entrée porte `value` et `label`, et éventuellement `lang`, `icon`, `count`, `icon-only`, `disabled` et `loading`. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires du groupe. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `select(args: object)` | objet | Sélectionne une option disponible à partir de sa valeur. |
| `clear()` | objet | Efface la sélection. |
| `focus()` | objet ou valeur vide | Donne le focus à l’option choisie ou, à défaut, à la première option disponible. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | La sélection a changé, y compris via `select()` ou `clear()`. Abonnez-vous à cet événement pour suivre les changements. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-segmented>`, contrat `smart.segmented`, version `1.8.6` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent un groupe de boutons radio. Donnez-lui un libellé ou `aria-label`. Commandes au clavier : `Tab`, `←`, `→`, `↑`, `↓`, `Home` et `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### Pour les développeurs

**Options depuis le code.** Transmettez `items` dans l’attribut sous forme de chaîne ou de tableau sérialisé en JSON. Un tableau transmis à `SF.create` devient une suite de valeurs séparées par des espaces.

**Thème.** Le sélecteur change le thème via le chargeur du Framework (`SF.Loader.setTheme`). Sans le chargeur, la sélection reste inchangée.

**Classes de la piste.** Le sélecteur construit la piste sur le bloc [groupe de boutons](/fr/components/actions/button-group/) `sf-button-group`. Il lui attribue les classes du style (`sf-button-group--segmented`), des segments (`sf-button-group-segment`), de l’indicateur (`sf-button-group-plate`), du compteur (`sf-button-group-count`), ainsi que du schéma, de l’arrondi, de la taille et des états (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded` et `sf-button-group-narrow`). Configurez ces classes avec les attributs de `<sf-segmented>`.

**Anciens noms.** La balise `sf-button-group` et les valeurs `segmented` et `default` de `appearance` restent acceptées jusqu’au 1er janvier 2027. Dans un nouveau balisage, utilisez `sf-segmented`, `track` et `buttons`.

## Voir aussi

- [Boutons](/fr/smart/actions/buttons/) — boutons utilisés par le sélecteur et boutons jointifs pour des actions indépendantes.
- [Bouton cyclique](/fr/smart/actions/buttons/#parcourir-plusieurs-valeurs) — un seul bouton pour passer à la valeur suivante à chaque activation.
- [Onglets](/fr/smart/navigation/tabs/) — pour alterner entre des panneaux de contenu.
- [Groupe de boutons avec des classes CSS](/fr/components/actions/button-group/) — actions indépendantes dans un contour commun, en CSS.
- [Thème](/fr/components/tools/theme/) — classes des thèmes et boutons `sf-theme-button`.
- Recettes : [« Apparence : couleurs et thème »](/fr/recipes/edit/brand-theme/), [« Barre d’outils au-dessus d’une liste »](/fr/recipes/find/list-toolbar/), [« Période d’un rapport »](/fr/recipes/find/report-period/), [« Barre système »](/fr/recipes/notify/system-bar/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/), [« Liste de notifications »](/fr/recipes/notify/notifications/)
