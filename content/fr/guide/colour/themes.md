---
title: "Thèmes"
description: "Choisissez le thème clair ou sombre, suivez les préférences du système et personnalisez les rôles des couleurs du projet."
---

# Thèmes

Changez de thèmes pour modifier les valeurs des rôles de couleur tout en gardant le même balisage. Cette page couvre les thèmes intégrés, l'API de sélection, la personnalisation du projet et les vérifications qui maintiennent les thèmes cohérents.

## Thèmes

Un thème détermine les valeurs des rôles de couleur. Le framework fournit des thèmes clairs et sombres, et Core sélectionne lequel s'applique à la page.

### Comment fonctionne un thème

Les classes `.theme-light` et `.theme-dark` sélectionnent le schéma de couleur CSS :

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Chaque rôle a **une déclaration** avec les valeurs pour les deux thèmes côte à côte dans `light-dark()` :

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

Avec `color-scheme: light`, le navigateur utilise la première valeur . Avec `dark`, il utilise la seconde . Définir ensemble donne au rôle une valeur pour les deux thèmes .

Les barres de défilement, les entrées natives et les cases à cocher suivent également `color-scheme`, de sorte qu'elles correspondent au thème de cadre.

### Comment une page sélectionne son thème

Avant le premier rendu, Core sélectionne un thème et définit la classe sur `<html>` :

1. Si le cookie `sf-theme` contient une préférence explicite de `light` ou `dark`, utilisez-le.
2. Sinon, suivez le réglage `prefers-color-scheme` du périphérique et mettez à jour la page chaque fois que ce réglage change.

Le Loader gère la sélection. L'exemple montre comment sélectionner le mode sombre, suivre à nouveau le système, modifier le thème actuel et écouter les changements :

```js
SF.Loader.setTheme('dark');    // persister un choix explicite
SF.Loader.setTheme('system');  // suivre à nouveau le système
SF.Loader.changeTheme();       // alterner entre les thèmes clair et sombre

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

L'objet `detail` sur l'événement `sf-theme-change` contient:

| Champ | Valeurs | Signification |
|:---|:---|:---|
| `theme` | `light`, `dark` | Le thème affiché actuellement. |
| `preference` | `system`, `light`, `dark` | Le choix de l'utilisateur. Avec `system`, il n'y a pas de cookie `sf-theme` et la page suit l'appareil. |

Core expédie `sf-theme-change` une fois au démarrage avec les valeurs initiales, puis chaque fois que le thème ou la préférence change. Après le démarrage, lisez les deux valeurs à partir des propriétés en lecture seule de Loader :

```js
SF.Loader.theme;            // 'light' ou 'dark'
SF.Loader.themePreference;  // 'system', 'light' ou 'dark'
```

Utilisez un bouton avec la classe `.sf-theme-button` pour un sélecteur de thème prêt à l’emploi. Pour sélectionner une préférence particulière, sélectionnez `data-theme` sur `system`, `light`, ou `dark`. Le framework définit à la fois `aria-pressed` et la classe visuelle `active` :

- Un bouton avec `data-theme` est appuyé lorsque sa valeur correspond à `preference`. Le bouton système est appuyé alors qu'il n'y a pas de choix explicite.
- Un bouton sans `data-theme` se déplace entre la lumière et le noir. Il est appuyé lorsque la page est sombre.

Chaque bouton d'un groupe de sélection de thèmes est une commutation séparée, donc chacun utilise `aria-pressed`.

Pour gérer le thème dans le code de projet, désactiver la sélection automatique avec `window.SF_BOOT_CONFIG = { theme: false }`. Inclure la classe de thème sur `<html>` dans le balisage ainsi le [les rôles couleur sont déclarés](/fr/guide/colour/design-tokens/#où-les-jetons-sont-déclarés).

### Une région avec un thème différent

Core 's base `body` règle dans `core.css` définit `--sf-surface-page` comme le fond et `--sf-on-surface` comme la couleur du texte. Une page avec un thème sur `<html>` a déjà son arrière-plan. Voir [Contenu des couches](/fr/guide/colour/cascade-layers/#contenu-des-couches).

Appliquer une classe thématique à une région lorsque, par exemple, une section sombre apparaît sur une page lumineuse. La classe met à jour les rôles et définit la couleur du texte de la région à `--sf-on-surface`, de sorte que vous pouvez omettre `color-on-surface`. **Définir explicitement le fond de la région**:

```html
<section class="theme-dark bg-surface-page">
  Bloc sombre sur une page lumineuse
</section>
```

Sans arrière-plan local, la page montre des éléments translucides tels que des champs remplis, des blocs de code et des boutons tonaux. Le texte clair du thème sombre s'assied alors sur la page lumineuse.

Pour un élément qui nécessite un traitement contrasté dans les deux thèmes, utilisez la paire inverse `--sf-surface-inverse` et `--sf-on-surface-inverse`. Utilisez les rôles `-fixed` pour les couleurs qui doivent rester fixes.

### Thèmes propres au projet

Le [champ de couleur de la marque](/fr/smart/forms/color/#couleur-de-la-marque) construit un thème à partir d'une couleur de marque. Il produit une règle CSS pour votre calque de projet avec des tons de palette et leurs variantes translucides. Pour créer un thème personnalisé, surpassez les primitifs ou les rôles dans un [couche de cascade du projet](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework) chargé après `core.css`. Gardez les fichiers compilés Core intacts. L'exemple suivant montre trois façons de personnaliser le thème :

```css
@layer project {
  /* Palette personnalisée : les rôles l'héritent par des jetons primitifs. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* Rôle personnalisé pour les deux thèmes. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* Ou pour un seul thème. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Règles :

- **Définir les primitifs sur `:root`.** Le navigateur résout `var()` avant de sélectionner un côté de `light-dark()`, donc les deux thèmes prennent le nouveau ton.
- **Définir les rôles de couleur sur les classes de thèmes.** Une région de thème niché déclare les rôles à nouveau sur son propre élément, surpassant une valeur héréditaire de `:root`.
- Personnalisez les surfaces, les ombres et les limites à travers des rôles tels que `--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay` et `--sf-outline`.

### Thèmes supplémentaires

Pour ajouter un thème muet, à contraste élevé ou teinté aux côtés de la lumière et de l'obscurité, définir une classe de projet qui définit `color-scheme`. Surpasser les primitifs ou les rôles pour cette classe.

### Voir aussi

- [Où les jetons sont déclarés](/fr/guide/colour/design-tokens/#où-les-jetons-sont-déclarés) — où les rôles de couleur prennent effet.
- [Remplacer les valeurs du framework](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework) — pourquoi le projet CSS a priorité.
- [Remplacer une palette](/fr/guide/colour/palettes/#remplacer-une-palette) — définir de nouveaux tons de marque.
- [Vérifications](#vérifications) — le contrat `theme-owner`.
- [Modification de la conception](#modification-de-la-conception) — personnaliser l'apparence des composants.
- [Changement de thème](/fr/components/tools/theme/) — la référence `.sf-theme-button`.

## Comment les composants et les utilitaires utilisent les thèmes

Les jetons, les couleurs et les thèmes sont partagés entre les couches de framework. Utilitaires, composants et composants intelligents lisent tous les mêmes rôles, donc changer le thème les met à jour ensemble.

### Couches et rôles du framework

**Utilities** exposer les rôles comme des classes. Par exemple, `color-primary` définit `color: var(--sf-primary)`, `bg-surface-container` applique un remplissage de conteneur, `border-outline` applique une limite de contrôle, et `hover:bg-primary` définit un arrière-plan hover. Les classes prennent de nouvelles valeurs lorsque le thème change. Voir [Couleurs](/fr/guide/utilities/values/#couleurs) et la référence de l'utilitaire.

Les **composants** utilisent les rôles par l’intermédiaire de leurs propres jetons. `scheme` sélectionne une famille de rôles et `status` une famille d’états. `appearance` désigne un aspect au sein de cette famille, par exemple un fond uni, un fond de conteneur ou un contour. Un même aspect fonctionne avec plusieurs jeux de couleurs et suit les changements de thème. Voir [Structure des composants](/fr/guide/components/what-is/#construction-d-un-composant) et [Paramètres des composants partagés](/fr/guide/components/settings/#réglages-communs-aux-composants).

**Les composants intelligents** rendent les mêmes classes et utilisent les mêmes jetons. Voir [Composants intelligents](/fr/guide/smart-components/).

**Cascade calques** déterminent la priorité. Pour les déclarations normales, la géométrie des composants a priorité sur les utilitaires, les états ont priorité sur les surcharges de composants, et les règles de projet non stratifiées ont priorité sur les règles stratifiées. Voir [Couches de cascade](/fr/guide/colour/cascade-layers/).

### Comment les pièces s'intègrent

```text
palette (primitives, :root)
   └─ roles (theme classes, light-dark)
        ├─ component tokens → components and smart components
        └─ color, background, border, and height utilities
```

Choisissez le changement selon son champ d'application :

- Pour un changement de marque, mettez à jour la palette.
- Pour modifier la façon dont une couleur est utilisée, mettez à jour le rôle.
- Pour modifier la structure d'un composant intelligent, fournir un [modèle de projet](/fr/guide/smart-components/markup/).

Ces changements utilisent des points de personnalisation supportés et laissent l'implémentation du composant et les variables internes seules. Voir [Modification de la conception](#modification-de-la-conception).

### Voir aussi

- [Couleurs](/fr/guide/utilities/values/#couleurs) — utilitaires couleur.
- [Structure des composants](/fr/guide/components/what-is/#construction-d-un-composant) et [Paramètres des composants partagés](/fr/guide/components/settings/#réglages-communs-aux-composants) — composants et leurs options.
- [Composants intelligents](/fr/guide/smart-components/) — composants intelligents et leurs modèles.

## Vérifications

Les tests de contrat dans la source de cadre vérifient le système de couleur. Les projets peuvent utiliser les mêmes exigences lors de la personnalisation.

| Contrat | Ce qu'il vérifie |
|:---|:---|
| `token-derivation` | Les valeurs numériques de conception proviennent des primitifs de couleur et de l'échelle de taille. |
| `declared-tokens` | Chaque jeton lu par les styles compilés a une déclaration. |
| `core-layer-order` | L'ordre des couches en cascade apparaît en premier et est déclaré une fois. |
| `alpha-scale` | L'opacité utilise les étapes de l'échelle, chaque primitif est utilisé, et son nom correspond à son opacité. |
| `control-boundary`, `border-roles` | La limite de contrôle utilise `--sf-outline` avec un contraste de 3:1, et une limite désactivée est moins proéminente qu'une limite active. |
| `disable-role` | Les rôles des éléments désactivés ont les valeurs attendues. |
| `muted-role` | Les rôles à faible contraste sont maintenus à l'écart du texte destiné à la lecture. |
| `icon-colour-roles` | Les icônes utilisent l'un des trois rôles, et leur règle de couleur est à l'intérieur d'une couche de cascade. |
| `elevation-shadow`, `elevation-text` | L'élévation paire une surface avec une ombre, et le texte secondaire passe des vérifications de contraste à tous les niveaux. |
| `theme-owner` | Sélection du thème, persistance et événement `sf-theme-change`. |

### Voir aussi

- [Principes de qualité du framework](/fr/guide/standards/quality-principles/) et [Vérifications du framework](/fr/guide/standards/framework-checks/) — normes et essais.
- [Contraste](/fr/guide/colour/contrast/) — seuils de contraste.
- [Une échelle commune](/fr/guide/colour/transparency/#une-échelle-commune) — l'échelle d'opacité.

## Modification de la conception

Un projet peut personnaliser le cadre à trois niveaux. Choisissez celui qui correspond à la portée du changement.

### Trois niveaux de personnalisation

| Niveau | Quels changements | Comment | Référence |
|:---|:---|:---|:---|
| Jetons partagés | Apparence entre les composants | Définissez des rayons partagés, des rôles de couleur, des primitifs de palette, des étapes de taille ou de typographie. | [Palettes](/fr/guide/colour/palettes/), [Rôles des couleurs](/fr/guide/colour/colour-roles/), [Thèmes du projet](#thèmes-propres-au-projet), [L'échelle de taille](/fr/guide/size-and-type/size-ladder/), [Typographie](/fr/guide/size-and-type/typography/), [Radiaux de coin](/fr/guide/size-and-type/borders-and-radii/#rayons-des-angles) |
| Variables des composants publiques | Couleurs, bordures, rayons ou espacement intérieur sur un composant | Utilisez des noms stables avec un seul trait après le nom du bloc, comme `--sf-button-radius`. | [Variables des composants](/fr/guide/components/what-is/#variables-du-composant) et les variables de personnalisation listées dans la référence du composant |
| Modèle de composant intelligent | Structure et style d'un composant intelligent | Fournir un modèle de projet externe qui préserve le comportement des composants. | [Balisage et modèles](/fr/guide/smart-components/markup/) |
| Variables internes des composants | Réservé à la mise en œuvre | Les noms tels que `--sf-button--…` connectent les parties d'un composant à l'intérieur. | [Variables des composants](/fr/guide/components/what-is/#variables-du-composant) |

### Jetons partagés

Les composants lisent les mêmes jetons partagés, donc modifier une valeur met à jour leur apparence de manière cohérente. Cet exemple réduit les rayons d'angle et modifie la police tout au long de l'interface en utilisant un [calque projet](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework) :

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

Les étapes de l'échelle de référence des rayons. De même, modifier les couleurs de la marque par [remplacer les tons de la palette](/fr/guide/colour/palettes/#remplacer-une-palette) ou les rôles supérieurs sur [classes thématiques](#thèmes-propres-au-projet).

### Modèles de composants intelligents

Si les jetons partagés ne peuvent pas exprimer la structure dont vous avez besoin, chargez un gabarit externe. Le composant conserve son comportement, ses événements et son état. Le gabarit modifie le balisage et ses styles :

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/actifs/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

Le modèle est en `/assets/project/smart-templates/button/compact/index.js`, avec `index.css` à côté . Voir le [modèle de contrat de module](/fr/guide/smart-components/markup/#le-modèle-par-défaut-définit-le-balisage).

### Règles

- Utiliser des jetons partagés pour les changements de conception, en choisissant des valeurs parmi les échelles et la palette.
- Changer la structure d'un composant intelligent avec un [Modèle externe](/fr/guide/smart-components/markup/).
- Personnalisez un seul composant à l'aide de variables publiques documentées comme `--sf-button-radius` ou `--sf-badge-color`, le cas échéant.
- Laisser les variables de composants internes telles que `--sf-button--…` et `--sf-input-field--…` au composant. Leurs noms et structure peuvent changer. [jetons de thème](/fr/guide/colour/all-tokens/) partagé comme `--sf-focus--width` et `--sf-radius--ui` restent des points de personnalisation du projet même s'ils contiennent des doubles traits.
- Effectuez des changements dans les styles de projet. Évitez d'éditer des fichiers compilés ou d'augmenter la spécificité du sélecteur pour surpasser les règles des composants.
- Si une variante manquante servirait plusieurs projets, élever comme une exigence de cadre. Voir [Composante du projet ou services publics](/fr/guide/components/examples-and-project/#composants-et-utilitaires-du-projet).

### Voir aussi

- [Remplacer les valeurs du framework](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework) — le calque du projet.
- [Remplacer une palette](/fr/guide/colour/palettes/#remplacer-une-palette) et [Thèmes propres au projet](#thèmes-propres-au-projet) — palettes et thèmes de projet.
- [L'échelle de taille](/fr/guide/size-and-type/size-ladder/), [Typographie](/fr/guide/size-and-type/typography/), et [Radiaux de coin](/fr/guide/size-and-type/borders-and-radii/#rayons-des-angles) — dimensions et type partagés.
- [Balisage et modèles](/fr/guide/smart-components/markup/) — modèles de composants intelligents.
