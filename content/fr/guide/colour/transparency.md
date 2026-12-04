---
title: "Transparence"
description: "Choisissez les étapes d'opacité pour les états d'interaction, les remplissages de conteneurs et les traits sur les surfaces claires et sombres."
---

# Transparence

La transparence laisse apparaître la couleur de la surface sous un calque. Le framework utilise une échelle d'opacité pour les états d'interaction, les remplissages de conteneurs et les bordures à travers les fonds.

## Pourquoi utiliser des couleurs translucides?

Un remplissage d'état, une ligne planée, une bordure de champ, et une étiquette désactivée chacun laissent une quantité différente de la surface sous-jacente montrer.

**Un rôle translucide s'adapte au fond sous lui.** Un champ rempli peut rester distinct sur une page blanche, une région grise ou un panneau surélevé. Un gris opaque choisi pour l'une de ces surfaces pourrait disparaître contre une autre ou se démarquer trop fortement.

Le framework utilise donc des couleurs translucides pour les états, conteneurs et bordures. Le texte primaire est opaque.

## Une échelle commune

Le nombre dans un jeton de transparence est son pourcentage **opacité**. Par exemple, `--sf-primary-50--alfa-12` est le ton primaire 50 à 12 % opacité.

L'échelle de cadre a ** onze étapes: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64 et 80**. Le contrat `alpha-scale` rejette les étapes en dehors de cet ensemble et les primitifs dont l'opacité réelle diffère de leurs noms.

Jusqu'à 32, les étapes sont à quatre points de pourcentage. À ces niveaux, un petit changement fait une différence notable à la quantité de teinte. Les trois étapes plus grandes distinguent la façon dont un trait se détache.

## Trois familles

Choisissez une famille selon ce que la couleur a besoin de communiquer.

** Couches d'état : 4, 8 et 12.** Elles montrent comment une surface réagit à l'interaction.

| État | Étape | Rôle |
|:---|:---|:---|
| Survol | 4 | `--sf-{role}-state-hover` |
| Sélectionné | 8 | `--sf-{role}-state-select` |
| Appuyée | 12 | `--sf-{role}-state-active` |

L'opacité reste la même pour les deux thèmes. Le ton change de 50 en mode clair à 90 en mode sombre.

**Remplissements : 12–32.** Ces valeurs teintent le fond du conteneur dans la couleur de son rôle et permettent d’en distinguer les différents états.

| État | Clair | Sombre | Rôle |
|:---|:---|:---|:---|
| Conteneur | 12 | 24 | `--sf-{role}-container` |
| Conteneur au survol | 16 | 28 | `--sf-{role}-container-hover` |
| Conteneur à l’appui | 20 | 32 | `--sf-{role}-container-active` |

Deux règles déterminent ces étapes :

- **Ajouter quatre points de pourcentage** à chaque état successif.
- **Ajouter douze points de pourcentage dans le thème sombre** par rapport au même état dans le thème clair. Une teinte montre moins clairement sur une surface sombre, de sorte que l'augmentation restaure sa proéminence.

Utilisez ces règles pour calculer les étapes de remplissage pour un nouveau rôle.

**Traits : 48, 64 et 80.** Ces opacités s’appliquent aux éléments que l’utilisateur doit pouvoir lire ou repérer.

| Objet | Clair | Sombre | Rôle |
|:---|:---|:---|:---|
| Bordure d’un contrôle | 80 | 48 | `--sf-outline` |
| Texte et icônes désactivés | 80 | 48 | `--sf-on-surface-disabled` |
| Délimitation des éléments désactivés | 48 | 48 | `--sf-outline-disabled` |

Pour choisir l’opacité du trait, **mesurez son contraste** sur la surface. Voir [Contraste](/fr/guide/colour/contrast/). Par exemple, opaque `--sf-neutral-50` sur blanc donne 4,47:1. À 80 % d'opacité, la ligne est moins proéminente mais mesure encore 3,1:1. En mode sombre, ton 90 à 48 % d'opacité donne une limite 4,1:1 contre la page.

## Surfaces neutres

Les surfaces neutres translucides utilisent `neutral-50` en mode clair et `neutral-90` en mode sombre. La première ajoute du gris à la surface et la seconde du blanc proche. Les deux produisent une teinte subtile, de sorte que les étapes d'opacité peuvent rester les mêmes dans les différents thèmes :

| Objet | Étape | Rôle |
|:---|:---|:---|
| Survol | 4 | `--sf-surface-state-hover` |
| Sélectionné | 8 | `--sf-surface-state-select` |
| Appuyée | 12 | `--sf-surface-state-active` |
| Conteneur | 16 | `--sf-surface-container` |
| Conteneur au survol | 20 | `--sf-surface-container-hover` |
| Conteneur à l’appui | 24 | `--sf-surface-container-active` |
| Calque de surface renforcé | 32 | `--sf-surface-container-strong` |

Chacun de ces rôles a sa propre étape. Les conteneurs commencent à 16 pour les distinguer d'une surface pressée à 12. Le revêtement fort se trouve au-dessus du conteneur au fond le plus opaque parce qu'il couvre la page, tandis qu'un conteneur occupe une zone sur elle.

Le voile léger `--sf-surface-veil` a une fonction distincte. Il utilise le noir pur dans le thème clair et le blanc dans le thème sombre, à la fois à 8 % d'opacité, pour atténuer le contenu en dessous. Dialogues et tiroirs utilisent un **crim**, `--sf-scrim-color`, qui est noir à 64 % dans les deux thèmes. Voir [Voile d’assombrissement et effet de verre](/fr/guide/colour/surfaces/#voile-d-assombrissement-et-effet-de-verre).

La bordure de la région, `--sf-outline-variant`, est opaque 24 % dans les deux thèmes.

## Valeurs alpha neutres

Pour une superposition neutre sans rôle sémantique, utilisez `--sf-alpha-*`. Chaque étape utilise `--sf-alpha-base`, qui passe du noir en mode clair au blanc en mode sombre. Cet exemple applique une teinte subtile à un panneau :

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

L'étape contrôle à quel point le panneau contraste fortement avec son arrière-plan, de sorte que la même déclaration fonctionne dans les deux thèmes. Seuls les étapes en usage sont déclarés: **4, 8, 12 et 16**. Pour un état, conteneur, ou limite avec un but spécifique, utiliser son rôle nommé.

## Choisissez une étape pour un nouveau rôle

1. Identifier l'objet : retour d'interaction, remplissage d'un contenant, ou un trait visible.
2. Choisissez l'étape de cette famille. Utilisez la même opacité dans les deux thèmes pour une couche d'état. Pour un contenant teinté, ajoutez douze points à l'étape du thème clair en mode sombre.
3. Pour un trait, mesurez le contraste avec la surface et vérifier le seuil.
4. Si la combinaison de tons et d'opacité requis n'existe pas, ajouter un primitif en utilisant une étape sur l'échelle.

## Erreurs courantes

- **Réduire l’opacité du texte secondaire ou des icônes ordinaires.** Un élément translucide laisse voir le fond et peut sembler désactivé. Pour le contenu secondaire, utilisez le rôle opaque `--sf-on-surface-variant`. Réservez `--sf-on-surface-disabled`, translucide, aux éléments désactivés.
- **Stacking deux rôles translucides pour produire une troisième nuance.** Le résultat n'a pas de rôle nommé ou de contraste défini.
- ** Partage d'un rôle entre les bordures et le texte.** Un thème devrait être capable de changer les couleurs des bordures indépendamment du contenu lisible.

## Voir aussi

- [Nommage des primitives](/fr/guide/colour/palettes/#nommage-des-primitives) — noms des primitifs translucides.
- [Rôles des couleurs](/fr/guide/colour/colour-roles/) — rôles construits sur les étapes de l'opacité.
- [Contraste](/fr/guide/colour/contrast/) — seuils de contraste pour les traits.
- [Vérifications](/fr/guide/colour/themes/#vérifications) — le contrat `alpha-scale`.
