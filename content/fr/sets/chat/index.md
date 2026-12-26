---
title: "Chat"
description: "Fenêtre de chat, messages, zone de saisie, choix de l’interlocuteur et liste des conversations avec SIMAI Framework et le kit view."
---

# Chat

Le kit `chat` intègre les conversations à une page. La fenêtre `<sf-chat-window>` réunit la liste des conversations, la conversation ouverte, la zone de saisie, le sélecteur d’interlocuteur et la rubrique « Mes fichiers ». Vous pouvez aussi intégrer ces composants séparément. Les messages s’affichent dans le [fil de SIMAI Framework](/fr/smart/content/list-feed/).

## Charger le kit

Le kit de chat dépend du kit `view`. Déclarez les deux sur la page.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Pages du kit

- [Fenêtre de chat](/fr/sets/chat/chat-window/). Relier la fenêtre complète au port de l’application pour afficher conversations, zone de saisie, interlocuteurs et fichiers.
- [Liste des conversations](/fr/sets/chat/chat-threads/). Afficher les conversations par jour, les plus récentes en premier. Ouvrir, renommer, archiver ou charger la suite.
- [Zone de saisie](/fr/sets/chat/chat-composer/). Envoyer avec Entrée, compter les caractères et suivre la progression ou l’échec de chaque pièce jointe.
- [Message de chat](/fr/sets/chat/chat-message/). Afficher une réponse de l’assistant avec mise en forme, sources et évaluation, une question avec des fichiers ou un message entre personnes.
- [Choix de l’interlocuteur](/fr/sets/chat/chat-interlocutor/). Afficher le nom de l’interlocuteur actuel et en sélectionner un autre dans le menu.

## Version du kit

Ces informations proviennent du catalogue des versions `@simai-studio/sets` et du manifeste du kit.

- Version : **1.2.0**, version `chat-1b76c55e12c8` du 1er décembre 2026, compilée avec SIMAI Framework `ui-4f5678e8c0ed` (noyau `>=1.58.0`).
- Composants : `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Paquet npm : `@simai-studio/chat`, déclaration sur la page : `data-sf-sets="chat"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- Dépendance : `view` `>=1.3.0 <2.0.0`
