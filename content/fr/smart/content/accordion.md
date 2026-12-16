---
title: "Accordéon"
description: "Présente des sections dépliables à partir de données ou de balisage HTML, pour regrouper des champs, des paramètres ou des questions fréquentes."
---

# Accordéon

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

L’accordéon divise un contenu en sections que l’on ouvre ou ferme depuis leur en-tête. Utilisez-le pour les champs d’une fiche, les paramètres ou une foire aux questions. Fournissez les sections dans les données ou avec des éléments `<details>`. Les tailles, aspects, indicateurs et le mode à une seule section ouverte sont les mêmes que pour l’accordéon en classes CSS. Pour changer de vue sur un même objet, préférez [Onglets](/fr/smart/navigation/tabs/).

Équivalent CSS pour un balisage statique sans JavaScript : [Accordéon](/fr/components/content/accordion/).

## Exemple

:::example {id="smart-components/accordion/overview" label="Trois sections, dont une ouverte" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Balisage

Définissez les sections dans `items` avec un tableau de `{id, title, content, open, disabled, icon, badge}`. Passez le tableau à la propriété JavaScript ou sa représentation JSON à l’attribut HTML.

```html
<sf-accordion items='[{"id":"main","title":"Général","content":"Nom et description."}]'></sf-accordion>
```

`id` identifie la section dans les méthodes et l’événement. À défaut, l’identifiant dépend de sa position (`section-1`, `section-2`…).

- `content` accepte uniquement du texte. Pour insérer du HTML, utilisez un slot : renseignez `{"id": "help", "title": "Aide", "slot": "help"}` et fournissez un enfant portant `slot="help"`.
- Sans `items`, le composant reprend les éléments `<details>` comportant `<summary>` dans son contenu. Ils ont le même aspect que les sections issues de données. Cette approche convient aux liens, aux listes et aux champs.

```html
<sf-accordion>
  <details open>
    <summary>Section définie en HTML</summary>
    <p>Contenu avec un <a href="#">lien</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Sections définies par des éléments details"}
:::

## Variantes

### Surface

`appearance` • valeur par défaut : `flush` • [référence](#attributs)

`appearance` choisit l’apparence. `flush` (par défaut) sépare les sections par un trait, sans fond ni arrondi, pour un accordéon intégré à une page, une carte ou un panneau. `default` ajoute un fond et `outline` une bordure fine sans fond. Dans une section, l’accordéon utilise toujours des séparateurs.

:::example {id="smart-components/accordion/appearance" label="Styles flush, default et outline"}
:::

### Taille

`size` • [référence](#attributs)

Sans `size`, l’en-tête est spacieux, comme sur une page de texte. `size` l’aligne sur la hauteur de `sf-input` et `sf-button` de même taille pour l’associer à des champs dans un panneau.

:::example {id="smart-components/accordion/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Icône

`marker` • valeur par défaut : `chevron` • [référence](#attributs)

`marker` règle l’indicateur d’ouverture : un chevron par défaut ou un signe plus ou moins (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Chevron ou signes plus et moins"}
:::

### Une seule section ouverte

`single` • [référence](#attributs)

`single` impose une seule section ouverte à la fois. Ouvrir une nouvelle section ferme la précédente. Ce mode convient aux questions fréquentes.

:::example {id="smart-components/accordion/single" label="Questions fréquentes, single"}
:::

### Section unique

`single-section` • valeur par défaut : `static` • [référence](#attributs)

Avec une seule section, le contenu reste visible et l’en-tête est statique. `single-section="toggle"` conserve la possibilité de replier la section si d’autres doivent être ajoutées plus tard.

:::example {id="smart-components/accordion/single-section" label="Section unique"}
:::

## États

### Section ouverte

`open: true` ouvre la section dès le premier affichage. Les autres restent fermées jusqu’à leur activation.

:::example {id="smart-components/accordion/state-open" label="Section ouverte et section fermée"}
:::

### Indisponible

`disabled: true` désactive l’en-tête. La section ne s’ouvre pas et la navigation au clavier l’ignore.

:::example {id="smart-components/accordion/state-disabled" label="Section active et section désactivée"}
:::

## Comportement

### Piloter les sections et écouter les changements

`open(id)`, `close(id)` et `toggle(id)` ouvrent ou ferment une section et indiquent si son état a changé. `isOpen(id)` indique si elle est ouverte. Chaque ouverture ou fermeture émet `sf-accordion-toggle` avec `id`, `open` et `source`. `user` désigne une interaction de l’utilisateur et `method` un appel de méthode. En mode `single`, la section refermée émet ensuite son propre événement.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

Les boutons de l’exemple appellent `open()` et `toggle()`. La ligne sous l’accordéon indique l’adresse de la section ouverte. Le cadre de l’exemple ne possède pas d’adresse propre et le navigateur n’y autorise pas `replaceState`. Le journal indique l’origine de l’ouverture, `user` ou `method`.

:::example {id="smart-components/accordion/from-code" label="Piloter les sections en JavaScript" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Accessibilité

- Chaque en-tête contient un bouton dans un titre de niveau `heading-level` (3 par défaut), avec `aria-expanded` et `aria-controls`.
- `Enter` et `Space` ouvrent ou ferment la section. `↓` et `↑` parcourent les en-têtes en boucle, `Home` et `End` atteignent le premier et le dernier. Les en-têtes désactivés sont ignorés.
- Jusqu’à six sections, le contenu de chacune forme une région dont le nom est fourni par l’en-tête.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `single` | oui/non | non | — | Une seule section peut rester ouverte. Ouvrir une autre section ferme la précédente. |
| `size` | chaîne de caractères | vide | vide, `1/3`, `1/2`, `1`, `2`, `3` | Aligne l’en-tête sur la hauteur d’un champ ou d’un bouton de même taille, par exemple `1`. Sans valeur, l’en-tête garde l’espacement d’une page de texte. |
| `appearance` | chaîne de caractères | `flush` | `default`, `outline`, `flush` | `flush` sépare les sections par des traits, sans fond ni arrondi, dans une page, une carte ou un panneau. `default` les présente sur des fonds séparés et `outline` les encadre sans ajouter de fond. Dans une section, l’accordéon utilise toujours des séparateurs (C154 (8)). |
| `marker` | chaîne de caractères | `chevron` | `chevron`, `plus-minus` | Indicateur d’ouverture et de fermeture : chevron ou signes plus et moins. |
| `single-section` | chaîne de caractères | `static` | `static`, `toggle` | Une section unique reste ouverte comme une section ordinaire, avec un titre statique. toggle permet de la replier si d’autres sections sont prévues. |
| `heading-level` | entier | `3` | de 2 à 6 | Niveau de titre de chaque section (role heading, aria-level). |
| `link` | oui/non | non | — | L’identifiant de la section sert d’ancre (C154 (5)). L’élément porte cet id. `#id` dans l’URL ouvre la section et la fait défiler dans la zone visible, au chargement ou lors de `hashchange`. Un clic qui ouvre une section inscrit `#id` dans l’URL par `history.replaceState`, sans ajouter d’entrée dans l’historique. |
| `expand-all` | oui/non | non | — | « Tout développer / Tout réduire » (C154 (7)). Le bouton `ghost` apparaît au-dessus de l’accordéon en fin de ligne à partir de cinq sections, sauf avec `single`. Il ouvre toutes les sections actives ou les ferme si elles sont déjà ouvertes. Chaque changement émet `sf-accordion-toggle` avec `source` `user`. |
| `items` | liste d’objets | `[]` | par exemple `[{"id":"main","title":"Général","content":"Nom et description","open":true},{"id":"seo","title":"SEO","content":"Titre de la page","badge":"3"}]` | Sections `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`, fournies par tableau dans la propriété ou en JSON dans l’attribut. Sans `items`, le composant utilise ses éléments enfants `<details>` (`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`). |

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
| `open(args: object\|string)` | oui/non | Ouvre la section de cet identifiant. En mode single, ferme la section précédemment ouverte. Émet sf-accordion-toggle pour chaque section modifiée, avec source égal à method. Renvoie un booléen indiquant si une section a changé. |
| `close(args: object\|string)` | oui/non | Ferme la section de cet identifiant et indique si son état a changé. |
| `toggle(args: object\|string)` | oui/non | Inverse l’état de la section et indique si son état a changé. |
| `isOpen(id: string)` | oui/non | Indique si la section de cet identifiant est ouverte. Une section unique est toujours ouverte par défaut. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-accordion>`, contrat `smart.accordion`, version `1.2.6` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Le composant fournit son nom accessible. Au clavier : `Tab`, `Enter`, `Espace`, `↓`, `↑`, `Home` et `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/accordion` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-accordion` |

## Voir aussi

- [Accordéon avec les classes CSS](/fr/components/content/accordion/) — même accordéon en HTML statique.
- [Onglets](/fr/smart/navigation/tabs/) — passer d’une vue à une autre pour un même objet.
