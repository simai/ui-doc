---
title: "Réglages d’affichage"
description: "Utilisez SF.displaySettings pour appliquer à tout le site les préférences de corps de texte, de couleurs, d’espacement, d’images et d’animations."
---

# Réglages d’affichage

Les utilisateurs peuvent agrandir le texte, modifier le schéma de couleur, augmenter l'espacement, masquer des images ou réduire le mouvement. `SF.displaySettings` stocke ces choix dans le navigateur actuel et les applique sur chaque page du site, y compris les pages sans panneau de paramètres. Les préférences restent dans le navigateur.

## Utilisation

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // ce qui est affiché actuellement
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // vue du site standard
```

| Membre | Comportement |
|:---|:---|
| `read()` | Retourne les préférences stockées dans le navigateur, ou les paramètres de page actuels si aucune n'est stockée. |
| `current()` | Lit les paramètres actuellement en vigueur à partir des attributs de `<html>`. |
| `write(settings)` | Enregistre les préférences dans le navigateur et les applique immédiatement. Ignore les champs et les valeurs inconnus. |
| `reset()` | Efface les préférences enregistrées et restaure l'apparence par défaut du site. |
| `subscribe(listener)` | Appelle `listener(settings)` lorsque les préférences changent, y compris les modifications apportées dans un autre onglet sur le même site. Retourne une fonction de désabonnement. |
| `reducedMotion()` | Retourne `true` si l'appareil ou les préférences du site utilisateur demandent un mouvement réduit. |
| `forcedColors()` | Retourne `true` si le système contrôle les couleurs, comme pour les thèmes de contraste Windows. |
| `installSkipLink(doc?)` | Ajoute un lien de «Skip to content« si un lien est manquant. |
| `storageKey` | La clé de stockage du navigateur, `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Schémas de couleur supportés, étapes de taille de texte et paramètres par défaut. |

## Champs

| Zone | Valeurs | Attribut sur `<html>` |
|:---|:---|:---|
| `scheme` | `''` (colores du site), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`, en pourcentage de la taille du texte du navigateur | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

Une valeur par défaut quitte l'attribut correspondant. Les styles Core lisent directement ces attributs. Si le serveur en inclut un sur `<html>`, son effet est visible sur la première peinture. Les préférences enregistrées dans le navigateur ont priorité.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Les boutons enregistrent les préférences avec `write()`. Le bouton de restauration appelle `reset()`, la ligne en dessous du texte lit `current()`, et le journal montre les rappels des abonnés. Le stockage du navigateur n'est pas disponible dans le framework d'exemple, donc les paramètres durent jusqu'à rechargement.

:::example {id="guide/functions/display-settings" label="Modifier les paramètres d'affichage d'un script" preview=sandbox log_console=true}
:::

## Cas particuliers

- Core insère le lien « Aller au contenu » au début de `<body>` sur les pages qui comportent une région principale et ne proposent pas encore de lien d’évitement. Pour désactiver cet ajout, utilisez `<html data-sf-skip-link="off">`.
- Si le stockage du navigateur n'est pas disponible, les préférences s'appliquent jusqu'à ce que l'utilisateur quitte la page.
- Jusqu'au 1er janvier 2027, le système d'accessibilité ancien nomme ( `white`, `black`, `yellow`, `blue`, et `green`) à leurs équivalents actuels les plus proches. Leur utilisation est enregistrée dans `SF.deprecations`.
- Les réglages d'affichage à eux seuls n'établissent pas de conformité avec une norme d'accessibilité.

## Voir aussi

- [Accessibilité](/fr/guide/accessibility/) couvre le comportement du framework, les normes et le panneau de réglages d'affichage.
- [Préférences d’affichage](/fr/guide/functions/person/preferences/) enregistre la vue préférée d'une table ou d'une liste.
