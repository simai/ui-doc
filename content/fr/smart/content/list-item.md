---
title: "Élément de liste"
description: "Sert d’option de liste déroulante ou de ligne de liste avec titre, sous-titre, sélection et réorganisation."
---

# Élément de liste

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Dans une [liste déroulante](/fr/smart/navigation/dropdown/), la ligne définit une option par sa valeur, son libellé et son contenu : texte, icône, coche, avatar ou point coloré. Le composant parent gère le focus, la sélection et la valeur du formulaire. La même ligne peut servir dans une application d’administration, une messagerie ou un éditeur, avec sous-titre, navigation au clavier et déplacement dans `sf-sortable` (voir [Élément de liste](#élément-de-liste)).

## Exemple

:::example {id="smart-components/list-item/overview" label="Options avec icône ou marqueur coloré" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Balisage

Placez `<sf-list-item>` directement dans `<sf-dropdown>`. Donnez à l’option un libellé `text` et une valeur interne `value`.

```html
<sf-dropdown name="owner" label="Responsable" placeholder="Choisissez un responsable">
  <sf-list-item value="anna" kind="avatar" text="Anna Belova" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="Ivan Petrov" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

La liste déroulante lit les attributs des options avant le premier rendu. `value` fournit la valeur transmise au formulaire et à son événement `change`. Sans `value`, le composant utilise `text` comme valeur. `text` constitue le texte visible et le nom accessible de l’option. `group` regroupe les options consécutives sous un même titre.

Hors d’une liste déroulante, sans `interactive` ni `sortable-item`, l’élément est une ligne statique : aucun rôle interactif, aucun focus ni réaction au clic. Utilisez un contrôle dédié pour un bouton, un lien ou une case à cocher indépendante.

## Variantes

### Contenu de la ligne

`kind`, `text`, `icon` • [référence](#attributs)

`kind` définit le type de contenu.

- `text` (par défaut) affiche uniquement le libellé.
- `icon` affiche l’icône `icon` devant le libellé.
- `checkbox` affiche une coche qui reflète la sélection.
- `avatar` affiche l’avatar `avatar-image-url` avec le libellé `avatar-title` (par défaut `text`).
- `color` affiche un point coloré par la classe de fond `color-class`, par exemple `bg-error`.

`kind` choisit le contenu dans une liste déroulante comme dans une liste ordinaire.

:::example {id="smart-components/list-item/kinds" label="Cinq types de lignes"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte `1/3`, `1/2`, `1`, `2` ou `3`. Sans valeur, la ligne hérite de la taille de sa liste déroulante. Une ligne de texte simple a la hauteur d’un contrôle de même taille.

:::example {id="smart-components/list-item/sizes" label="Tailles de 1/3 au 3"}
:::

### Deuxième ligne

`supporting`, `text`, `icon` • [référence](#attributs)

`supporting` ou un enfant `slot="supporting"` ajoute un sous-titre au palier inférieur (1/3 pour les tailles 1/3 et 1/2, 1/2 pour 1, 1 pour 2 et 2 pour 3). La hauteur augmente pour accueillir cette ligne. Variantes : `text`, `icon` et `checkbox`.

:::example {id="smart-components/list-item/supporting" label="Deuxième ligne"}
:::

## États

### Sélectionnée

`selected` • [référence](#attributs)

`selected` sélectionne initialement l’option. Une ligne sélectionnée dans une liste reçoit `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Ligne sélectionnée"}
:::

### Indisponible

`disabled` • [référence](#attributs)

`disabled` interdit la sélection. Les flèches ignorent la ligne indisponible.

:::example {id="smart-components/list-item/state-disabled" label="Ligne indisponible"}
:::

## Comportement

### Élément de liste

Hors d’une liste déroulante, `<sf-list-item>` peut présenter des courriels, des conversations, des blocs d’éditeur ou des dossiers. Les emplacements `leading`, `text` et `trailing` sont les mêmes que pour une option. Les fonctions de ligne autonome sont désactivées dans la liste déroulante afin de préserver le comportement des options.

| Attribut | Effet |
|:---|:---|
| `interactive` | Une ligne interactive réagit au survol, comporte un focus clavier visible et `selected`, et affiche le curseur de lien. Un clic ou `Enter` déclenche `sf-list-item-open` (`detail: {id, trigger}`, où `id` correspond à `value`). Une action imbriquée, par exemple dans `trailing`, traite son propre clic sans ouvrir la ligne. |
| `sortable-item="<id>"` | Pour une ligne de `sf-sortable`, le composant place une poignée avant le contenu et ajoute `data-sf-sortable-item` à l’élément. |
| `pinned` | Une ligne fixe n’a pas de poignée et reste hors des éléments de `sf-sortable`. L’espace de la poignée est réservé pour maintenir les libellés alignés. |

:::example {id="smart-components/list-item/rows" label="Lignes" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Clavier

**Un seul arrêt de `Tab` par liste.** Les lignes interactives et déplaçables partagent un arrêt dans leur conteneur `sf-sortable`, `[role="listbox"]`, `[role="list"]` ou `[data-sf-list]` le plus proche, ou à défaut dans leur parent. `Tab` revient à la dernière ligne visitée ou, à défaut, à la ligne sélectionnée puis à la première. Les flèches verticales, `Home` et `End` parcourent les lignes disponibles. Un contrôle dans `trailing` ajoute son propre arrêt de `Tab`. Pour conserver un seul arrêt, donnez-lui `tabindex="-1"` et proposez l’action par un autre moyen, par exemple dans le menu contextuel de la ligne.

### Réorganiser les lignes

Espace ou `Enter` saisit une ligne, les flèches la déplacent et Espace ou `Enter` la dépose. `Enter` sert donc au déplacement sur une ligne réorganisable ; utilisez le clic pour l’ouvrir. La poignée apparaît au survol et au focus, et reste visible sur écran tactile. Son emplacement est réservé pour éviter un décalage. Si l’application réaffiche la liste en réponse à `sf-sortable-move`, elle doit déplacer les éléments `sf-list-item` eux-mêmes.

## Accessibilité

- Dans une liste déroulante, chaque option reçoit `role="option"`, `aria-selected` et `aria-disabled`. `text` fournit son nom accessible. Si le texte visible est abrégé ou ambigu, `aria-label` permet de le préciser.
- La liste déroulante gère le clavier : les flèches parcourent les options, `Home` et `End` atteignent les extrémités, `Enter` ou Espace sélectionne et `Escape` ferme la liste.
- L’icône, l’avatar, le point de couleur et la coche sont décoratifs. Ils n’ajoutent pas d’arrêt de `Tab`. Une option a pour seule action la sélection : gardez ses liens, boutons et champs en dehors de l’option.
- Nommez chaque option avec un libellé qui permette de la distinguer indépendamment de sa couleur.
- Pour une ligne autonome, le rôle de liste est porté par le conteneur. Une ligne sélectionnée reçoit `aria-current="true"` et une ligne désactivée `aria-disabled="true"`. Une bordure intérieure signale le focus clavier.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `value` | chaîne de caractères | vide | — | Identifiant de la ligne : valeur lue par le parent `sf-dropdown` et transmise dans la demande open. |
| `kind` | chaîne de caractères | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | Contenu de la ligne : texte seul, icône, coche, avatar ou couleur. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Palier de taille du texte, de la vignette et de la ligne. Une ligne simple a la hauteur du contrôle de ce palier, une ligne avec sous-titre celle du suivant. |
| `text` | chaîne de caractères | vide | — | Titre de la ligne. |
| `icon` | chaîne de caractères | `person` | — | Icône en début de ligne (nom Material Symbols). |
| `disabled` | oui/non | non | — | Désactive la ligne, applique la couleur d’un élément indisponible et ignore les clics. |
| `color-class` | chaîne de caractères | `bg-tertiary` | — | Classe utilitaire de fond pour le marqueur coloré, par exemple bg-success. |
| `avatar-image-url` | chaîne de caractères | vide | — | Image de l’avatar. Si elle est absente, une icône de remplacement apparaît. |
| `avatar-title` | chaîne de caractères | vide | — | Libellé de l’avatar. À défaut, reprend text. |
| `supporting` | chaîne de caractères | vide | — | Sous-titre placé sous le titre. |
| `interactive` | oui/non | non | — | Rend la ligne interactive. Elle participe à l’arrêt de tabulation de sa liste et s’ouvre par clic ou avec Entrée. |
| `sortable-item` | chaîne de caractères | vide | — | Identifiant de l’élément dans la liste `sf-sortable`. Ajoute une poignée de déplacement. |
| `pinned` | oui/non | non | — | Ligne fixe dans `sf-sortable` : sans poignée, elle conserve sa position. |
| `divided` | oui/non | non | — | Trait sous la ligne, du début du texte jusqu’au bord de fin, sauf sous la dernière ligne. Par défaut, les lignes sont sans séparateur (C148 (4)). |
| `lines` | chaîne de caractères | `1` | `1`, `2` | Nombre de lignes du titre avant troncature : 1 ou 2. Utile si la fin du nom distingue les documents. Le sous-titre tient toujours sur une ligne. Une infobulle contient le titre tronqué (C148 (5)). |
| `checked` | oui/non | non | — | Coche la ligne lorsqu’elle comporte une coche ou fait partie des options d’une liste à sélection multiple. selected active également la coche. |
| `selected` | oui/non | non | — | Sélectionne visuellement la ligne et la coche. Une option de liste porte aria-selected et une ligne à focus mobile aria-current. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible d’une option ou d’une ligne à focus mobile, en remplacement du texte. Une option l’utilise aussi comme infobulle. À défaut, le texte visible fournit le nom. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

Chaque attribut a sa propriété en camelCase, par exemple `icon-start` et `iconStart`. `template` correspond à `templateName` et `value` à `itemValue`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | Un clic ou Entrée sur une ligne interactive émet open `{id}`, où id correspond à value. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list-item>`, contrat `smart.list-item`, version `1.7.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Déjà utilisé dans des produits, il peut encore évoluer dans les prochaines versions. |
| Avant le chargement du code | Pendant le chargement du code, le serveur prévoit une ligne provisoire avec `data-sf-skeleton="line"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Aucun rôle propre par défaut. Fournissez un libellé ou `aria-label`. Au clavier : `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Espace` et `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-item` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-item` |

## Voir aussi

- [Liste déroulante](/fr/smart/navigation/dropdown/) — liste déroulante qui contient les options.
- [Liste déroulante](/fr/components/navigation/dropdown/) — classes CSS de la ligne de liste.
