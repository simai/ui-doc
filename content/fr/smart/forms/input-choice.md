---
title: "Sélection par cartes"
description: "Permet de choisir une ou plusieurs options dans des cartes qui présentent un titre, une description, une icône et un badge."
---

# Sélection par cartes

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.3]{variant=outline scheme=on-surface size=1/2}

Ce champ présente les options sous forme de cartes pour sélectionner une ou plusieurs valeurs. Chaque carte a un titre et une description auxquels peuvent s’ajouter un prix, un délai, une image ou un badge. Utilisez-le pour un petit nombre de choix à expliquer : modes de livraison ou de paiement, forfaits, modules et modèles de site. Toutes les options sont visibles et s’empilent sur téléphone.

Pour une longue liste ou des options qui se passent de description, consultez [Boutons radio](/fr/smart/forms/radio/), [Case à cocher](/fr/smart/forms/checkbox/) ou [Liste déroulante](/fr/smart/navigation/dropdown/).

## Exemple

:::example {id="smart-components/input-choice/overview" label="Livraison" preview=sandbox}
:::

## Balisage

Fournissez les options dans `items`, au moyen de la propriété, d’un bloc JSON `<script type="application/json" data-sf-settings>` dans l’élément ou d’un attribut contenant du JSON.

```html
<sf-input-choice layout="list" label="Livraison" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Par coursier", "caption": "Livraison sur le créneau de votre choix", "price": "350 ₽", "term": "2–3 jours"},
    {"value": "pickup", "label": "Point relais", "caption": "Plus de 2 000 points relais dans le pays", "price": "150 ₽", "term": "1–2 jours", "badge": "Économique"}
  ]}</script>
</sf-input-choice>
```

Champs d’une option

| Champ | | Valeur |
|:---|:---|:---|
| `value` | obligatoire | Valeur envoyée avec le formulaire. Les options dont la valeur est absente ou déjà utilisée sont ignorées. |
| `label` | | Titre de la carte. `title` est également accepté. À défaut, la carte affiche la valeur. |
| `caption` | | Description sous le titre. |
| `price` | | Prix. Dans une liste, il figure en fin de ligne du titre. Sur une tuile, il apparaît en bas, sous un séparateur. |
| `term` | | Délai ou période sous le prix, par exemple « 2–3 jours » ou « par mois ». |
| `image` | | Adresse de l’image pour la disposition `picture`. |
| `icon` | | Icône devant le titre. |
| `badge` | | Badge court à côté du titre, par exemple « Économique » ou « Nouveau ». |
| `disabled` | | Empêche de sélectionner cette carte. |

`label` affiche un libellé au-dessus des cartes et nomme le groupe. `hint` ajoute une aide en dessous.

## Variantes

### Disposition

`layout` • valeur par défaut : `tile` • [référence](#attributs)

Choisissez la disposition selon ce que l’utilisateur compare. Toute la carte est cliquable. Un bouton radio ou une case native indique la sélection sur la ligne du titre.

**Lignes** (`list`) pour la livraison et le paiement. Un cadre commun rassemble les lignes séparées par des traits. L’indicateur se trouve au début et le prix et le délai forment une colonne en fin de ligne. `columns` est sans effet.

:::example {id="smart-components/input-choice/layout-list" label="Lignes : paiement" preview=sandbox}
:::

**Tuiles** (`tile`) pour les forfaits et les modules. L’indicateur est en haut à droite. Le titre, la description et le prix sont alignés à gauche. Le prix figure sous une ligne en bas de la tuile.

:::example {id="smart-components/input-choice/layout-tile" label="Tuiles : forfait" preview=sandbox}
:::

**Tuiles illustrées** (`picture`) pour les modèles et les thèmes. L’image occupe toute la largeur. La légende est en dessous, avec l’indicateur en fin de ligne. Si le champ fait moins de 30rem de large, par exemple sur téléphone, chaque tuile devient une ligne avec l’image au début.

:::example {id="smart-components/input-choice/layout-picture" label="Tuiles illustrées : modèles de site" preview=sandbox}
:::

### Choix unique ou multiple

`multiple` • désactivé par défaut • [référence](#attributs)

Sans `multiple`, les cartes fonctionnent comme des boutons radio et un seul choix est possible. Avec `multiple`, chaque carte porte une case à cocher. Une carte sélectionnée associe un indicateur rempli, une bordure dans la couleur principale et un fond légèrement teinté. La couleur n’est donc pas le seul indice.

:::example {id="smart-components/input-choice/multiple" label="Sélection multiple : modules" preview=sandbox}
:::

### Icône à côté du titre

`icon` de l’option • [référence](#attributs)

Une icône distingue au premier coup d’œil des options sans prix ni image, comme un type de site, une rubrique ou un mode de connexion. Donnez une icône à toutes les options du champ ou à aucune.

:::example {id="smart-components/input-choice/icons" label="Icônes : type de site" preview=sandbox}
:::

### Grille

`columns` • valeur par défaut : `auto` • [référence](#attributs)

`auto` remplit l’espace avec des cartes d’au moins `--sf-choice-min-inline-size` (15rem) de large. Une valeur de `1` à `4` fixe le nombre maximal de colonnes. Si la largeur minimale n’est pas disponible, le nombre de colonnes diminue. Les cartes s’empilent automatiquement sur téléphone.

:::example {id="smart-components/input-choice/columns" label="Grille auto, 2 et 1" preview=sandbox}
:::

## États

### Erreur et désactivation

`invalid`, `error-message`, `disabled` • [référence](#attributs)

`invalid` indique que la page juge la valeur invalide. Les cartes non sélectionnées prennent une bordure d’erreur et `error-message` remplace `hint` sous le groupe. `disabled` désactive toutes les cartes : aucune ne peut être sélectionnée et le formulaire n’envoie aucune valeur. `disabled` sur une option ne désactive que celle-ci, comme dans l’exemple précédent.

:::example {id="smart-components/input-choice/states" label="Erreur et champ désactivé" preview=sandbox}
:::

## Comportement

### Valeur du formulaire

`name`, `value`, `required` • [référence](#attributs)

`value` contient la valeur sélectionnée. Avec `multiple`, les valeurs sont séparées par des virgules dans l’ordre des options, par exemple `local,s3`. L’attribut `value` donne la valeur que rétablit le formulaire à sa réinitialisation. Le formulaire envoie la valeur sous `name` et, avec `multiple`, une entrée pour chaque valeur. Sans sélection, aucune valeur n’est envoyée et `required` bloque l’envoi.

En JavaScript, `value` accepte une chaîne ou une liste, par exemple `field.value = ['local', 's3']`. La propriété `selected` renvoie la liste des valeurs sélectionnées.

Dans l’exemple, essayez d’envoyer le formulaire sans choisir de type de site, puis choisissez un type et renvoyez-le. Le journal affiche les valeurs transmises.

:::example {id="smart-components/input-choice/form" label="Deux champs" preview=sandbox log_console=true log_open=false}
:::

### Événements

Lorsque l’utilisateur choisit une option ou décoche une case, `input` puis `change` sont émis une fois par clic. Dans `detail`, `value` contient la nouvelle valeur, `values` la liste des valeurs, `item` l’option actionnée et `checked` son état de sélection. Affecter `value` par script, réinitialiser le formulaire ou restaurer sa valeur n’émet aucun événement.

:::example {id="smart-components/input-choice/events" label="Événements" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Accessibilité

- Les cartes utilisent les boutons radio et cases à cocher natifs du navigateur. Leurs commandes clavier sont donc habituelles.
- Choix unique : `Tab` place le focus sur la carte sélectionnée ou, à défaut, sur la première. Les flèches déplacent le focus et sélectionnent la carte voisine. Depuis la dernière, la navigation reprend à la première.
- Choix multiple : `Tab` passe sur chaque carte et `Espace` coche ou décoche la carte active.
- `label` ou `aria-label` sur l’élément nomme le groupe. L’aide ou l’erreur en fournit la description. Le titre et la description de chaque carte lui donnent aussi son nom et sa description accessibles.
- Un anneau de focus entoure la carte lorsqu’on utilise le clavier. Un clic à la souris ne l’affiche pas.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `searchable` | oui/non | non | — | `appearance="list"` affiche un champ de recherche au-dessus des options. Sans fournisseur, il filtre les noms et descriptions en ignorant la casse et les accents. Avec un fournisseur, il lui transmet la requête. Les événements `input` et `change` du champ de recherche restent internes. En présence d’une recherche ou d’un fournisseur, les options déjà sélectionnées figurent en tête à l’ouverture. Les choix effectués après l’ouverture ne modifient pas l’ordre. |
| `option-look` | chaîne de caractères | vide | `badge`, `dot` | Présentation de la couleur : `badge` affiche le nom dans un badge teinté, comme dans un tableau ; `dot` place une pastille devant le nom. Sans réglage explicite, les anciennes clés `scheme` et `swatch` produisent respectivement un badge et une pastille. Sinon, le badge est la présentation commune aux listes déroulantes, boutons, cases, vues et cellules. |
| `control-position` | chaîne de caractères | `start` | `start`, `end` | Position de la case ou du bouton radio dans le mode `appearance="list"`. `start` place l’indicateur devant le nom. `end` le place en fin de ligne et étend la ligne sur la largeur de la liste, par exemple dans un filtre. Dans l’ordre du document, l’indicateur reste le premier élément. |
| `panel` | oui/non | non | — | `appearance="list"` comme contenu d’un panneau déroulant, par exemple un filtre par champ. La recherche forme l’en-tête du panneau, comme dans la liste ouverte de `sf-dropdown`. Elle occupe toute la largeur avec un trait fin et des marges en haut et en bas (48 px, 44 px sur téléphone). L’icône est alignée sur les images des lignes ou, sans image, sur leur extrémité. Le texte est aligné sur les noms. Les lignes gardent les marges du panneau et l’espacement entre l’image et le nom. Pendant une recherche à sélection multiple, la première ligne « Sélectionner les résultats (N) » ajoute les N options trouvées encore non sélectionnées. |
| `multiple` | oui/non | non | — | Autorise plusieurs choix sous forme de cases à cocher. En l’absence de cet attribut, les cartes fonctionnent comme des boutons radio à choix unique. |
| `appearance` | chaîne de caractères | `cards` | `cards`, `list` | `cards` présente les cartes en `tile`, `list` ou `picture` (C28). `list` (C165 (1)) affiche un groupe de cases à cocher ou de boutons radio. Le libellé sert de titre (texte `1` de graisse moyenne) avec ses marques « * » et « ? », suivi de l’aide. Chaque option reprend une ligne de case ou de bouton radio comme sf-checkbox et sf-radio (40 px à la taille `1`, 60 px avec description). Seuls l’indicateur et son texte sont cliquables. Sous la dernière ligne, une icône accompagne l’erreur. Ce mode masque icônes, badges, prix, délais et images des options. Valeur, formulaire, clavier et événements restent identiques. |
| `layout` | chaîne de caractères | `tile` | `tile`, `list`, `picture` | Disposition des cartes (décision C28). tile : grille de tuiles pour les forfaits et les modules, indicateur en fin de ligne du titre, titre et description alignés à gauche, prix sous un trait en bas. list : lignes dans un cadre commun pour la livraison et le paiement, indicateur au début, prix et délai en colonne à droite du titre ; columns est sans effet. picture : image à fond perdu au-dessus de la légende, indicateur en fin de ligne de légende. Sous 30rem, chaque tuile devient une ligne avec l’image au début. |
| `flow` | chaîne de caractères | `auto` | `auto`, `row`, `column` | Disposition des options dans le mode `list`. Les cartes conservent leur propre paramètre `layout`. `auto` place jusqu’à trois options courtes en ligne si leurs noms font au plus 20 caractères et qu’elles n’ont pas de description. Dans les autres cas, elles s’empilent. `row` place les options côte à côte, avec un écart de `--sf-space-1`, et revient à la ligne uniquement quand la place manque, y compris sur téléphone. `column` empile toujours les options. |
| `columns` | chaîne de caractères | `auto` | `auto`, `1`, `2`, `3`, `4` | Grille pour tile et picture. auto remplit la largeur avec des cartes d’au moins --sf-choice-min-inline-size (15rem). Un nombre fixe le maximum de colonnes. Ce nombre diminue si les cartes devaient être plus étroites ; sur téléphone, elles s’empilent. list conserve une colonne. |
| `label` | chaîne de caractères | vide | — | Libellé visible qui nomme le groupe. À défaut, `aria-label` sur l’élément fournit le nom. |
| `hint` | chaîne de caractères | vide | — | Texte d’aide sous les cartes qui décrit le groupe. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le libellé (C153 (8), C165 (1)). Taille `1/3` et espacement `--sf-space-1/4` après le libellé, sur la même ligne pour conserver sa hauteur. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; », `lang` du dictionnaire `help`). Sans texte, le bouton n’apparaît pas. |
| `name` | chaîne de caractères | vide | — | Nom du champ de formulaire. La valeur sélectionnée est envoyée sous ce nom ; avec `multiple`, le formulaire envoie une entrée par valeur. |
| `required` | oui/non | non | — | Empêche l’envoi tant qu’aucune option n’est sélectionnée (value-missing). |
| `disabled` | oui/non | non | — | Désactive toutes les cartes : elles ne reçoivent ni sélection ni focus et leur valeur n’est pas envoyée. Un `fieldset` désactivé produit le même effet. `disabled` sur une option ne désactive que sa carte. |
| `invalid` | oui/non | non | — | Signale une valeur invalide. Une bordure d’erreur apparaît sur les cartes non sélectionnées et `error-message` sous le groupe. |
| `error-message` | chaîne de caractères | vide | — | Remplace l’aide tant que le champ est en erreur. |
| `value` | chaîne de caractères | vide | — | Valeur sélectionnée. Avec `multiple`, les valeurs sont séparées par des virgules dans l’ordre des options. Sans sélection, la valeur est vide. L’attribut `value` donne la valeur rétablie à la réinitialisation. Une affectation par script (chaîne ou liste) n’émet aucun événement. `selected` renvoie les valeurs sous forme de liste. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `items` | liste | `[]` | par exemple `[{"value":"courier","label":"Par coursier","caption":"Livraison sur le créneau de votre choix","price":"350 ₽","term":"2–3 jours"},{"value":"pickup","label":"Point relais","caption":"Plus de 2 000 points relais dans le pays","price":"150 ₽","term":"1–2 jours","badge":"Économique"}]` | Options au format [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]. label ou title donne le titre (l’ancienne clé text de sf-dropdown reste acceptée jusqu’au 1er janvier 2027 et signalée dans SF.deprecations). caption décrit l’option. icon précède le titre et badge (sf-badge) figure à côté. Prix et délai apparaissent en fin de ligne pour list, en bas sous un trait pour tile et picture. En mode picture, l’image remplit le haut de la carte. Fournissez les options par propriété, bloc JSON ou attribut JSON. Une value absente ou dupliquée fait ignorer l’option. Trois visuels sont utilisables dans toutes les présentations : avatar accepte une adresse ou {image, text} et précède le titre (sf-avatar dans une ligne) ; icon précède le titre ; color accepte un schéma de badge, un nom de couleur de la palette ou un code hexadécimal et utilise option-look. Les anciennes clés swatch (pastille) et scheme (badge) restent acceptées jusqu’au 1er janvier 2027. |
| `provider` | Objet | `null` | — | `appearance="list"` charge les options par lots depuis l’application. La fonction asynchrone `(query, {cursor, limit, signal})` renvoie `{items, nextCursor?}`, comme le fournisseur de `sf-input-lookup`. Le premier lot est demandé à l’affectation de la fonction, puis après une recherche (200 ms après la dernière frappe) et, avec `nextCursor`, en fin de défilement. Une dernière ligne « Afficher plus » reste accessible au clavier. Une exception ou une promesse rejetée affiche une erreur et « Réessayer ». `signal` interrompt l’appel précédent et les réponses obsolètes sont écartées. Les options `items` déjà présentes figurent en tête pour que les sélections conservent leur ligne avant l’arrivée de leur lot. Propriété uniquement. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | L’utilisateur a sélectionné une option ou décoché une case en mode `multiple`. Précède `change` avec les mêmes données. Les événements des champs internes restent dans le composant. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | L’utilisateur a modifié la valeur. Émis une fois par clic avec `detail.value` (nouvelle valeur), `detail.values` (valeurs sélectionnées), `detail.item` (option actionnée) et `detail.checked` (nouvel état de sélection). Les modifications par script et la réinitialisation ou restauration du formulaire n’émettent aucun événement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-choice>`, contrat `smart.input-choice`, version `1.12.3` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. En choix unique, `Tab` passe sur la carte sélectionnée ou la première ; les flèches sélectionnent les cartes voisines et reviennent à la première après la dernière. En choix multiple, `Tab` parcourt chaque carte et `Espace` la coche ou la décoche. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-choice` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-choice` |

## Voir aussi

- [Boutons radio](/fr/smart/forms/radio/) permet de choisir une option dans une liste courte sans description.
- [Case à cocher](/fr/smart/forms/checkbox/) convient à un réglage de type oui/non.
- Recettes : [« Choix par cartes »](/fr/recipes/find/choice-cards/), [« Passer une commande »](/fr/recipes/edit/checkout/)
