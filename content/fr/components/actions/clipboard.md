---
title: "Copie dans le presse-papiers"
description: "Copiez une valeur ou le texte d’un élément dans le presse-papiers et indiquez si la copie a réussi."
profile: reference
---

# Copie dans le presse-papiers

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Tout bouton peut copier une valeur fournie ou le texte d’un autre élément, par exemple une commande, une clé ou un code de commande. Placez-le à côté du texte et laissez le texte visible pour permettre aussi sa sélection manuelle. Pour un bouton prêt à l’emploi avec libellé et infobulle, voir [Boton de copie](/fr/smart/actions/copy-button/). Les attributs ci-dessous ajoutent la copie à votre propre bouton.

## Exemple

:::example {id="components/clipboard/overview" label="Copier une commande"}
:::

## Balisage

L’exemple utilise un `<button type="button">` natif contenant `sf-icon` et un attribut qui désigne la source à copier. Tout bouton muni de cet attribut peut copier, sans classe spécifique. Ajoutez les classes de présentation du bouton : sans elles, le navigateur utilise son bouton par défaut. À côté d’un texte, utilisez un bouton à icône sans fond avec `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- Fournir la valeur directement avec `data-sf-copy`, comme dans `data-sf-copy="ORD-2048"`.
- Donnez à `data-sf-copy-target` la valeur de l’`#id` d’un élément pour copier tout son texte. Pour `<input>` et `<textarea>`, le composant copie `value`. Dans un bloc de code, il exclut les numéros de ligne. Indiquer les deux sources provoque une erreur.
- Les mêmes attributs fonctionnent sur `sf-button` et `sf-button-icon`.
- Si le bouton n'a pas de texte visible, donnez-lui un `aria-label` qui identifie ce qu'il copie, comme.
- Utilisez `data-success` et `data-error` pour les messages. L'annonce de succès par défaut est.Pour les lecteurs d'écran, le script écrit le message à l'élément identifié par `data-status="#id"` ou crée une région d'état visuellement cachée après le bouton.
- Utilisez `data-duration` pour définir la durée de la visibilité de l'icône de résultat, de 1000 à 10000 millisecondes. La valeur par défaut est 2000.

## Variantes

### Apparence

Donnez au bouton de copie le style des autres boutons. À côté d’un texte, dans un bloc de code ou dans un champ, utilisez [bouton à icône simple](/fr/components/actions/icon-buttons/#sans-décoration) avec `sf-icon-button--plain`. Le bouton n’a pas de fond. L’icône utilise la couleur discrète au repos, la couleur normale au survol et la couleur principale à l’appui. Dans une barre d’outils, choisissez un bouton à icône avec fond ou un [bouton](/fr/components/actions/buttons/) avec libellé. La copie fonctionne de la même manière.

:::example {id="components/clipboard/appearance" label="Apparence"}
:::

### Taille

Taillez le contrôle de copie avec les classes de son bouton sous-jacent. Pour un bouton à icône, utilisez `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, ou `--size-3` à partir de l'échelle de hauteur partagée. Taille de paire de texte `1/2` avec un bouton `1/2` de taille.

:::example {id="components/clipboard/sizes" label="Tailles du bouton de copie"}
:::

### Position

`sf-clipboard--overlay` • [Référence des classes](#classes)

Utilisez `sf-clipboard--overlay` pour pincer le bouton dans le coin supérieur en ligne d'un bloc de texte multiligne. Définissez `position: relative` sur le bloc avec l'utilitaire `relative`. Pour une commande, un code ou un lien à ligne unique, conservez le bouton dans le flux après le texte. Utilisez `flex items-cross-center gap-1/2` sur la ligne et placez le dernier bouton.

:::example {id="components/clipboard/position" label="Bouton en surimpression ou dans le flux du texte"}
:::

## États

### Copie

En écrivant dans le presse-papiers, le script définit `aria-disabled="true"` sur le bouton pour ignorer les pressions répétées. Il supprime l'attribut lorsque l'écriture est terminée.

Pendant la durée de la session, le bouton affiche une icône muette et le curseur par défaut. Passez et appuyez sur n'ont aucun effet. Le bouton conserve le focus.

:::example {id="components/clipboard/state-pending" label="Copie"}
:::

### Résultat

En cas de réussite, l’icône devient `check` pendant deux secondes et le lecteur d’écran annonce `data-success` (« Copié » par défaut) sans interrompre la lecture. En cas d’erreur, l’icône devient `error` et le message `data-error` apparaît au-dessus du bouton. Si le navigateur refuse l’accès au presse-papiers, le script sélectionne la source et invite à appuyer sur Ctrl+C (⌘C sur Mac). Les éléments voisins restent en place. Essayez les deux boutons ci-dessous : le second n’a pas de source et affiche une erreur.

:::example {id="components/clipboard/state-result" label="Réussite et échec de la copie"}
:::

## Accessibilité

- Utilisez un `<button>` natif pour mettre le clavier au point et l'activation avec Enter ou Space.
- Identifier l'objet dans le nom accessible, par exemple.Copy commande.
- La région d'état utilise `role="status"`, `aria-live="polite"` et `aria-atomic="true"` ainsi un lecteur d'écran annonce le résultat.
- Sur hover et focus, le Framework montre le nom d'un bouton non marqué dans une barre d'outils. Aucun attribut `title` n'est nécessaire.
- Garder le texte copié visible et sélectionnable sur la page.
- L'icône et le contour de focus utilisent les couleurs du système en mode haute contraste.
- Un bouton de surposition reste dans le coin en ligne et les miroirs dans les mises en page de droite à gauche.

## JavaScript

Le script lie les boutons `data-sf-copy` et `data-sf-copy-target` sur la charge de page et lorsque de nouveaux boutons apparaissent. L'objet `SF.Clipboard` fournit trois fonctions.

- `SF.Clipboard.bind(button)` lie un bouton manuellement.
- `SF.Clipboard.copy(button)` copie la valeur du bouton comme si l'utilisateur l'appuyait.
- `SF.Clipboard.unbind(button)` détache le bouton et supprime la région d'état générée.

Le composant utilise `navigator.clipboard` sur les pages sécurisées et revient à un champ temporairement caché lorsque cette API n'est pas disponible. Appelez `SF.copyText` pour la même opération sans bouton.

Le bouton émet les évènements suivants.

| Événement | Quand il s'enflamme | `detail` |
|:---|:---|:---|
| `sf:copy-success` | L'écriture du presse-papiers a réussi. | `method` est `native` ou `legacy`. `text` contient le texte copié. |
| `sf:copy-error` | L'écriture du presse-papiers a échoué. | `code` est `missing_source`, `missing_target`, `ambiguous_source`, `empty_source`, ou `denied` (le navigateur a refusé l'écriture). |

L'exemple écoute les deux événements et affiche ce qui a été copié ou pourquoi l'opération a échoué sous le bouton.

:::example {id="components/clipboard/events" label="Événements de copie" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

Le composant enregistre la classe `Copy`, qui construit un bouton de `text`, `copy`, `done`, `error`, `label`, `size`, `type` et `scheme`. `SF.Loader` est disponible lorsque `window` incendie `sf-loader-init`. Une fois la classe est enregistrée, `SF.Loader.ready('Copy', callback)` le transmet à la rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: 'Copier le code de commande', done: 'Code de commande copié'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Classes

| Catégorie | Classes |
|:---|:---|
| Éléments | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modificateurs | `sf-clipboard--overlay` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-clipboard`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-clipboard--box` | Aucune valeur par défaut. Exemple de modificateur : `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)` définit `var(--sf-ui-1/3--control-height)`. | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | Aucune valeur par défaut. Exemple de modificateur : `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)` définit `var(--sf-text-height-1/3)`. | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | Aucune valeur par défaut. Exemple de modificateur : `.sf-clipboard--overlay` définit `var(--sf-clipboard--box, var(--sf-ui-1--control-height))`. | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | Aucune valeur par défaut. Exemple de modificateur : `.sf-clipboard--overlay` définit `var(--sf-clipboard--icon, var(--sf-text-height-1))`. | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-clipboard--overlay` définit `var(--sf-clipboard-overlay-inset, var(--sf-space-2))`. | `top`, `inset-block-start`, `inset-inline-end` |

## Voir aussi

- [Boton de copie](/fr/smart/actions/copy-button/) — un composant Smart qui copie un autre élément.s contenu et rapporte le résultat.
- [Boutons à icône](/fr/components/actions/icon-buttons/)
- [Coloration syntaxique](/fr/components/content/highlight/)
