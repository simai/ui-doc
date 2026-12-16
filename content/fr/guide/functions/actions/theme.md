---
title: "Thème"
description: "Sélectionnez le mode clair, sombre ou système avec SF.Loader. Lisez le thème actif et la préférence de l’utilisateur et écoutez les changements de thème."
---

# Thème

Loader sélectionne le thème de la page et se souvient de la préférence de l'utilisateur. Les scripts de page utilisent les mêmes fonctions que les contrôles de thème intégrées pour définir une préférence, commuer les modes clair et sombre, lire le thème actuel et écouter pour les changements.

## Utilisation

```js
SF.Loader.setTheme('dark');     // stocker un choix explicite
SF.Loader.setTheme('system');   // suivre à nouveau le système
SF.Loader.changeTheme();        // light ↔ dark

SF.Loader.theme;                // 'light' ou 'dark', le thème actif
SF.Loader.themePreference;      // 'system', 'light' ou 'dark', le choix de l'utilisateur

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| Membre | Comportement |
|:---|:---|
| `setTheme(preference)` | Enregistre `'light'` ou `'dark'` dans le cookie `sf-theme`. Le passage de `'system'` efface le cookie afin que le thème suit le périphérique. Retourne `true` en cas de succès ou `false` si la valeur est invalide ou Loader ne gère pas le thème. |
| `changeTheme()` | Passe du thème visible à son opposé. Retourne le même résultat que `setTheme`. |
| `theme` | Le thème actuellement visible sur la page. |
| `themePreference` | La préférence de l'utilisateur. Une valeur de `system` signifie qu'il n'y a pas de sélection explicite du thème clair ou sombre. |

L'évènement `sf-theme-change` s'enclenche sur `window` une fois au démarrage et à nouveau chaque fois que le thème ou la préférence change.

## Disponibilité

Les fonctions du thème sont disponibles sur `SF.Loader` après l'événement `sf-loader-init`. Les valeurs `theme` et `themePreference` deviennent disponibles lorsque Loader sélectionne le thème initial. Utilisez [`await SF.ready`](/fr/guide/functions/loading/ready/) pour attendre Loader.

## Exemple

Ce site de documentation gère son propre thème. Dans l'exemple, Loader gère le thème à l'intérieur du framework. Les boutons appellent `setTheme` et `changeTheme`, la ligne ci-dessous affiche `theme` et `themePreference`, et le journal montre `sf-theme-change`. Le framework n'a pas de cookies, donc la préférence dure jusqu'à rechargement.

:::example {id="guide/functions/theme" label="Définir le thème à partir d'un script" theme_switch=true log_console=true}
:::

Ce commutateur de classe fonctionne sur n'importe quelle page qui utilise Loader :

```html
<button type="button" class="sf-theme-button" data-theme="system">Suivre le système</button>
<button type="button" class="sf-theme-button" data-theme="light">Clair</button>
<button type="button" class="sf-theme-button" data-theme="dark">Sombre</button>
```

Essayez le commutateur de la page [Thèmes](/fr/guide/colour/themes/) ou dans l'en-tête de documentation.

## Cas particuliers

- Définissez `window.SF_BOOT_CONFIG = {theme: false}` pour permettre au projet de gérer la classe de thème sur `<html>`. Les fonctions de thème Loader retournent ensuite `false`.
- Si les cookies ne sont pas disponibles, comme dans un cadre sandboxed, la sélection ne dure que pour la session de page en cours.
- Avec `system` sélectionné, le thème s'actualise immédiatement lorsque la préférence de l'appareil change.

## Voir aussi

- [Thèmes](/fr/guide/colour/themes/) explique la sélection du thème et applique un thème différent à une partie d'une page.
- [Contrôle par segment](/fr/smart/actions/segmented/) fournit un sélecteur de thème prêt à l’emploi.
