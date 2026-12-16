---
title: "Couleur"
description: "Permet de choisir une couleur de la palette, du produit ou personnalisée, de rétablir une couleur héritée et de créer le thème du site à partir de la couleur de marque."
---

# Couleur

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.4]{variant=outline scheme=on-surface size=1/2}

Le champ affiche la couleur choisie sous forme d’échantillon et de code. Il ouvre le sélecteur de SIMAI Framework : couleurs nommées de la palette, couleurs du produit, couleurs personnalisées récentes et onglet « Personnalisée ». Utilisez-le pour un libellé, une série de graphique ou l’apparence du site. Dans l’en-tête ou l’écran des réglages d’apparence, il peut aussi générer le thème à partir de la couleur de marque.

## Exemple

:::example {id="smart-components/color/overview" label="Résultat" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Balisage

Donnez au champ un libellé et, dans un formulaire, un nom.

```html
<sf-input-color name="accent" label="Couleur d’accentuation" value="blue"></sf-input-color>
```

`label` affiche un libellé au-dessus du champ et lui donne son nom accessible. Dans un tableau ou un panneau sans libellé visible, utilisez `aria-label`. `value` contient le nom d’une couleur de palette (`blue`, `green`) ou le code `#rrggbb` d’une couleur personnalisée. Les codes courts comme `#rgb` sont conservés sous leur forme complète en minuscules.

## Variantes

### Style

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

L’échantillon peut être entouré d’un trait fin (`bordered`, par défaut), d’un cadre de champ (`outlined`) ou sans bordure (`plain`). Seul le contour change : la couleur reste à l’intérieur.

:::example {id="smart-components/color/appearance" label="Présentations de l’échantillon"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Choisissez la même taille que pour les champs voisins : `1/3`, `1/2`, `1`, `2` ou `3`. L’échantillon s’aligne alors sur la même ligne.

:::example {id="smart-components/color/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Palette et couleur personnalisée

`palette`, `custom` • tous deux à `true` par défaut • [référence](#attributs)

Le sélecteur s’ouvre sur la palette de couleurs nommées de SIMAI Framework. Une couleur est enregistrée sous son nom technique (`blue`), identique dans toutes les langues. Le thème détermine sa nuance : le même « Bleu » devient plus clair dans un thème sombre. Un libellé utilisant cette couleur reste ainsi lisible dans les deux thèmes.

L’onglet « Personnalisée » donne accès à la saturation et à la luminosité, à une barre de teinte, à la pipette si le navigateur la propose, ainsi qu’au format et à la valeur du code (Hex, RGB, HSL ou HSB). La couleur rejoint les couleurs personnalisées récentes.

`custom="false"` conserve uniquement la palette, par exemple pour les libellés de tâches ou les séries d’un graphique. `palette="false"` masque la palette et ouvre directement l’onglet « Personnalisée ».

:::example {id="smart-components/color/palette" label="Palette seule ou avec couleurs personnalisées"}
:::

### Couleurs du produit

`swatches` • [référence](#attributs)

La première ligne du sélecteur présente les couleurs existantes du produit : l’utilisateur peut choisir une couleur exacte sans la rechercher à l’œil. Séparez les entrées par des virgules. Chacune accepte `#hex`, `#hex|Nom` ou un nom de palette, par exemple `#3375d9|Bleu, green|Vert`. Le libellé peut contenir plusieurs mots.

Chaque série du graphique est associée à son propre champ. Choisissez une couleur du produit ou une couleur personnalisée pour recolorer ses barres.

:::example {id="smart-components/color/swatches" label="Couleurs des séries du graphique" preview=sandbox}
:::

### Transparence

`alpha` • valeur par défaut : `false` • [référence](#attributs)

Avec `alpha`, l’onglet personnalisé affiche une barre de transparence et un champ d’opacité en pourcentage. La valeur peut prendre la forme `#rrggbbaa`. L’échantillon montre à gauche la couleur opaque et à droite son rendu réel sur un damier, ce qui permet d’identifier même une teinte très transparente.

Sans `alpha`, le code conserve la couleur et perd sa transparence.

:::example {id="smart-components/color/alpha" label="Couleur avec transparence"}
:::

### Couleur du thème

`variant` • valeur par défaut : `field` • [référence](#attributs)

`variant="theme"` affiche uniquement un disque de la couleur actuelle, comme dans l’en-tête du site. Il ouvre le même sélecteur, sans libellé. Pendant le déplacement, le thème est recalculé pour prévisualiser la couleur en direct. La sélection définit ensuite la couleur retenue.

Avec `clearable`, un second bouton « Utiliser la couleur d’origine du thème » rétablit la couleur de la page antérieure à la modification, ou celle de SIMAI Framework si la page n’en définissait aucune.

:::example {id="smart-components/color/theme" label="Couleur du thème dans l’en-tête"}
:::

### Couleur de la marque

`variant`, `target` • [référence](#attributs)

`variant="brand"` est destiné à l’écran de réglage de l’apparence. Sous le champ, des messages signalent les problèmes éventuels : faible lisibilité du texte sur un bouton, couleur proche d’une erreur ou presque grise, ou ajustement de la teinte des boutons. Le thème est recalculé comme avec le disque de couleur.

La couleur de marque détermine quatre palettes du thème ainsi que le fond de l’en-tête et de la couverture (`--sf-brand`, `--sf-on-brand`). Les couleurs d’état (erreur, avertissement, succès et information) gardent leur identité. `target` est le sélecteur CSS de la zone à laquelle appliquer le thème, par exemple l’aperçu des réglages ; l’interface d’administration conserve alors ses couleurs. Sans `target`, le thème s’applique à toute la page. La valeur de `theme` et de `brand` est toujours un code opaque.

Pour comprendre comment une seule couleur produit les palettes, consultez [Palettes](/fr/guide/colour/palettes/#générer-des-palettes-à-partir-d-une-couleur).

:::example {id="smart-components/color/brand" label="Couleur de marque et disque de l’en-tête" preview=sandbox log="change" log_open=false}
:::

## États

### Couleur héritée

`value`, `inherited-value`, `clearable` • [référence](#attributs)

Tant qu’aucune couleur n’est choisie, le champ utilise celle du thème ou d’un réglage parent. `inherited-value` définit cette couleur et `value` reste vide. L’indication d’héritage distingue une valeur absente d’une valeur identique choisie explicitement. Seule une valeur absente suit les changements de thème.

Avec `clearable`, une icône à côté de la couleur choisie permet d’utiliser la couleur héritée. Pour la couleur de marque (`variant="brand"`), elle se nomme « Rétablir la couleur SIMAI ». Comme les icônes d’effacement et d’affichage du mot de passe, elle n’a pas de fond et passe de la couleur de l’aide à celle du texte au survol. Un anneau indique le focus clavier. Pour le disque de thème (`variant="theme"`), le bouton reste distinct et possède un fond. L’événement annulable `sf-field-reset` précède le rétablissement : `preventDefault()` conserve le choix actuel. `clear()` réalise la même opération par script.

:::example {id="smart-components/color/state-inherited" label="Couleur héritée"}
:::

### Erreur

`invalid`, `error-message`, `hint` • [référence](#attributs)

`hint` affiche une aide sous le champ. Avec `invalid`, la bordure et le trait inférieur prennent la couleur d’erreur, et `error-message` remplace l’aide.

:::example {id="smart-components/color/state-invalid" label="Aide et erreur"}
:::

### Désactivé

`disabled` • [référence](#attributs)

Un champ désactivé affiche sa couleur sans ouvrir le sélecteur.

:::example {id="smart-components/color/state-disabled" label="Champ désactivé"}
:::

## Comportement

### Sélecteur de couleur

Cliquez sur l’échantillon ou, lorsqu’il a le focus, appuyez sur `Enter` ou `Space`. Les flèches, `Home` et `End` parcourent les couleurs. `Enter` et `Space` choisissent la couleur et `Escape` ferme le sélecteur sans choisir. Le choix d’une couleur de la palette ou du produit ferme immédiatement le sélecteur. Essayez avec [Palette et couleur personnalisée](#palette-et-couleur-personnalisée).

Le texte de l’échantillon (`choose-label`) et celui du bouton de réinitialisation (`clear-label`) suivent la langue de la page. Vous pouvez les personnaliser.

### Valeur et événements

Pendant le déplacement sur la zone de couleur ou une barre, l’élément émet `input` à chaque étape. Il émet `change` une fois à la validation : sélection d’une couleur de la palette ou du produit, relâchement d’une barre, sortie du champ de code, pression sur `Enter` ou rétablissement de la couleur héritée. Les deux événements ont le même `event.detail`.

| Champ | Contenu |
|:---|:---|
| `value` | nom de palette ou code ; une chaîne vide indique que la couleur héritée s’applique de nouveau |
| `name` | valeur de l’attribut `name` |
| `theme`, `variables`, `css`, `checks` | avec `theme` et `brand` quand une couleur est définie : thème, variables, règle CSS pour `:root` et résultats des vérifications |

L’exemple de [Couleur de la marque](#couleur-de-la-marque) consigne ces événements. `setValue(value)` choisit une couleur comme le ferait l’utilisateur et émet `change` si elle change. `clear()` équivaut à `setValue('')`.

### Valeur du formulaire

Avec `name`, un champ masqué de ce nom est ajouté au formulaire. Il transmet la couleur sélectionnée ou une chaîne vide si elle est héritée. Essayez dans l’exemple en début de page.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Utiliser le thème en JavaScript

Vous pouvez enregistrer la couleur de marque une seule fois puis retirer le sélecteur. `css` dans `detail` de l’événement `change` fournit une règle CSS prête à l’emploi. Enregistrez-la dans les styles du site (par convention dans `@layer project`) pour appliquer le thème à toutes les pages.

Le même calcul est disponible en JavaScript : `SF.ThemePalette` est chargé avec les variantes `theme` et `brand` du champ de couleur.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Fonction | Rôle |
|:---|:---|
| `themeFromColor(color, options)` | thème calculé à partir d’une couleur `#rgb` ou `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | thème calculé à partir de la teinte et de la saturation |
| `colorToHct(color)` | lisibilité de la couleur : `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | variables `{nom : valeur}` du thème : nuances et niveaux de transparence |
| `themeToCss(theme, selector)` | règle CSS contenant ces variables sous le sélecteur, `:root` par défaut |
| `applyTheme(theme, target)` | ajoute les variables aux styles en ligne de `target` et renvoie une fonction pour les retirer |

Sur le serveur ou à la compilation, utilisez les mêmes fonctions dans les sources de SIMAI Framework : le fichier `src/core/js/theme-palette.js` du dépôt public [`simai/ui-source`](https://github.com/simai/ui-source). Le modèle HCT provient du paquet Google `material-color-utilities`, sous licence Apache-2.0.

## Accessibilité

- Le champ forme un groupe nommé par `label` ou, sans libellé visible, `aria-label`.
- L’échantillon est un bouton : `Tab` lui donne le focus, `Enter` ou `Space` ouvre le sélecteur et `Escape` le ferme.
- L’icône de réinitialisation est le prochain arrêt de `Tab` après la valeur. Son nom accessible et son infobulle indiquent l’action (« Utiliser la couleur héritée » ou « Rétablir la couleur SIMAI » pour la marque). `clear-label` personnalise ce libellé.
- Les couleurs sont des boutons nommés, par exemple « Bleu » ou « Couleur personnalisée #1f6feb », avec indication du choix actuel. Les contrôles annoncent leurs valeurs, par exemple « teinte 210° » ou « opacité 50 % ».
- Les résultats de vérification pour `brand` apparaissent comme du texte ordinaire sous le champ. Le lecteur d’écran les annonce avec le champ.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille sur l’échelle de sf-input (1/3, 1/2, 1, 2, 3). Choisissez la même taille que les champs de texte voisins pour les aligner. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `outlined`, `plain` | Contour de l’échantillon : bordered pour un trait fin outline-variant, outlined pour un cadre plus marqué, plain pour aucun contour. La couleur reste à l’intérieur du contour. |
| `variant` | chaîne de caractères | `field` | `field`, `theme`, `brand` | Type de champ. field affiche l’échantillon, la valeur et un chevron et ouvre le sélecteur de couleurs du Framework. theme affiche un disque seul et ouvre le même sélecteur sans texte ni ligne de thème. brand ajoute sous le champ les informations de themeChecks pour les réglages d’apparence. theme et brand recalculent la couleur de marque en direct sur target (SF.ThemePalette : quatre palettes dynamiques, hors couleurs d’état, et fonds de marque --sf-brand et --sf-on-brand de l’en-tête et de la couverture). Le choix valide le thème. Leur valeur est toujours un code opaque. |
| `target` | chaîne de caractères | vide | — | Pour theme et brand, sélecteur CSS de l’élément recevant les variables du thème dans style. Sert par exemple à limiter l’effet à l’aperçu. Une valeur vide cible la racine du document. Si le sélecteur ne trouve aucun élément, aucun thème n’est appliqué. |
| `swatches` | chaîne de caractères | vide | — | Couleurs du produit séparées par des virgules. Chaque entrée est un code #hex, un code et son libellé (#hex\|Nom) ou un nom de palette (blue\|Nom). Les libellés peuvent contenir des espaces. Une entrée sans libellé peut contenir plusieurs couleurs séparées par des espaces. Ces couleurs occupent la première ligne de la palette. |
| `palette` | oui/non | oui | — | Affiche les seize couleurs de la palette statique. La valeur enregistrée est un nom indépendant de la langue (blue). Le champ traduit son libellé et le thème choisit le ton : 50 en thème clair, 70 en thème sombre. Désactiver palette conserve uniquement les couleurs du produit ou l’onglet « Personnalisée ». |
| `custom` | oui/non | oui | — | Propose l’onglet « Personnalisée » avec la zone de couleur, la pipette si disponible, la barre de teinte et la ligne du code avec le bouton « Appliquer ». `custom="false"` conserve uniquement la palette, par exemple pour des tâches ou des séries de graphique. Sans palette, l’onglet personnalisé est toujours proposé. |
| `alpha` | oui/non | non | — | Autorise les couleurs personnalisées translucides. Ajoute une barre et un champ d’opacité en pourcentage ; la valeur peut prendre la forme #rrggbbaa. Sans transparence, le code conserve la couleur opaque et les couleurs translucides récentes sont masquées. |
| `clearable` | oui/non | non | — | Permet de rétablir la couleur héritée. Dans la variante `theme`, un second bouton rétablit la couleur du thème qui s’appliquait avant la modification, ou celle de SIMAI Framework si le site n’en avait pas défini. |
| `disabled` | oui/non | non | — | — |
| `readonly` | oui/non | non | — | Rend la couleur lisible sans permettre sa modification, comme `readonly` sur sf-input. L’échantillon et le nom ou le code gardent la couleur du texte. Un trait délimite la zone (`outline-variant`), sans chevron, sélecteur ni réinitialisation. Le champ n’ajoute pas d’arrêt Tab et le lecteur d’écran annonce le nom et la valeur. La couleur est envoyée avec le formulaire. Cette variante sert notamment à consulter une fiche (`module.smart-field-renderers`). `disabled` indique un champ temporairement indisponible. |
| `name` | chaîne de caractères | vide | — | Nom du champ masqué qui envoie la couleur au formulaire. Sa valeur est vide si la couleur est héritée. |
| `label` | chaîne de caractères | vide | — | Libellé au-dessus de la ligne, comme pour `sf-input`. Il donne au champ son nom accessible. Sans libellé visible, utilisez `aria-label`. |
| `hint` | chaîne de caractères | vide | — | Aide sous le champ, comme pour sf-input. Elle utilise la typographie du libellé, une taille de moins que la valeur. |
| `help` | chaîne de caractères | vide | — | Explication accessible avec le bouton « ? » (sf-help-mark, style C133), à la suite du libellé (C153 (8)), comme `help` sur sf-input. Le bouton utilise la même taille que le libellé, une taille en dessous de la valeur, sans modifier la hauteur de la ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans explication ou sans libellé, le bouton n’apparaît pas. |
| `invalid` | oui/non | non | — | État d’erreur. Le bord du cadre et la ligne inférieure prennent la couleur d’erreur. |
| `error-message` | chaîne de caractères | vide | — | Message qui remplace l’aide sous le champ tant que la valeur est invalide. |
| `choose-label` | chaîne de caractères | — | — | Texte de l’échantillon. Par défaut, le composant utilise la langue de la page (« Choisir une couleur » en français). |
| `clear-label` | chaîne de caractères | — | — | Texte du bouton de réinitialisation. Par défaut, le composant suit la langue de la page. Avec `variant` `theme`, il utilise le libellé du thème. Avec `variant` `brand`, il utilise celui de la marque (« Rétablir la couleur SIMAI »). |
| `value` | chaîne de caractères | vide | — | Couleur : nom de palette indépendant de la langue (red, orange, amber, yellow, lime, green, teal, cyan, sky, blue, indigo, violet, purple, pink, brown, gray) ou code #rrggbb (#rrggbbaa avec transparence). Les formes #rgb et #rgba sont développées et conservées en minuscules. Une valeur vide utilise la couleur héritée. theme et brand stockent un code. |
| `inherited-value` | chaîne de caractères | vide | — | Couleur appliquée en l’absence de sélection. Elle apparaît comme héritée pour la distinguer d’un même choix explicite. Seule la valeur héritée suit les changements de thème. |
| `inherited-text` | chaîne de caractères | vide | — | Texte affiché à la place de la valeur tant qu’aucune couleur n’est choisie. Par défaut, utilise la langue de la page. |
| `reset-label` | chaîne de caractères | vide | — | Nom accessible du bouton qui rétablit la couleur héritée, également configurable avec `clear-label`. Par défaut, utilise la langue de la page. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Modèle utilisé pour le rendu de l’élément. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `clear()` | oui/non | Rétablit la couleur héritée, comme setValue avec une chaîne vide. Indique si la valeur a changé. |
| `setValue(value: string)` | oui/non | Définit et valide la couleur comme lors d’une sélection : normalise la valeur, la reflète dans value et émet input, puis change si le choix diffère de la dernière valeur validée. Indique si la valeur a changé. |
| `resetToInherited()` | oui/non | Rétablit la valeur héritée, comme le bouton de réinitialisation. Émet l’événement annulable `sf-field-reset`, efface la valeur propre et rend le focus au champ. Renvoie `false` si le champ n’a aucune valeur à effacer, s’il est désactivé ou en lecture seule, ou si l’événement a été annulé. |
| `openPicker(options?: object)` | oui/non | Ouvre le sélecteur sur l’onglet de la valeur actuelle ou sur celui indiqué dans {view: ’palette’ \| ’own’}. {anchor} ancre la fenêtre à un élément de la page et lui rend le focus à la fermeture, par exemple une ligne du menu des réglages. Indique si la fenêtre est ouverte. Renvoie false lorsque le champ est désactivé. |
| `closePicker(options?: object)` | oui/non | Ferme le sélecteur et rend le focus au bouton, sauf avec {restoreFocus: false}. Renvoie true. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Couleur validée. Émis une fois après un choix de couleur, le relâchement d’une barre ou de la zone de couleur, la sortie du champ de code, Entrée, la fin d’une action clavier sur une barre ou l’effacement. Transporte la valeur et le nom de formulaire. Une valeur vide rétablit l’héritage. Pour theme ou brand avec une valeur, transporte aussi le thème, ses variables (quatre palettes et fond de marque), son CSS sous la forme d’une règle :root et les vérifications, comme les événements de sf-theme-generator. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Couleur en cours de modification : à chaque pas de glissement, à chaque saisie donnant un code valide et avant chaque change. Transporte la valeur et le nom de formulaire. Pour theme ou brand, fournit aussi le thème, les variables, le CSS et les vérifications, comme change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande de rétablir la valeur héritée. Le formulaire peut écouter cet événement commun à tous les champs concernés et les distinguer par `detail.tag`. L’événement précède la suppression de la valeur : `preventDefault()` la conserve. Sinon, le champ efface sa valeur, émet l’événement habituel `change`, affiche de nouveau la valeur héritée et reprend le focus. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-color>`, contrat `smart.input-color`, version `1.20.4` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `Enter`, `Espace` et `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-color` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-color` |

## Voir aussi

- [Palettes](/fr/guide/colour/palettes/) décrit les couleurs de palette et la création des palettes d’un thème à partir d’une couleur.
- [Thèmes](/fr/guide/colour/themes/) présente les thèmes clair et sombre et la création d’un thème pour le projet.
- Recettes : [« Apparence : couleurs et thème »](/fr/recipes/edit/brand-theme/)
