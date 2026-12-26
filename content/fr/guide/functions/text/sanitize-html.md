---
title: "HTML externe"
description: "Insérez du HTML externe avec SF.sanitizeHtml et SF.safeHref en écartant les scripts, les gestionnaires d’événements et les liens dangereux."
---

# HTML externe

Avant d’insérer du HTML provenant d’une source externe (réponse du serveur, message d’un utilisateur ou d’un assistant), passez-le à `SF.sanitizeHtml`. La fonction conserve les paragraphes, listes, emphases, extraits de code, tableaux et liens autorisés. Elle retire les scripts, gestionnaires d’événements, styles et contenus susceptibles de charger ou d’exécuter du code externe. Utilisez `SF.safeHref` pour vérifier la destination d’un lien.

## Utilisation

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // une liste encore plus étroite
SF.sanitizeHtml(html, {codeLanguage: true});                    // conserver la langue-* sur <code>
SF.safeHref('https://example.com/a');                           // URL ou null
```

| Paramètre | Objet |
|:---|:---|
| `html` | Chaîne HTML. Une chaîne vide ou une valeur non chaîne produit un fragment vide. |
| `elements` | Une liste plus restreinte d'éléments autorisés. Il ne permet pas d'empêcher l'assainissement. |
| `codeLanguage` | Avec `true`, conserve une classe `language-*` sur `<code>` pour la coloration syntaxique. Cette option est désactivée par défaut. |
| `document` | Document dans lequel créer le fragment. Défaut du document de page. |

`SF.sanitizeHtml` renvoie un `DocumentFragment` que vous pouvez insérer avec `append` ou `replaceChildren`. `SF.safeHref(url)` renvoie l'URL pour `http:`, `https:`, `mailto:`, ou un chemin relatif site-root comme `/docs/a`. Sinon, il retourne `null`.

## Ce que garde le désinfectant

- **Éléments autorisés:** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Supprimé avec leur contenu:** `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button`, et d'autres éléments dont le contenu ne sont pas texte orienté vers le lecteur.
- **Les autres éléments, dont `div`, `span`, `h1` et `b`, sont remplacés par leur texte et leurs enfants.
- **Attributs:** Le désinfectant conserve un `href` approuvé sur les liens et `colspan`, `rowspan`, et `scope` sur les cellules de table. D'autres attributs d'entrée sont dépouillés, en dehors de la classe de langue de code optionnelle décrite ci-dessus. Les liens maintenus s'ouvrent dans un nouvel onglet avec `rel="noopener noreferrer nofollow"`.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

L'entrée contient HTML avec un script, un gestionnaire d'événements, une image et un lien `javascript:`. Cliquez sur le bouton pour désinfecter le balisage et insérer le résultat ci-dessous. Le journal montre la sortie.

:::example {id="guide/functions/sanitize-html" label="Assainissement HTML externe" preview=sandbox log_console=true}
:::

## Cas particuliers

- Le parsing a lieu à l'intérieur d'un `<template>`. Scripts, charges de ressources et gestionnaires d'événements restent inactifs pendant la désinfectation.
- Un lien rejeté par `SF.safeHref` devient un texte simple. Les chemins tels que `//host` et `/\host` peuvent pointer hors du site et sont rejetés.
- Utiliser la désinfectation pour le contenu externe. Le balisage de confiance du site peut être inséré directement.

## Voir aussi

- [Inclure un fragment de page](/fr/smart/content/include/) charge le propre balisage du site par URL.
- [Créer un élément](/fr/guide/functions/loading/create/) définit le contenu d'éléments à partir d'un script.
