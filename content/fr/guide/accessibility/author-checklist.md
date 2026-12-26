---
title: "Liste de vérification pour les auteurs"
description: "Vérifiez les titres, les libellés, la langue, les couleurs, les formulaires, le clavier et la disposition des pages avec un fort grossissement."
---

# Liste de vérification pour les auteurs

SIMAI Framework prend en charge les composants. Cette liste porte sur les décisions qui relèvent de l’auteur du site. Testez les pages terminées avec leur contenu réel.

## Structure et texte

- Utilisez un seul `h1` par page et respectez la hiérarchie des titres suivants sans sauter de niveau.
- Définissez `lang` sur `<html>` et sur chaque passage écrit dans une autre langue.
- Prévoyez une région `<main>` pour que Core puisse ajouter le lien d’accès direct au contenu.
- Donnez aux liens un intitulé qui indique leur destination. Évitez « ici » et « en savoir plus » utilisés seuls.
- Donnez un `aria-label` à chaque bouton constitué uniquement d’une icône.

## Images et médias

- Pour une image informative, rédigez un texte `alt` qui transmet son sens. Pour une image décorative, utilisez `alt=""`.
- Sous-titrez les vidéos et fournissez une transcription des contenus audio.
- Si un mouvement automatique dure plus de cinq secondes, proposez un bouton de pause.

## Couleurs

- Dans les deux thèmes, vérifiez que le contraste des couleurs personnalisées atteint 4,5:1 pour le texte courant et 3:1 pour le grand texte et le contour des contrôles.
- Rendez l’information compréhensible sans la couleur. Nommez les états et décrivez les erreurs par du texte.

## Formulaires

- Donnez à chaque champ un libellé visible, même s’il contient déjà un texte indicatif.
- Placez le message d’erreur à côté du champ concerné. Expliquez le problème et la correction attendue.
- Signalez les champs obligatoires autrement que par la seule couleur d’un astérisque.

## Zoom et petits écrans

- Avec le texte à 200 % et une largeur de 320 px, la page doit tenir sans défilement horizontal.
- Prévoyez le **retour à la ligne des colonnes** au zoom. Une barre latérale de largeur fixe peut réduire le texte voisin à une lettre par ligne sans créer de barre de défilement horizontale. Vérifiez directement sa lisibilité.
- Lorsque les espacements sont élargis, le texte doit rester entier, sans chevauchement. Testez une hauteur de ligne de 1,5 fois la taille de police, un espacement des paragraphes de 2 fois cette taille, un espacement des lettres de 0,12 fois et des mots de 0,16 fois.

## Clavier

- Rendez chaque action du pointeur accessible au clavier. La tabulation doit suivre l’ordre de lecture.
- Gardez le focus visible, y compris lorsqu’il s’approche d’un en-tête fixe.
- À la fermeture d’une boîte de dialogue, replacez le focus sur le contrôle qui l’a ouverte.

## Essais

- Accomplissez les tâches principales uniquement au clavier.
- Écoutez la page avec un lecteur d’écran tel que VoiceOver ou NVDA.
- Ouvrez les [réglages d’affichage](/fr/guide/accessibility/display-settings/), choisissez le texte à 200 %, le jaune sur fond noir et l’espacement large, puis testez à nouveau les pages.
