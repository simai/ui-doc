---
title: "Groupe d’étiquettes"
description: "Regroupe des étiquettes avec un seul arrêt de tabulation, navigation par flèches, retrait au clavier, débordement « +N » et filtres à sélection unique ou multiple."
---

# Groupe d’étiquettes

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.2]{variant=outline scheme=on-surface size=1/2}

Regroupez des [étiquettes](/fr/smart/content/tags/) pour afficher des valeurs sélectionnées que l’on peut retirer, des filtres de liste, les sujets d’un article ou des étiquettes dans une carte ou un tableau. La page fournit les étiquettes. Le groupe gère leur espacement, le débordement « +N », les touches et la sémantique de liste. Pour choisir entre deux et cinq options, utilisez [Sélecteur segmenté](/fr/smart/actions/segmented/).

## Exemple

Retirez une ville avec sa croix ou avec `Delete`. Le groupe signale la demande et la page retire l’étiquette. Le code figure dans l’onglet JavaScript.

:::example {id="smart-components/tag-group/overview" label="Villes sélectionnées" log="sf-tag-close" log_console=true log_open=false}
:::

## Balisage

Placez des `<sf-tag>` directement dans le groupe. Celui-ci conserve les éléments à leur emplacement, les aligne et donne un nom à la liste.

```html
<sf-tag-group aria-label="Villes">
  <sf-tag kind="default" closable text="Moscou" close-label="Retirer Moscou"></sf-tag>
  <sf-tag kind="default" closable text="Kazan" close-label="Retirer Kazan"></sf-tag>
</sf-tag-group>
```

- `aria-label` nomme la liste pour que le lecteur d’écran précise ce que représentent les étiquettes.
- C’est la page qui retire l’étiquette. Sa croix ou `Delete` émet `sf-tag-close`. Le gestionnaire retire alors l’élément.

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Variantes

### Disposition

`layout` • valeur par défaut : `row` • [référence](#attributs)

| Valeur | Quand l’utiliser |
|:---|:---|
| `row` | Pour des filtres, une cellule de tableau ou une carte, les étiquettes tiennent sur une ligne sans rétrécir. Le bouton « +N » donne accès à celles qui ne tiennent pas. La première reste toujours visible. |
| `wrap` | Dans un formulaire, le groupe peut revenir à la ligne pour garder toutes les étiquettes visibles. |

L’espacement horizontal et vertical est de 4 px. « +N » ouvre un panneau contenant les étiquettes masquées. Leurs commandes de retrait et leurs cases à cocher y gardent le même comportement.

:::example {id="smart-components/tag-group/layout" label="Ligne unique ou retour à la ligne"}
:::

### Sélectionner des filtres

`selection` • valeur par défaut : `none` • [référence](#attributs)

Pour les étiquettes de filtre (`kind="checkbox"`), le groupe peut gérer la sélection.

| Valeur | Quand l’utiliser |
|:---|:---|
| `none` | Chaque étiquette gère son propre état. |
| `one` | Un seul filtre est actif. Le choix d’un filtre désélectionne les autres. Un second clic sur le filtre actif le désélectionne. |
| `many` | Plusieurs filtres peuvent être actifs simultanément. |

Une étiquette est identifiée par `key` ou, à défaut, par son texte. `selected` contient la clé de l’étiquette sélectionnée (de la première en mode `many`) et `selectedIds` les clés de toutes les étiquettes sélectionnées dans l’ordre. Une interaction déclenche `sf-tag-group-select` avec `detail` `{ids, id, selected}` : la sélection complète, l’étiquette activée et son nouvel état.

:::example {id="smart-components/tag-group/selection" label="Un ou plusieurs filtres" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Comportement

### Clavier

Le groupe constitue un seul arrêt de `Tab`. Le focus revient à la dernière étiquette visitée.

| Touche | Rôle |
|:---|:---|
| `←`, `→` | Étiquette précédente ou suivante, puis « +N ». Le sens est inversé dans une page écrite de droite à gauche. |
| `Home`, `End` | Première ou dernière étiquette. |
| `Delete`, `Backspace` | Retire l’étiquette qui a le focus si elle autorise le retrait et place le focus sur une voisine. |
| `Enter`, `Space` | Active l’étiquette, sélectionne le filtre ou ouvre « +N ». |
| `Escape` | Ferme le panneau « +N » et rend le focus au bouton. |

## Accessibilité

- Le groupe est une liste (`role="list"`), dont chaque étiquette est un élément. Nommez-la avec `aria-label`, par exemple « Villes sélectionnées » ou « Filtres de commandes ».
- La commande de retrait a un nom générique par défaut. Renseignez `close-label` avec un nom propre à chaque étiquette (« Retirer Moscou ») pour que les utilisateurs de lecteurs d’écran puissent les distinguer.
- `Delete` et `Backspace` retirent l’étiquette et placent le focus sur une voisine.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `layout` | chaîne de caractères | `row` | `row`, `wrap` | `row` : ligne unique pour des filtres, une carte ou un tableau. « +N » ouvre les étiquettes excédentaires dans un panneau. `wrap` : retour à la ligne pour montrer toutes les étiquettes, par exemple dans un formulaire. |
| `selection` | chaîne de caractères | `none` | `none`, `one`, `many` | Pour des étiquettes de filtre (`kind="checkbox"`), `none` laisse chacune gérer son état, `one` permet une sélection unique que l’on peut annuler et `many` permet toute combinaison. Avec `one` et `many`, le groupe signale la sélection par `sf-tag-group-select`. |
| `selected` | chaîne de caractères | vide | — | Clé de l’étiquette sélectionnée (`key` ou, à défaut, le texte). En mode `selection="many"`, clé de la première sélection. Affecter une valeur sélectionne uniquement cette étiquette. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible annoncé avec la liste, par exemple « Villes » ou « Filtres ». Il est recommandé. Utilisez `aria-labelledby` si un titre de la page doit nommer la liste. |
| `selected-ids` | liste | `[]` | — | Clés des étiquettes sélectionnées dans l’ordre du groupe. Affecter une liste sélectionne ces étiquettes et désélectionne les autres. En mode `selection="one"`, seule la première est retenue. |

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
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | Un filtre a été sélectionné ou désélectionné (`selection` `one` ou `many`). `ids` contient toute la sélection, `id` identifie l’étiquette activée et `selected` indique son nouvel état. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tag-group>`, contrat `smart.tag-group`, version `1.2.2` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une liste. Un libellé ou `aria-label` est recommandé. Tab atteint le groupe une seule fois. Les flèches horizontales parcourent les étiquettes et « +N » ; Home et End atteignent les extrémités. Suppr ou Retour arrière retire l’étiquette si elle le permet et place le focus sur une voisine. Entrée ou Espace ouvre « +N », Échap le ferme. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag-group` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag-group` |

## Voir aussi

- [Étiquettes](/fr/smart/content/tags/) — étiquette individuelle : aspects, tailles, sélection et retrait.
- [Sélecteur segmenté](/fr/smart/actions/segmented/) — boutons pour choisir entre deux et cinq options.
- [Panneau contextuel](/fr/smart/overlays/popover/) — panneau dans lequel « +N » présente les étiquettes masquées.
