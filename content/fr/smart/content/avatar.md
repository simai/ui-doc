---
title: "Avatar"
description: "Représente une personne ou une organisation par une photo, des initiales ou une icône, avec ou sans libellé."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

Un avatar représente une personne ou une organisation par une photo, des initiales ou une icône de remplacement. Il peut indiquer un état de présence ou signaler un profil vérifié. Pour une personne accompagnée de sa source ou un groupe d’avatars, consultez [Avatars](/fr/smart/content/avatars/).

Pour la version en HTML statique sans JavaScript, consultez [Avatars](/fr/components/content/avatars/). L’élément utilise les classes de ce composant.

## Exemple

:::example {id="smart-components/avatar/overview" label="Initiales, état et libellé"}
:::

## Balisage

Fournissez le nom de la personne dans `aria-label` puis une image, du texte ou un nom dont le composant tirera les initiales.

```html
<sf-avatar text="AB" aria-label="Anna Belova"></sf-avatar>
```

`template` choisit la disposition : `default` pour l’avatar seul, `label` avec un libellé et `card` pour une carte (voir [Libellé](#libellé) et [Carte](#carte)). Les slots `online-indicator`, `company-badge` et `verified-badge` permettent de remplacer les icônes d’état.

## Variantes

### Contenu

`image-url`, `text`, `heading` • [référence](#attributs)

Le composant utilise d’abord l’image `image-url`, puis le texte `text` et enfin les initiales déduites de `heading` ou de `aria-label` si celui-ci est défini. À défaut, il affiche une silhouette. L’image est décorative : `aria-label` fournit le nom accessible de la personne.

:::example {id="smart-components/avatar/content" label="Contenu"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` choisit un palier de `1/4` à `3` (par défaut `1`).

:::example {id="smart-components/avatar/sizes" label="Tailles de 1/4 au 3"}
:::

### Aligner sur une ligne de texte

`line` • [référence](#attributs)

Dans une ligne de texte ou une cellule de tableau, réglez `line` sur `1/2`, `1` ou `2`. L’avatar prend la hauteur d’une ligne de cette taille de champ et conserve la hauteur de la rangée.

:::example {id="smart-components/avatar/line" label="Aligner sur une ligne de texte"}
:::

### Formulaire

`shape` • valeur par défaut : `circle` • [référence](#attributs)

`shape="square"` donne une forme carrée à l’avatar, par exemple pour une organisation ou un projet. Par défaut, il est rond (`circle`).

:::example {id="smart-components/avatar/shapes" label="Rond ou carré"}
:::

### Statut

`status`, `aria-label` • [référence](#attributs)

`status` ajoute un indicateur dans un angle. `online` et `offline` affichent un point de présence, `company` et `verified` une icône d’organisation ou de profil vérifié. L’indicateur est décoratif : précisez également l’état dans `aria-label`. Les slots `online-indicator`, `company-badge` et `verified-badge` permettent de remplacer chaque icône.

:::example {id="smart-components/avatar/status" label="Quatre états status"}
:::

### Compteur et point

`badge-count`, `size`, `badge-dot` • [référence](#attributs)

- `badge-count` ajoute un compteur dans l’angle supérieur côté fin. Fournissez un entier supérieur à `0`. `0` ou une valeur vide masque le badge. Le rendu suit `size` : aux tailles `1/4`, `1/3` et `1/2`, un point remplace le nombre.
- `badge-dot` signale une nouveauté par un point sans nombre.
- `badge-cap` fixe le seuil d’affichage, égal à `99` par défaut. Au-delà, le compteur affiche `99+`.
- `badge-label` personnalise les mentions de messages non lus ou de nouveauté. Séparez les formes de pluriel par `|` et placez `{count}` à l’emplacement du nombre.

Le nom accessible du bouton comprend la mention et le nombre exact, par exemple « Anna Belova, 3 messages non lus ». L’indicateur `status` reste dans l’angle inférieur. Pour le détail du badge, voir [Badge ancré](/fr/components/feedback/badges/#badge-ancré).

:::example {id="smart-components/avatar/badge" label="Compteur et point"}
:::

### Libellé

`heading`, `description`, `no-wrap` • [référence](#attributs)

`template="label"` place deux lignes près de l’avatar : `heading` pour le nom et `description` pour la seconde ligne. `no-wrap` tronque chaque ligne par des points de suspension.

:::example {id="smart-components/avatar/label" label="Libellé"}
:::

### Carte

`heading`, `meta`, `description` • [référence](#attributs)

`template="card"` affiche une carte avec une image, `heading` et une ligne `meta` (ou `description`) avec l’icône `meta-icon`. `card-variant` détermine les proportions de l’image (`square` ou `portrait`). `image-alt` fournit le texte alternatif. Sans photo, la carte réserve la place de l’image dans la même proportion : avec un nom dans `heading`, des initiales sur une teinte (`hue="auto"` si `hue` est vide) ; sans nom, une icône de personne sur un fond neutre.

:::example {id="smart-components/avatar/card" label="Cartes avec et sans photo" preview=sandbox}
:::

### Couleur des initiales

`hue`, `heading`, `aria-label` • [référence](#attributs)

Les initiales sont grises par défaut. `hue` choisit une teinte [de la palette statique](/fr/guide/colour/palettes/#palette-statique). Dans les deux thèmes, le fond utilise son ton clair et les lettres son ton foncé. Dans une liste de conversations, la couleur aide ainsi à distinguer les personnes.

`hue="auto"` choisit parmi huit teintes (`pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo`, `violet`) à partir du nom fourni par `heading`, puis `aria-label` ou `text`. Le même nom donne la même teinte sur le serveur et dans tous les navigateurs. Le serveur peut donc produire la classe dès le HTML initial. Sans nom, l’avatar reste gris.

La teinte s’applique aux initiales. Les photos conservent leurs couleurs et la silhouette reste grise. `--sf-avatar-background-color` est prioritaire sur la teinte. En HTML statique, utilisez les classes `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Couleur des initiales"}
:::

## États

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive le bouton de l’avatar dans les modèles `default` et `label`.

:::example {id="smart-components/avatar/state-disabled" label="Avatar actif et avatar désactivé"}
:::

## Comportement

### Réagir au clic et créer un avatar en JavaScript

Dans les modèles `default` et `label`, l’avatar interactif utilise un bouton natif. Pour ouvrir un profil ou un menu, écoutez l’événement natif `click`. L’élément ne définit pas d’événements spécifiques.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Anna Belova',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## Utilisation

### Menu utilisateur

Dans l’en-tête, l’avatar ouvre le [menu](/fr/smart/navigation/context-menu/) de l’utilisateur. La première ligne indique le nom et l’adresse e-mail du compte connecté. Viennent ensuite le profil, les notifications, le thème et les paramètres. « Se déconnecter » figure à la fin, à part. Le compteur `badge-count` signale les nouveautés dès l’en-tête. Le nom accessible précise la personne et l’action (« Anna Belova, menu utilisateur »), et `aria-haspopup="menu"` annonce l’ouverture d’un menu.

:::example {id="smart-components/avatar/user-menu" label="Avatar"}
:::

### Visiteur et connexion

Au même emplacement, un visiteur voit le bouton « Se connecter ». Le bouton et l’avatar ont la même taille (`size="1/2"`), ce qui préserve la hauteur de l’en-tête après connexion.

:::example {id="smart-components/avatar/sign-in" label="Visiteur et connexion"}
:::

## Accessibilité

- Dans les modèles `default` et `label`, l’avatar qui sert de bouton figure dans l’ordre de `Tab`. Utilisez `aria-label` pour identifier la personne : le nom générique « Avatar » ne suffit pas à distinguer les profils.
- L’image et les icônes d’état sont masquées aux lecteurs d’écran. Si l’état est pertinent, ajoutez-le au nom accessible, par exemple « Maria Kozlova, en ligne ».
- En mode `label`, le texte visible `heading` et le nom `aria-label` du bouton désignent la même personne. Le premier reste lisible à côté de l’avatar, le second nomme le contrôle.
- Le modèle `card` ne comporte pas de bouton. `image-alt` fournit le texte alternatif de l’image.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Taille de l’avatar : `1/4` et `1/3` accompagnent du petit texte, `1` est la taille par défaut, `2` et `3` conviennent aux profils. Sur ordinateur, les paliers `1/4` à `3` mesurent 16, 24, 32, 40, 48 et 56 px. `1/4` reste à 16 px indépendamment de l’écran et de la densité (C132 (5)). En densité compacte (`data-sf-density="compact"`), chaque palier à partir de `1/3` descend d’un cran : 16, 20, 24, 32, 40 et 48 px. Sur téléphone : 16, 20, 28, 36, 44 et 52 px. Les initiales comportent deux lettres à partir de `1/3` et une seule à `1/4` (C152 (3)). |
| `line` | chaîne de caractères | vide | vide, `1/2`, `1`, `2` | Donne à l’avatar la hauteur d’une ligne de texte de la taille indiquée, pour un libellé ou une cellule de tableau. |
| `shape` | chaîne de caractères | `circle` | `circle`, `square` | `circle` (par défaut) pour une personne. `square` pour une organisation, un projet, un groupe, un canal, un robot ou une application (C152 (4)). Le rayon des angles du carré est de 4 px pour `1/4` et `1/3`, de 8 px pour `1/2` et `1` et de 12 px pour `2` et `3`. |
| `href` | chaîne de caractères | vide | — | Transforme l’avatar en lien vers cette URL de profil : un arrêt de tabulation, avec le nom de la personne (C152 (1)). Sans URL ni action particulière, il s’agit d’une image nommée de rôle `img`, sans arrêt de tabulation ni anneau au survol. Un avatar qui ouvre un menu ou un panneau (`slot="trigger"` ou `aria-haspopup` sur l’hôte) est un bouton. |
| `image-url` | chaîne de caractères | vide | — | URL de la photo. En attendant son chargement, le composant affiche les initiales tirées de `text` (ou `heading`) ou une icône de remplacement. La photo apparaît dès qu’elle est chargée et s’efface en cas d’erreur (C152 (2)). Sans URL, les initiales ou l’icône restent visibles (`icon`, par défaut `person`). |
| `image-alt` | chaîne de caractères | vide | — | Texte alternatif si l’image apporte une information absente du nom visible. |
| `no-wrap` | oui/non | non | — | Dans les modèles `label` et `card`, limite le titre et la description à une ligne chacun et ajoute des points de suspension en cas de manque de place. En mode `label`, `title` conserve le texte complet de chaque ligne. Par défaut, le texte et les mots trop longs reviennent à la ligne. |
| `text` | chaîne de caractères | vide | — | Initiales à afficher en l’absence de photo ou pendant son chargement. Si elles sont absentes, elles sont déduites de `heading`, en ignorant les formes juridiques, titres et particules. Pour une adresse e-mail, le composant prend la première lettre avant « @ ». À la taille `1/4`, il affiche une seule lettre. |
| `icon` | chaîne de caractères | vide | — | Icône de remplacement (nom Material Symbols) pour un robot, un système ou un service. En l’absence d’image et de texte, elle remplace les initiales. Le nom de la personne conserve son rôle de nom accessible. Sans icône explicite, le composant affiche les initiales du nom ou la silhouette person. L’icône utilise le même fond neutre que person. |
| `hue` | chaîne de caractères | vide | vide, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Teinte des initiales dans la palette statique : le fond utilise container et le texte on-container. Une valeur vide donne un aspect neutre. auto calcule une des huit teintes (pink, amber, lime, green, teal, sky, indigo, purple) à partir du nom : heading, puis aria-label, puis le texte. La fonction de hachage est identique sur le serveur et dans les navigateurs. Sans nom, la teinte reste neutre. Les photos et les icônes gardent leur aspect. Une carte sans photo utilise également des initiales teintées, avec auto si hue est vide. --sf-avatar-background-color et --sf-avatar-color restent prioritaires. |
| `expressive` | oui/non | non | — | Sur un avatar d’au moins 64 px aux initiales teintées, ajoute un fond qui passe au second ton de conteneur dans l’angle opposé, en conservant la couleur des lettres. Les paliers standards vont jusqu’à la taille 3 (56 px) et gardent donc un fond uni. Les photos, les icônes et les avatars neutres gardent aussi leur aspect. Désactivé par défaut. Sur la racine ou un conteneur, `data-sf-style="expressive"` l’active pour ses avatars et `data-sf-style="strict"` le désactive. |
| `status` | chaîne de caractères | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | Indicateur d’angle : `online` affiche un point, `away` un anneau vide si l’application le demande, `offline` aucun indicateur (C152 (5)). `company` et `verified` ont leurs propres icônes, `none` n’ajoute rien. Le nom accessible inclut l’état, par exemple « en ligne », « absent » ou « hors ligne », dans la langue de la page. |
| `heading` | chaîne de caractères | vide | — | Nom de la personne. Visible dans les modèles label et card, il détermine les initiales et donne son nom accessible à l’avatar en l’absence de aria-label. |
| `description` | chaîne de caractères | vide | — | Seconde ligne des modèles label et card, par exemple le poste ou l’équipe. |
| `meta` | chaîne de caractères | vide | — | Information courte du modèle card, par exemple la ville, précédée de l’icône meta-icon. |
| `meta-icon` | chaîne de caractères | vide | — | Icône avant meta dans le modèle card (nom Material Symbols). |
| `card-variant` | chaîne de caractères | `square` | `square`, `portrait` | Proportions de l’image du modèle card : square (par défaut) ou portrait pour une image verticale au-dessus du texte. |
| `disabled` | oui/non | non | — | Signale que l’avatar est indisponible et désactive son bouton s’il en comporte un. |
| `badge-count` | chaîne de caractères | vide | — | Compteur de l’avatar. Un entier supérieur à zéro s’affiche. Une valeur nulle ou vide masque le badge. Au-delà de badge-cap, l’affichage indique le seuil suivi de « + », par exemple « 99+ ». Le nom accessible et l’infobulle gardent le nombre exact, par exemple « Anna Belova, 3 messages non lus ». Aux tailles 1/3 et 1/2, le badge s’affiche comme un point. |
| `badge-dot` | oui/non | non | — | Indicateur de nouveauté sans nombre. Il s’affiche lorsque badge-count est absent et transforme un compteur défini en point. Son équivalent textuel, personnalisable avec badge-label, fait partie du nom accessible. |
| `badge-cap` | entier | `99` | à partir de 1 | Seuil du compteur. Au-delà, ajoute un signe plus, par exemple « 99+ ». |
| `badge-label` | chaîne de caractères | vide | — | Texte du badge dans l’infobulle et pour les lecteurs d’écran. Pour un point, indiquez une phrase complète, par exemple « Nouveautés disponibles ». Pour un nombre, séparez les formes par une barre verticale et utilisez `{count}` à la place du nombre, par exemple `{count} nouveau\|{count} nouveaux\|{count} nouveaux`. |
| `aria-label` | chaîne de caractères | vide | — | Sans valeur explicite, le composant utilise le titre, puis le texte et enfin le libellé dans la langue de la page. |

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

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-avatar>`, contrat `smart.avatar`, version `1.8.8` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une image. Un libellé ou `aria-label` est recommandé. Au clavier : `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## Voir aussi

- [Avatars](/fr/components/content/avatars/) — même présentation avec les classes CSS.
- [Avatars](/fr/smart/content/avatars/) — compositions d’avatars.
- Recettes : [« Liste de messages et de conversations »](/fr/recipes/find/mail-chat-list/)
