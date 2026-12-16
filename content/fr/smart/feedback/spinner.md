---
title: "Indicateur de chargement"
description: "Signalez une attente de durée inconnue avec un arc animé accompagné d’un libellé."
---

# Indicateur de chargement

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

L’indicateur signale une opération en cours dont la durée est inconnue, par exemple une requête au serveur ou la préparation d’un rapport. Si vous connaissez la part accomplie, utilisez [Barre de progression](/fr/smart/feedback/progress-bar/). Si vous connaissez la disposition du contenu, utilisez [Squelette de chargement](/fr/smart/feedback/skeleton/). SIMAI Framework emploie le même indicateur dans [Boutons](/fr/smart/actions/buttons/#chargement) et [Boutons à icône](/fr/smart/actions/icon-buttons/#chargement) à l’état `loading`.

Le composant utilise les classes décrites dans [Indicateur de chargement](/fr/components/feedback/spinner/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/spinner/overview" label="Indicateur avec libellé"}
:::

## Balisage

Pour une attente de durée inconnue, fournissez `infinite` et un libellé.

```html
<sf-spinner infinite label="Actualisation de la liste"></sf-spinner>
```

Ajoutez `infinite` pour répéter l’animation aussi longtemps que l’indicateur est présent. Sans cet attribut, l’animation s’arrête après un tour.

`label` affiche sous l’indicateur le nom de l’opération, par exemple « Actualisation de la liste ». En l’absence de `label` ou si sa valeur est vide, le composant utilise son libellé de chargement par défaut dans la langue de la page. Chaque `<sf-spinner>` porte donc un libellé.

L’arc conserve une longueur d’environ un tiers de cercle et tourne à vitesse constante, à raison d’un tour par seconde. Les anciennes valeurs de `kind` (`breathing`, `comet` et `dots`), les attributs `dots`, `filled` et `direction` ainsi que `data-sf-spinner` restent pris en charge jusqu’au 1ᵉʳ janvier 2027 et affichent tous le même arc. Omettez-les dans le nouveau balisage. L’écran de démarrage portant le logo SIMAI est distinct. Consultez [Indicateur de chargement](/fr/components/feedback/spinner/#balisage) pour la version à base de classes.

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` utilise les tailles communes `1/3`, `1/2`, `1` (par défaut), `2` et `3`. À chaque taille, le diamètre et l’épaisseur du trait correspondent à l’icône de `sf-button` de même taille. L’indicateur peut prendre sa place ou s’aligner à côté du bouton.

| `size` | Diamètre sur écran étroit | Diamètre au-delà de 60 rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Reprenez la taille de l’élément voisin. Les tailles `2` et `3` conviennent pour signaler le chargement d’une région entière.

:::example {id="smart-components/spinner/sizes" label="Taille"}
:::

### Couleur

Un indicateur indépendant et son libellé prennent la couleur secondaire de la surface (`on-surface-variant`). Modifier la couleur du texte sur un ancêtre n’a pas d’effet. Dans un bouton, un bouton à icône, un badge ou une boîte de dialogue, l’indicateur reprend la couleur du composant. Pour la changer, appliquez une classe utilitaire au nœud rendu (`root-class="color-primary"`) ou définissez `--sf-spinner-color` sur `<sf-spinner>` ou sur un ancêtre. Sur un fond coloré, utilisez sa couleur de texte, par exemple `root-class="color-on-primary"`, afin que l’arc reste visible.

:::example {id="smart-components/spinner/color" label="Couleur de l’indicateur"}
:::

### Libellé réservé aux lecteurs d’écran

`label-hidden` • [référence](#attributs)

`label-hidden` masque le libellé à l’écran tout en conservant le nom accessible. Le lecteur d’écran peut ainsi annoncer « Chargement des commandes » alors que seul l’anneau est visible. Utilisez ce réglage quand l’opération est déjà indiquée à proximité, dans un bouton ou une ligne de tableau.

:::example {id="smart-components/spinner/label-hidden" label="Libellé visible ou masqué"}
:::

## Comportement

### Délai d’affichage

`delay` • valeur par défaut : `1000` • [référence](#attributs)

L’indicateur apparaît après `delay` millisecondes, une seconde par défaut. Une réponse plus rapide évite ainsi un bref clignotement. `delay="0"` permet de l’afficher immédiatement. Dans l’exemple, appuyez sur « Charger » : l’indicateur de gauche apparaît après une seconde et celui de droite immédiatement.

:::example {id="smart-components/spinner/delay" label="Délai d’affichage"}
:::

### Création par script

Créez l’indicateur pour la région en attente, puis retirez-le une fois les données reçues.

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Préparation du rapport',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Cliquez sur « Préparer le rapport » : la zone reçoit `aria-busy="true"`, le
spinner avec `announce` reçoit `role="status"`, et le lecteur d’écran prononce
une seule fois « Préparation du rapport ». Le journal montre le rôle et le
libellé ; au bout de trois secondes, le rapport prend la place du spinner.

:::example {id="smart-components/spinner/announce" label="Annonce de l’attente" preview=sandbox log_console=true log_open=false}
:::

## Accessibilité

- Le libellé est lu comme du texte ordinaire. Pour en annoncer l’apparition, indiquez `announce` : l’élément reçoit `role="status"` et `aria-live="polite"`. Annoncez l’attente une fois par région plutôt que pour chaque indicateur d’une liste.
- Attribuez `aria-busy="true"` à la région en attente. Supprimez cet attribut et retirez l’indicateur lorsque le chargement est terminé.
- L’indicateur ne reçoit pas le focus. Pendant une requête, désactivez le bouton et placez l’indicateur à côté ou à l’intérieur pour conserver le bouton dans l’interface.
- Si la réduction des animations est activée, l’arc est remplacé par un anneau fixe dont la couleur est appliquée à 32 %. Il n’évoque ainsi aucune proportion déjà accomplie.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | À chaque taille, l’indicateur correspond à l’icône de bouton de même taille et peut prendre sa place. |
| `label` | chaîne de caractères | — | — | Lorsque le libellé est vide, le composant emploie le texte de chargement dans la langue de la page. |
| `delay` | entier | `1000` | à partir de 0 | Délai en millisecondes. Une attente plus courte n’affiche rien ; 0 affiche l’indicateur aussitôt. La valeur est reportée dans data-delay. Sans attribut, les styles fixent le délai à une seconde. |
| `label-hidden` | oui/non | non | — | Masque le libellé visuellement. Il reste le nom de l’indicateur pour le lecteur d’écran et sert à l’annonce si celle-ci est activée. Un libellé vide utilise le texte par défaut. |
| `kind` | chaîne de caractères | vide | vide, `arc` | L’indicateur prend la forme d’un arc. Les anciens réglages breathing, comet et dots et l’attribut de page data-sf-spinner produisent le même arc jusqu’au 1ᵉʳ janvier 2027. |
| `infinite` | oui/non | non | — | — |
| `announce` | oui/non | non | — | — |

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
| `refreshSpinner()` | objet | Redessine la racine de l’indicateur avec les réglages courants. Sans racine associée, la méthode reste sans effet. |
| `getSpinnerRoot()` | objet ou valeur vide | Renvoie la racine interne de l’indicateur (.sf-loader-container), ou null tant que le rendu n’a pas eu lieu. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-spinner>`, contrat `smart.spinner`, version `1.5.4` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un état. Donnez-lui un libellé ou un `aria-label`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## Voir aussi

- [Indicateur de chargement](/fr/components/feedback/spinner/) pour construire l’indicateur avec des classes.
- [Barre de progression](/fr/smart/feedback/progress-bar/) pour une opération dont la part accomplie est connue.
- [Squelette de chargement](/fr/smart/feedback/skeleton/) pour réserver la place du contenu attendu.
- Recettes : [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/)
