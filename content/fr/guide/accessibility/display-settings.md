---
title: "Réglages d’affichage"
description: "Utilisez le panneau sf-display-settings pour agrandir le texte jusqu’à 200 %, choisir une palette et adapter les espacements, les images et les animations."
---

# Réglages d’affichage

Le panneau donne accès à des préférences parfois absentes ou difficiles à trouver sur l’appareil. On peut agrandir le texte, changer les couleurs, élargir les espacements, afficher les images en niveaux de gris ou les masquer, et arrêter les animations. Ces choix s’appliquent à toutes les pages du site et restent dans le navigateur. Le panneau n’écrit aucun cookie et ne transmet rien au serveur.

## Exemple

Utilisez les boutons du panneau pour modifier la taille du texte, les couleurs et les espacements dans tout l’exemple. Le code figure dans l’onglet JavaScript.

:::example {id="guide/accessibility/display-settings" label="Réglages d’affichage" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Installation

Insérez l’élément `sf-display-settings`. Avec `layout="disclosure"` (valeur par défaut), il affiche un bouton dans l’en-tête ou le pied de page. Le panneau s’ouvre sous ce bouton. Utilisez `layout="panel"` pour le laisser ouvert sur une page de réglages dédiée.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Mode pour personnes malvoyantes"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

Le bouton porte par défaut le libellé « Réglages d’affichage ». Si votre public connaît déjà un autre intitulé, indiquez-le avec `label`, comme dans l’exemple. Activez `show-font` et `show-links` pour proposer le choix de la police et le soulignement des liens. Ces deux options sont masquées par défaut.

## Commandes du panneau

| Groupe | Choix | Effet |
|:---|:---|:---|
| Texte | 100 %, 125 %, 150 %, 175 %, 200 % | Applique un facteur à la taille de texte du navigateur. Le grossissement à 200 % sans défilement horizontal est prévu par le critère WCAG 1.4.4 et l’arrêté russe nº 953. |
| Couleur | Couleurs du site, noir sur blanc, blanc sur noir, jaune sur noir, bleu sur bleu clair, brun sur crème | Les cinq palettes du framework offrent un contraste d’au moins 13:1 pour le texte et 7:1 pour les liens. Les liens y sont toujours soulignés. |
| Espacement | Normal, élargi | Le mode élargi utilise les valeurs du critère WCAG 1.4.12, proportionnelles à la taille de police : 1,5 pour la hauteur de ligne, 2 pour les paragraphes, 0,12 pour les lettres et 0,16 pour les mots. |
| Images | Couleur, niveaux de gris, masquer | Lorsqu’une image est masquée, son texte `alt` la remplace. |
| Animations | Selon l’appareil, arrêter | Arrête les animations, le défilement automatique et les effets, même si la préférence système n’a pas changé. |
| Affichage standard | — | Rétablit l’apparence habituelle du site et efface les préférences enregistrées. |

## Priorité aux préférences de l’appareil

Le panneau tient compte des préférences déjà définies sur l’appareil :

- Les niveaux de grossissement multiplient la taille du texte définie dans le navigateur.
- Avec un thème de contraste Windows (`forced-colors`), le groupe Couleur est désactivé et indique que l’appareil gère les couleurs.
- L’option d’animation « Selon l’appareil » indique si le système demande déjà une réduction des animations.

## Appliquer les réglages sans panneau

Core applique les préférences à chaque page, y compris en l’absence de panneau. Le site peut aussi choisir une palette avec un attribut de `<html>` ou via [`SF.displaySettings`](/fr/guide/functions/person/display-settings/).

## Portée du panneau

La synthèse vocale relève des technologies d’assistance. Le panneau ne propose ni police spécifique à la dyslexie, ni règle de lecture, ni profil lié à une pathologie. Le bénéfice de ces fonctionnalités reste à établir ou le système d’exploitation les fournit plus efficacement. La conformité du site doit être évaluée séparément. Voir [Normes et déclarations de conformité](/fr/guide/accessibility/standards/).

## Accessibilité

- Le déclencheur est un bouton natif doté de `aria-expanded`. Échap ferme le panneau et replace le focus sur le bouton.
- Le panneau forme un groupe nommé par `label`. Chaque réglage forme un groupe de boutons avec `aria-pressed`, dont un seul est enfoncé.
- Les boutons de réduction et d’agrandissement annoncent la nouvelle taille sans interrompre la lecture en cours du lecteur d’écran.
