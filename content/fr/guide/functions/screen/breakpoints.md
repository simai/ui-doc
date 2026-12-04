---
title: "Seuils de largeur"
description: "Créez des requêtes média à partir des seuils du framework, observez une MediaQueryList et testez la largeur de la fenêtre avec SF.breakpoints."
---

# Seuils de largeur

Les styles de cadre changent aux points d'arrêt `sm`, `md`, `lg`, `xl` et `xxl`. `SF.breakpoints` expose ces mêmes seuils aux scripts. Un composant qui doit détecter une page étroite peut utiliser la même échelle que ses styles, y compris au point d'arrêt exact.

## Utilisation

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // si la page est actuellement large
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| Membre | Comportement |
|:---|:---|
| `ladder` | La largeur du point d'arrêt dans rem, comme utilisé dans les feuilles de style. |
| `query(name, {below})` | Retourne une requête multimédia correspondant à la largeur donnée et plus large. Avec `below: true`, correspond aux largeurs sous ce point d'arrêt, comme `breakpoint-max` dans les styles. |
| `media(name, {below, view})` | Retourne la requête `MediaQueryList`. Écouter les changements à apprendre lorsque la largeur traverse le seuil. Définir `view` dans la fenêtre à mesurer. Par défaut dans la fenêtre actuelle. |
| `matches(name, {below})` | Retourne `true` si la fenêtre actuelle correspond à la requête. |

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

L'exemple affiche les points d'arrêt qui correspondent actuellement et se mettent à jour lorsque la largeur change. Ouvrez-le en plein écran et changez entre les largeurs de téléphone, tablette et bureau. Le journal enregistre chaque changement.

:::example {id="guide/functions/breakpoints" label="Seuils de largeur" preview=sandbox log_console=true}
:::

## Cas particuliers

- Pour un nom de point d'arrêt inconnu, `query` et `media` retournent `null`, et `matches` retourne `false`. Un nom inconnu ne crée jamais une requête qui correspond toujours.
- La largeur est mesurée par rapport à la fenêtre du document. Dans l'exemple, c'est la largeur du framework.

## Voir aussi

- [Taille adaptative](/fr/guide/size-and-type/adaptive-sizing/) décrit comment les styles changent avec la largeur.
- [Utilitaires et mise en page](/fr/guide/utilities/) couvre les préfixes de point d'arrêt pour les classes.
