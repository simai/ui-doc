---
title: "Jetons de design"
description: "Utilisez les variables CSS du framework pour définir l’aspect des composants et des utilitaires dans chaque thème."
---

# Jetons de design

Les jetons design fournissent les valeurs de style utilisées par les composants de framework et les utilitaires. Changez un jeton partagé pour mettre à jour l'interface sans modifier les composants individuels.

## Qu'est-ce qu'un jeton de design?

Une **design token** est une valeur nommée styling exprimée comme une propriété personnalisée CSS avec le préfixe `--sf-`. Exemples incluent `--sf-primary`, `--sf-surface-page`, `--sf-space-2`, et `--sf-focus--width`.

Un jeton nomme la valeur qu'un design appelle. Un bouton peut demander l'accent primaire, `--sf-primary`, sans spécifier une couleur telle que `#005bbe`. Le thème et la palette de projet déterminent la couleur réelle.

Les jetons offrent trois avantages :

- **Mise à jour partagée.** Changer un jeton pour mettre à jour chaque composant qui l'utilise.
- **Noms médian.** Un nom tel que `--sf-on-error-container` vous dit où utiliser la couleur avant de chercher sa valeur.
- **Thèmes réutilisables.** Gardez le balisage et les noms de jetons identiques entre les thèmes. Seuls les valeurs changent.

## Deux sources de valeurs

Les valeurs numériques de conception proviennent de deux sources:

1. **Les primitifs de couleur** définissent les tons de palette et leurs variantes translucides, comme `--sf-neutral-50` et `--sf-primary-50--alfa-12`.
2. **L'échelle de taille** définit les étapes de dimension et la valeur à un pixel. Voir [Unité de base et échelle primitive](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive) et [Étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels).

Rôles, jetons de composants et jetons d'utilité renvoient à ces sources. Le remplacement d'une palette ou d'une échelle affecte donc chaque partie qui l'utilise.

Les littéraires sont autorisés dans ces cas :

- Un retour à l'intérieur de `var()`, comme `var(--sf-black, #000)`. Le littéral n'est utilisé que lorsque la variable n'est pas disponible.
- Zero, qui a la même signification à chaque échelle.
- Le rayon de la pilule `1000px`, intentionnellement assez grand pour produire des extrémités complètement arrondies.

Le contrat `token-derivation` rejette des jetons qui définissent leur propre couleur ou longueur en dehors des primitifs et autorise des exceptions.

## Trois niveaux : primitive, rôle et jeton de composant

Chaque niveau fait référence à celui qui est avant lui.

| Niveau | Ce qu'il contient | Exemple | En fonction du thème ? |
|:---|:---|:---|:---|
| Primitifs | Une couleur ou dimension spécifique | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | Non |
| Rôle (jeton sémantique) | Le but d'une couleur ou dimension | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Oui |
| Jeton d'élément | Une propriété d'un composant | `--sf-button--background-color`, `--sf-icon--color` | Par son rôle |

Un bouton rempli dans l'accent primaire utilise les trois niveaux:

```css
/* Primitif : défini sur :root */
--sf-primary-40: #005bbe;

/* Rôle : les deux valeurs du thème sont définies sur la classe de thème */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Jeton de composant: styles de boutons */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

La composante fait référence à un rôle, et le rôle fait référence aux primitifs.

- **Primitives** définissent les couleurs elles-mêmes. Changez-les pour mettre à jour la palette de la marque.
- **Roles** définissez le but et le comportement du thème. Changez un rôle pour ajuster une règle, par exemple pour rendre les bords de terrain moins proéminents.
- **Les jetons de composants** permettent aux variantes et états d'ajuster l'apparence des pièces individuelles en interne.

** Quel niveau un projet devrait-il utiliser?**

- Utiliser **roles** dans l'interface et dans les styles de projet.
- Référencer directement un primitif lors de la configuration d'un thème ou de la sélection délibérée d'une couleur qui doit rester fixe entre les thèmes.
- Personnalisez le design en utilisant des jetons partagés. Pour des changements plus profonds à un composant intelligent, utilisez son modèle. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception).

## Conventions de nommage

Le nom d'un jeton vous explique comment l'interpréter.

**Préfixe.** Les jetons Framework commencent par `--sf-`. Donnez aux jetons Project leur propre préfixe, comme `--project-…`, de sorte qu'ils restent distincts lorsque le framework est mis à jour.

**Les synonymes** rejoignent les mots dans un nom, comme dans `--sf-surface-container` et `--sf-on-primary-container`.

**Doubles traits d'union** séparent le propriétaire de sa propriété ou de sa variation.

| Nom | Propriétaire | Biens |
|:---|:---|:---|
| `--sf-focus--color` | Indicateur de focus | Couleur |
| `--sf-primary-50--alfa-12` | Tonalité 50 dans la palette primaire | 12 % opacité |
| `--sf-button--background-color` | Bouton | Couleur de fond |
| `--sf-input-field--border-color` | Champ Partie d'une entrée | Couleur de la bordure |

**Les nombres identifient les étapes de l'échelle.** Pour les couleurs, le nombre donne un ton de palette ( `-40` ) ou un pourcentage d'opacité ( `--alfa-12` ). Pour les dimensions, il identifie une étape de taille, comme dans `--sf-space-2` ou `--sf-radius-1\/2`. Échappez de la barre oblique lorsqu'on fait référence à une étape fractionnelle : `var(--sf-space-1\/2)`. Sans l'arrière-plan, le navigateur baisse la déclaration invalide.

**Modificateurs de rôle** réapparaissent selon les familles de couleurs :

| Fragment de nom | Signification | Exemple |
|:---|:---|:---|
| `on-` | Contenu tel que le texte ou les icônes sur l'arrière-plan du rôle | `--sf-on-primary` |
| `-container` | Remplir subtilement la teinte du rôle pour une petite zone | `--sf-error-container` |
| `-hover`, `-active` | Le même rôle au survol ou la pression | `--sf-primary-hover` |
| `-state-…` | Couche d'état translucide sur une surface: `-hover`, `-select`, ou `-active` | `--sf-primary-state-select` |
| `-strong` | Un voile plus fort dans la teinte du rôle | `--sf-primary-container-strong` |
| `-variant` | Version de bas contraste d'un rôle | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<level>` | Contexte pour un emplacement spécifique: `page`, `area`, `card`, `raised`, `popup`, ou `popup-nested`. Voir [Surfaces](/fr/guide/colour/surfaces/). | `--sf-surface-card` |
| `-inverse` | Une paire qui inverse le clair et le sombre | `--sf-surface-inverse` |
| `-fixed` | Valeur qui reste la même entre les thèmes | `--sf-on-surface-fixed` |
| `-outline` | Bordure dans la teinte du rôle | `--sf-error-outline` |
| `-disabled` | Élément désactivé | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

Les noms primitifs translucides utilisent l'orthographe `alfa`, comme dans `--sf-primary-50--alfa-12`. Les [valeurs alpha neutres](/fr/guide/colour/transparency/#valeurs-alpha-neutres) utilisent `--sf-alpha-*`.

## Où les jetons sont déclarés

Core expédie ses jetons en `core.css`. Les primitifs de couleur et les rôles, les étapes d'échelle, les ombres et les valeurs d'opacité sont en `sf.base`. Les variables de viewport internes sont en `sf.tokens`. Les unités de dimensionnement de base ( `--sf-px`, `--sf-a0` par `--sf-i9` ) et `z-index` pas sont en `:root` à l'extérieur d'une couche. Voir [Couches de cascade](/fr/guide/colour/cascade-layers/).

- **Les primitifs de couleur** sont déclarés une fois sur `:root`, indépendamment du thème.
- **Les rôles de couleur** sont déclarés sur les [classes thématiques](/fr/guide/colour/themes/#thèmes), `.theme-light` et `.theme-dark`.
- **Les jetons composites** sont déclarés dans les propres styles du composant sur son sélecteur racine ou sur une de ses parties.

**Les rôles de couleur ne sont disponibles que lorsqu'une classe de thème s'applique.** Normalement, Core définit la classe sur `<html>` (voir [Comment une page sélectionne son thème](/fr/guide/colour/themes/#comment-une-page-sélectionne-son-thème) ). Si le script Core est absent ou désactivé, définissez une classe de thème dans le balisage. Sinon, les rôles de couleur ne sont pas définis et les composants perdent leurs couleurs.

La référence [Toutes les variables](/fr/guide/colour/all-tokens/) est générée à partir de fichiers Core construits et liste leurs valeurs par défaut. La palette, la taille et les primitifs d'opacité ont des références séparées. Pour une valeur de sortie exacte, inspectez `distr/core/css/core.css` dans cette distribution. Les valeurs du bureau pour les jetons réactifs sont à l'intérieur de la requête médiatique du bureau.

## Taille des icônes

L'échelle d'une icône dépend de l'endroit où elle apparaît.

Une icône **standalone**, telle qu'un symbole de statut, un marqueur ou une décoration, utilise `--sf-icon-size-*`. Ces tailles restent fixes sur les largeurs de la vue.

| Jeton | Taille | Jeton | Taille |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

Un **icon à l'intérieur d'une commande**, tel qu'un bouton, un champ, une balise ou une liste d'éléments, suit la hauteur de la ligne de la commande. La boîte d'icônes et le glyphe correspondent à cette hauteur, donc l'icône s'intègre dans une ligne sans l'élargir. Cet exemple montre la règle pour un bouton de taille `1` :

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

À l'étape `1` sur un grand écran, l'icône autonome correspond à la taille de la police. Le texte utilise [taille réactive](/fr/guide/size-and-type/adaptive-sizing/), tandis que l'échelle d'icône autonome reste fixe. Sur un écran étroit, le texte de l'étape `1` est de 14 px avec une hauteur de ligne de 20 px, tandis que `--sf-icon-size-1` reste 16 px. Une icône à l'intérieur d'un contrôle suit la hauteur de ligne de sorte qu'il se rétrécit avec le texte.

| Pas `1` | Grand écran | Écran étroit |
|:---|---:|---:|
| Taille des polices | 16 px | 14 px |
| Hauteur de la ligne et icône à l'intérieur d'une commande | 24 px | 20 px |
| Icône autonome ( `--sf-icon-size-1` ) | 16 px | 16 px |

Pour les couleurs des icônes, voir [Trois rôles pour les couleurs d’icônes](/fr/guide/colour/colour-roles/#trois-rôles-pour-les-couleurs-d-icônes).

## Autres jetons Core

Core définit également les familles suivantes. Recherchez leurs valeurs par défaut dans [Toutes les variables](/fr/guide/colour/all-tokens/).

- **Largeur du conteneur:** `--sf-container-1--size-max` jusqu'à `--sf-container-8--size-max`, de 60 à 112 rem . Celles-ci s'appliquent depuis le point d'arrêt `lg`.
- **Opacité de l'élément:** `--sf-opacity-10` par `--sf-opacity-90`, de 10 % à 90 % en incréments de 10.
- ** Ordre de mise en place:** `--sf-z-index--1` ( `-1` ), `--sf-z-index-0` ( `0` ), et `--sf-z-index-1` par `--sf-z-index-9` ( `10` par `90` par incréments de `10` ).

Les étapes `z-index` définissent l'ordre relatif. Donnez-leur des rôles spécifiques à un projet lorsque cela est utile, par exemple `--project-layer-modal: var(--sf-z-index-8)`.

## Utiliser des jetons dans un projet

**Choisissez un rôle pour l'objectif visé.** La présente note utilise des jetons partagés pour son contexte, son texte et sa bordure :

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

La note fonctionne dans les deux thèmes et sur différents horizons sans règles supplémentaires.

**Donner des noms descriptifs et des valeurs du framework de référence pour le projet**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

Le nom du projet explique le but de votre interface. Le référencement d'un jeton de framework maintient la valeur cohérente lorsque le framework est personnalisé.

**Utilisez les étapes existantes.** Pour une nouvelle couleur, recherchez d'abord un rôle avec le bon sens. Pour l'opacité, utilisez une étape sur le [échelle de transparence](/fr/guide/colour/transparency/). Les valeurs arbitraires manquent d'un nom sémantique et échouent les contrats token.

**Où surpasser les valeurs :**

- Définir les rôles primitifs et de dimensionnement sur `:root`.
- Définir les rôles de couleur sur les classes de thème. Voir [Thèmes propres au projet](/fr/guide/colour/themes/#thèmes-propres-au-projet).

Chargez le projet CSS après `core.css` et suivez le [ordre du calque en cascade](/fr/guide/colour/cascade-layers/) afin que les surcharges aient priorité. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception) pour lequel les jetons à changer.

## Voir aussi

- [Couches de cascade](/fr/guide/colour/cascade-layers/) — où les jetons sont assis dans la cascade.
- [Toutes les variables](/fr/guide/colour/all-tokens/) — Core variables et par défaut.
- [Couleurs primitives et palettes](/fr/guide/colour/palettes/) et [Rôles des couleurs](/fr/guide/colour/colour-roles/) — le système de couleur.
- [Unité de base et échelle primitive](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive) et [Étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels) — échelles de dimensionnement.
- [Vérifications](/fr/guide/colour/themes/#vérifications) — contrats symboliques.
- [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception) — personnalisation du projet.
