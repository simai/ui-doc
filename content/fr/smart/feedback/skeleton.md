---
title: "Squelette de chargement"
description: "Réservez la place du contenu pendant son chargement avec des formes qui en reproduisent les dimensions."
---

# Squelette de chargement

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Le squelette occupe la place du texte, d’un avatar, d’une image ou d’une carte avec des formes grises. Le lecteur reconnaît la disposition avant l’arrivée des données et le contenu apparaît sans décaler la page. Si la disposition est inconnue, utilisez [Indicateur de chargement](/fr/smart/feedback/spinner/). Si vous connaissez la part accomplie, utilisez [Barre de progression](/fr/smart/feedback/progress-bar/).

Le composant utilise les classes décrites dans [Squelette de chargement](/fr/components/feedback/skeleton/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/skeleton/overview" label="Chargement d’une fiche d’auteur"}
:::

## Balisage

Sans attribut, la balise représente une ligne de texte.

```html
<sf-skeleton></sf-skeleton>
```

Placez le squelette à l’emplacement du futur contenu et attribuez `aria-busy="true"` à la région qui attend les données (voir Accessibilité).

## Variantes

### Formulaire

`kind` • valeur par défaut : `text` • [référence](#attributs)

`kind` détermine la forme : `text` pour une ligne de texte (par défaut), `circle` pour un cercle, `square` pour un bouton ou une vignette carrée, `rounded` pour une carte ou une image. Les lignes et les carrés ont le rayon des boutons et champs (`--sf-radius--ui`), les blocs arrondis celui des cartes (`--sf-radius--surface`). Sans `width` ni `height`, cercles, carrés et blocs sont aussi larges que hauts. À la taille `1`, ils ont la hauteur d’un bouton ou d’un avatar. Un cercle sans `type` réserve la place d’un avatar. Employez `type="icon"` pour réserver la place d’une icône de même taille.

:::example {id="smart-components/skeleton/kind" label="Formes du squelette"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` fixe la hauteur de chaque forme sur l’échelle du texte, de `1/7` à `7` (par défaut `1`). Choisissez la taille du texte qui devra occuper cet espace.

:::example {id="smart-components/skeleton/sizes" label="Hauteur des formes sur l’échelle du texte"}
:::

### Lignes

`count`, `width`, `height` • [référence](#attributs)

`count` indique le nombre de formes, de 1 à 20. `width` et `height` acceptent une liste de valeurs séparées par des virgules, appliquées à tour de rôle et répétées au besoin. Par exemple, `width="100%,80%,60%"` définit trois lignes de longueurs différentes. Utilisez un pourcentage, un jeton de dimension (`a8` ou `b4`) ou `var(--sf-…)`. Les autres valeurs sont ignorées.

:::example {id="smart-components/skeleton/lines" label="Lignes"}
:::

### Animation

`animation` • valeur par défaut : `pulse` • [référence](#attributs)

`animation` choisit l’animation : `pulse` fait varier doucement l’opacité (par défaut), `wave` déplace un reflet sur les formes et `none` les laisse immobiles. Les formes restent statiques si la réduction des animations est activée.

:::example {id="smart-components/skeleton/animation" label="Animation des formes"}
:::

## Comportement

### Remplacer le squelette par le contenu

L’application conserve le squelette à la place du contenu jusqu’à la réception des données, puis le remplace.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

Dans cet exemple, la réponse arrive au bout d’une seconde et demie. Le bouton rétablit le squelette et recharge la fiche.

:::example {id="smart-components/skeleton/replace" label="Fiche après réception des données" preview=sandbox}
:::

## Accessibilité

- Les formes sont masquées aux lecteurs d’écran et ne reçoivent pas le focus : elles n’apportent aucune information par elles-mêmes.
- Indiquez le chargement sur la région qui contient le squelette avec `aria-busy="true"`. Retirez cet attribut une fois le contenu en place.
- Si l’attente se prolonge, annoncez le chargement une seule fois pour toute la région avec un texte portant `role="status"`.
- En cas d’erreur ou de résultat vide, remplacez le squelette par un message expliquant la situation.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | chaîne de caractères | `100%` | — | Largeurs successives, séparées par des virgules et répétées au besoin : pourcentages, dimensions de `a0` à `a9` ou de `b0` à `b9`, ou `var(--sf-...)`. Les autres valeurs sont ignorées. Par défaut : 100 %. |
| `height` | chaîne de caractères | vide | — | Hauteurs successives, séparées par des virgules et répétées au besoin : pourcentages, dimensions de `a0` à `a9` ou de `b0` à `b9`, ou `var(--sf-...)`. Les autres valeurs sont ignorées. Si aucune valeur n’est fournie, la taille détermine la hauteur. Une forme `type="icon"` ignore les dimensions explicites. |
| `count` | entier | `1` | 1 à 20 | — |
| `animation` | chaîne de caractères | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | chaîne de caractères | `text` | `text`, `circle`, `square`, `rounded` | Forme réservée : ligne de texte, cercle, carré ou bloc arrondi. |
| `type` | chaîne de caractères | vide | vide, `icon` | `type="icon"` réserve la place d’une icône à la taille choisie et se combine avec toute valeur de `kind`. |
| `items` | chaîne de caractères | vide | — | — |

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
| `setState(nextState: object)` | objet | Applique chaque clé comme attribut en kebab-case. false, null, undefined et la chaîne vide suppriment l’attribut ; true ajoute un attribut vide. Les autres valeurs sont converties en chaînes. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-skeleton>`, contrat `smart.skeleton`, version `1.3.3` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Aucun rôle explicite pour les lecteurs d’écran. Selon le contexte, fournissez un libellé ou un `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/skeleton` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-skeleton` |

## Voir aussi

- [Squelette de chargement](/fr/components/feedback/skeleton/) pour réaliser les formes de chargement avec des classes CSS.
- [Indicateur de chargement](/fr/smart/feedback/spinner/) pour signaler une attente lorsque la disposition du contenu est inconnue.
- Recettes: [« Choix par cartes »](/fr/recipes/find/choice-cards/), [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/)
