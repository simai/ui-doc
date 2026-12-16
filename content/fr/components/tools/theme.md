---
title: "Thème"
description: "Passez du thème clair au thème sombre ou rétablissez la préférence du système."
profile: reference
---

# Thème

:badge[sf-theme-button]{value=1.3.3 variant=outline scheme=on-surface size=1/2}

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

## Exemple

:::example {id="components/theme/overview" label="Bouton du thème sombre" preview=sandbox}
:::

Le site de documentation contrôle son thème par son panneau de configurations, de sorte que l'aperçu montre le balisage des boutons sans modifier le thème de la page. Sur une page régulière, les boutons fonctionnent dès que Core se charge.

## Balisage

L'exemple ci-dessus montre le balisage minimal : un bouton sans fond avec la classe `sf-theme-button` et une icône vide. Le Framework fournit son nom accessible, icône et infobulles.

- Ajoutez `sf-theme-button` à n'importe quel bouton standard Framework ou bouton à icône. La classe ajoute pas de style propre.
- Un bouton dépourvu de `data-theme` alterne entre les thèmes clair et sombre, comme `<sf-button-icon theme-cycle>`. Son icône indique le thème courant : une lune pour le thème sombre ou un soleil pour le thème clair. Son nom annonce ce thème (« Thème : sombre ») et son infobulle précise l’action (« Thème sombre. Cliquer pour passer au thème clair. »). Le bouton n’a pas d’état enfoncé. Le Framework actualise l’icône, le nom et l’infobulle au démarrage et après chaque changement de thème. Il ne remplace qu’une icône vide ou l’une des deux icônes de thème ; les icônes personnalisées sont conservées.
- Un bouton avec `data-theme="system"`, `"light"`, ou `"dark"` sélectionne ce mode.
- Le framework applique `theme-light` ou `theme-dark` à l'élément `html`. Les couleurs des composants et des utilitaires suivent le thème sélectionné.

## Variantes

### Sélection du mode

Utilisez [Contrôle segmenté](/fr/smart/actions/segmented/) `<sf-segmented theme-switch>` pour proposer explicitement le thème du système, le thème clair ou le thème sombre. La piste a la hauteur d’un bouton et met en évidence le mode sélectionné. Pour un balisage à base de classes, disposez les boutons `sf-theme-button` munis de `data-theme` à 8 px d’intervalle (`gap-1/3`). Le bouton sélectionné représente le mode courant, initialement `system` jusqu’au premier choix de l’utilisateur. Un bouton unique sans `data-theme` convient à un en-tête de site. Si l’en-tête doit proposer l’option système, ou sur une page de réglages, préférez le sélecteur de mode.

:::example {id="components/theme/preferences" label="Sélectionnez un mode" preview=sandbox}
:::

## Utilisation

### Sélection du thème dans les paramètres de profil

Si l’espace le permet, trois boutons `sf-theme-button` dotés d’icônes et de libellés rendent le choix plus clair qu’une bascule unique. Ce sélecteur permet aussi de rétablir le thème du système. La carte d’exemple affiche le thème choisi. Comme le site gère son propre thème (`SF_BOOT_CONFIG.theme = false`), l’exemple limite la sélection à la carte. Sur votre page, SIMAI Framework applique le thème à l’ensemble de la page sans le code supplémentaire de cet exemple.

:::example {id="components/theme/settings-card" label="Choix du thème dans les paramètres"}
:::

Utilisez un seul bouton dans un en-tête lorsque la sélection du thème est une action secondaire. Utilisez un [Contrôle segmenté](/fr/smart/actions/segmented/) avec `theme-switch` dans un en-tête qui nécessite également une option système. Utilisez un groupe de boutons étiqueté sur une page de paramètres.

## Accessibilité

- Au démarrage et après chaque changement de thème, le Framework définit `role="radio"` et `aria-checked` sur les boutons avec `data-theme`, y compris les boutons ajoutés plus tard. Ils représentent un choix unique parmi plusieurs modes. Enroulez-les dans un élément avec `role="radiogroup"` et un `aria-label` comme.
- Avec `aria-checked`, le Framework ajoute `active` au bouton sélectionné (le bouton intérieur d'un bouton intelligent) pour marquer visuellement le mode sélectionné.
- Un bouton sans `data-theme` reçoit un nom tel que.Thème : noir ou.Thème : lumière dans la langue de la page. Son outil `title` décrit ce que l'activation fera. Il n'a pas d'attribut `aria-pressed`.
- Changer le thème préserve la concentration.

## JavaScript

`SF.Loader.setTheme(preference)` accepte `system`, `light` ou `dark` et renvoie `false` pour toute autre valeur. Un choix explicite est mémorisé pendant 30 jours dans le cookie `sf-theme`, avec le chemin `/` et sans attribut de domaine. Les pages de l’hôte courant se partagent ainsi la préférence, indépendamment des sous-domaines. `setTheme('system')` supprime le cookie.

Après un changement de thème, l’événement `sf-theme-change` est émis sur `window`, avec dans `detail` les champs `theme` (`light` ou `dark`, le thème appliqué) et `preference` (`system`, `light` ou `dark`, le mode choisi).

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

Si votre page gère son propre thème, définissez `SF_BOOT_CONFIG.theme = false` avant que Core ne démarre. Le Framework laisse alors les classes de thème seules et saute la lecture de la préférence enregistrée.

## Voir aussi

- [Thèmes clairs et sombres](/fr/guide/colour/themes/#thèmes)
- [Toutes les variables](/fr/guide/colour/all-tokens/)
