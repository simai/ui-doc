---
title: "Émoji"
description: "Ce composant obsolète reste disponible jusqu’au 1ᵉʳ janvier 2027. Insérez directement les émojis dans le texte, sans classe CSS."
profile: reference
---

# Émoji

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` est retiré de SIMAI Framework (C187 (8)). Son apparence reste la même jusqu'en 2027-01-01 et sa première utilisation sur une page est enregistrée dans `SF.deprecations`. Dans un nouveau balisage, insérez directement un caractère emoji. Utilisez [icônes](/fr/components/content/icons/) et des mots pour communiquer le statut et les actions.

Les sections suivantes décrivent le balisage des pages qui l'utilisent encore.

## Exemple

:::example {id="components/emoji/overview" label="Emoji en ligne"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<span class="sf-emoji">` contenant le caractère.

- Sans classe de taille, l'emoji utilise la taille `1` comme le texte normal.
- Donnez un emoji significatif `role="img"` et `aria-label`. Pour un emoji décoratif, utilisez `aria-hidden="true"` (voir Accessibilité).

## Variantes

### Taille

Tailles `1/3`, `1/2`, `1`, `2` et `3` correspondent à l'échelle de texte. Choisissez la taille de la ligne environnante. Un emoji surdimensionné augmente la hauteur de ligne: un emoji taille 2 dans une ligne taille 1 la soulève de 24 px à 28 px et un emoji taille 3 la soulève à 36 px. Placez un emoji grand en dehors du paragraphe.

:::example {id="components/emoji/sizes" label="Tailles des émojis"}
:::

## Accessibilité

- Donnez un caractère significatif `role="img"` et un `aria-label` descriptif. Sinon, un lecteur d'écran peut annoncer son nom système ou le sauter.
- Masquer les personnages décoratifs avec `aria-hidden="true"`.
- Ajouter du texte chaque fois qu'un emoji indique un état, une erreur ou une action.

:::example {id="components/emoji/semantics" label="Emoji significatif et décoratif"}
:::

## JavaScript

Le balisage `sf-emoji` fonctionne sans JavaScript. Le composant enregistre la classe `Emoji` qui construit l’élément à partir de `emoji` (caractère), `name` (code court en remplacement du caractère), `label` ou `title` (nom accessible), `decorative` (masquer le caractère aux technologies d’assistance) et `size`. Sans `decorative`, l’élément reçoit `role="img"` et `aria-label`. Le composant n’émet aucun événement.

`skin` définit le ton de la peau. Utilisez `1` – `5` ou `light`, `medium-light`, `medium`, `medium-dark`, ou `dark`. Le ton de la peau fait partie du personnage. La classe ajoute un modificateur à l'emoji qui le supporte, comme les mains et les personnes et laisse d'autres caractères inchangés.

`SF.Loader` devient disponible lors de l'événement `sf-loader-init` sur `window`. `SF.Loader.ready('Emoji', callback)` fournit la classe une fois qu'il est enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Fête', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Main qui salue', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## Classes

| Élément | Classes |
|:---|:---|
| Tailles | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-emoji`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## Voir aussi

- [Icônes](/fr/components/content/icons/)
