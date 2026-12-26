---
title: "Copier du code en ligne"
description: "Copiez du code en ligne au clic ou au clavier avec SF.codeCopy et affichez une confirmation à côté du texte."
---

# Copier du code en ligne

Pour faciliter la copie d’un nom d’événement, d’une commande ou d’une URL dans un paragraphe, ajoutez `data-sf-code-copy` au conteneur. Chaque élément `<code>` en ligne qu’il contient devient alors une commande de copie. Un clic ou la touche Entrée copie le texte et affiche brièvement « Copié » à côté. C’est aussi le comportement de cette documentation. Avec `SF.codeCopy`, un script peut copier du code ou vérifier si un élément prend en charge la copie.

## Utilisation

```html
<article data-sf-code-copy>
  <p>Un clic déclenche l’événement <code>sf-button-press</code>.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true s'il est copié
SF.codeCopy.isCopyable(code);      // si cliquant sur cet élément <code> copie son contenu
SF.codeCopy.refresh(root);         // marquer à nouveau le code à l'intérieur de la racine
```

| Membre | Comportement |
|:---|:---|
| `copy(code)` | Copie le contenu d'un élément `<code>` et affiche un indicateur de copie à côté de celui-ci. Renvoie `true` en cas de succès. Si le navigateur refuse, il sélectionne le texte, affiche le raccourci clavier et renvoie `false`. |
| `isCopyable(code)` | Retourne si l'utilisateur peut cliquer sur cet élément `<code>` pour le copier. |
| `refresh(root)` | Marque les éléments éligibles à l'intérieur de `root` et enlève les marqueurs des éléments qui ne sont plus admissibles. Les conteneurs neufs et modifiés sont également détectés automatiquement. |

## Disponibilité

Disponible sur Core dès que `core.js` est lancé. Le code en ligne est marqué une fois que le document a été analysé.

## Exemple

Cliquez sur le code dans le paragraphe, ou appuyez sur Tab pour le concentrer et Entrer pour le copier. Le bouton ajoute un autre paragraphe dont le code peut également être copié. Le journal montre le résultat de `isCopyable`.

:::example {id="guide/functions/code-copy" label="Copier du code en ligne" preview=sandbox log_console=true}
:::

## Cas particuliers

- Seul le code en ligne est éligible. Code dans un `<pre>`, `kbd`, `samp`, ou bouton est laissé seul, comme est un élément `<code>` avec sa propre classe `sf-`.
- Définissez `data-sf-code-copy="false"` sur un descendant pour désactiver la copie dans cette partie du conteneur.
- Libérer le pointeur après avoir sélectionné le texte à l'intérieur du code préserve la sélection sans déclencher une copie.
- Le message « Copié » provient de `sf-button-copy`. Les traductions enregistrées pour ce composant via `SF.language.register` s’appliquent aussi ici.

## Voir aussi

- [Copier du texte](/fr/guide/functions/actions/copy-text/) décrit la fonction sous-jacente du presse-papiers.
- [Typographie](/fr/guide/size-and-type/typography/) montre comment le code en ligne est mis en style.
