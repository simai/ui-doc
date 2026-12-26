---
title: "Fonctions"
description: "Utilisez les fonctions de SIMAI Framework dans vos scripts pour charger des composants, formater des valeurs, traiter des actions, gérer l’affichage et mémoriser des préférences."
---

# Fonctions

Un script de page peut attendre Loader, créer un élément, formater une date dans la langue de la page, copier le texte, afficher une notification, ou garder un lecteur dans un flux. Chaque fonction a une page avec son but, la convention d'appel, la disponibilité, et un exemple interactif. Pour la liste complète des membres `window.SF` par couche, voir le [API JavaScript](/fr/guide/connection/js-api/).

## Chargement et disponibilité

Attendez Loader, chargez un composant, créez un élément ou écrivez un composant intelligent.

- [Attendre que Loader soit prêt](/fr/guide/functions/loading/ready/) — `SF.ready`
- [Chargement à la demande](/fr/guide/functions/loading/loader/) — `SF.Loader`
- [Attendre la définition d’un élément](/fr/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [Créer un élément](/fr/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [Charger la base des composants intelligents](/fr/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Définir un composant intelligent](/fr/guide/functions/loading/smart/) — `SF.smart`
- [API d’un ensemble de composants](/fr/guide/functions/loading/package/) — `SF.package`

## Texte, langue et valeurs

Afficher une valeur dans la langue de la page, rechercher une chaîne de composants, insérer HTML externe, ou appliquer un masque d'entrée.

- [Dates, nombres et tailles](/fr/guide/functions/text/format/) — `SF.format`
- [Langue de la page](/fr/guide/functions/text/language/) — `SF.language`
- [Libellés des composants](/fr/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [HTML externe](/fr/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Masques de saisie](/fr/guide/functions/text/mask/) — `SF.Mask`

## Actions sur la page

Copiez le texte, signalez le résultat d'une action ou changez de thème.

- [Copier du texte](/fr/guide/functions/actions/copy-text/) — `SF.copyText`
- [Copier du code en ligne](/fr/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [Notifications](/fr/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Thème](/fr/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Fenêtre et défilement

Vérifiez la largeur du viseur, conservez la position de lecture dans un flux ou positionnez un panneau par rapport à une ancre.

- [Seuils de largeur](/fr/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [Position de lecture](/fr/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Positionner un panneau par rapport à une ancre](/fr/guide/functions/screen/position/) — `SF.Position`
- [Disposition et type de pointeur](/fr/guide/functions/screen/device/) — `SF.device`
- [Appui prolongé](/fr/guide/functions/screen/long-press/) — `SF.longPress`

## Préférences de l’utilisateur

Mémorisez la vue préférée de l’utilisateur ou proposez-lui de choisir une icône.

- [Préférences d’affichage](/fr/guide/functions/person/preferences/) — `SF.Preferences`
- [Sélection d’une icône](/fr/guide/functions/person/icons/) — `SF.icons`

## Fonctions des ensembles de composants

Chaque ensemble de composants (pro, vue, chat, mail, éditeur, effets ou graphique) expose ses fonctions par le biais de [`SF.package('<set>')`](/fr/guide/functions/loading/package/). Voir la documentation de l'ensemble pour ses fonctions disponibles.
