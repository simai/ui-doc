---
title: "Vérifier l’utilisation du framework dans un projet"
description: "Vérifiez la version du framework fixée par le projet, contrôlez son utilisation et confirmez les fichiers effectivement servis par le site publié."
---

# Vérifier l’utilisation du framework dans un projet

Un projet qui utilise SIMAI Framework peut s’appuyer sur les [contrôles de publication du framework](/fr/guide/standards/framework-checks/). Ses propres contrôles doivent confirmer trois points : le projet fixe une version précise, ses pages l’utilisent correctement et le site publié sert la même version.

Mettre en œuvre le pin et les contrôles du site publié dans le dépôt de projet en utilisant les règles ci-dessous. Le framework ne expédie pas un coureur universel pour eux. Exécutez l'outil de framework`sf-upgrade` depuis une commande source lors de la révision de la version que vous mettez à niveau. Voir [L'outil sf-upgrade](/fr/guide/connection/updating/#l-outil-sf-upgrade).

## Fixer la version

Enregistrez les révisions exactes et les hachés de fichier pour la version de framework dans le fichier de verrouillage du projet. Si le projet utilise un paquet de produit, épinglez également son reçu. La vérification du projet rejette :

- Une broche qui est tombée derrière le contenu de la distribution.
- Un reçu de colis de produit qui nomme une version différente de celle qui est épinglée à côté.

## Vérifier ce que le navigateur reçoit

Les fichiers de dépôt et les tests de passage ne peuvent prouver qu'un navigateur exécute la même version. Vérifiez directement le site publié.

- Insérez l’identifiant de version dans le chemin des fichiers de la distribution ou dans les marqueurs de cache `cacheVersion` et `pluginListVersion`. La publication d’une nouvelle version change alors les URL et empêche le navigateur de réutiliser l’ancienne copie. Voir [Configuration du projet](/fr/guide/connection/project-setup/).
- La vérification du site publié demande chaque page sur HTTP, lit l'URL de distribution qu'il renvoie, et hache les fichiers effectivement servis.
- Lancez la vérification contre le site lui-même. Les fichiers de dépôt seuls ne peuvent pas confirmer ce que le navigateur reçoit.

## Vérifier l'utilisation sur chaque page

Pour chaque page modifiée, vérifiez que :

- `SF.deprecations.list()` est vide. Aucun composant ne lit un nom précédent par l'intermédiaire d'un alias. Pour les limites de cette vérification, voir [Vérifiez une page en cours pour les noms dépréciés](/fr/guide/connection/change-lifecycle/#repérer-les-anciens-noms-sur-une-page).
- `node scripts/sf-upgrade.mjs <project>`, exécuté à partir des sources de framework, ne trouve rien à mettre à jour.
- La console ne montre aucune erreur de chargement et tous les composants sont définis.
- Interaction et mise au point des claviers dans les deux thèmes, dans les largeurs de bureau et mobiles, et dans les deux directions d'écriture si le projet les supporte.
- Pour chaque port hôte, le projet a réussi la trousse de conformité pour la version qu'il prétend soutenir et enregistré la version de la trousse, la révision du projet et le résultat.

## Insuffisance des preuves

- Un exemple de Playground fonctionnel ne permet pas d'établir la compatibilité avec la version du projet.
- Les tests de projet passés contre une autre version ne couvrent pas celui-ci.
- Une console propre ne peut pas confirmer l'apparence de la page. Si un gabarit externe manque, le composant rend silencieusement son gabarit intégré.

## Défauts du framework détectés dans un projet

- Signaler un défaut du framework dans le [suivi des tickets de simai/ui-source](https://github.com/simai/ui-source/issues) avec la version concernée et une mesure. Réparer le défaut en amont évite de maintenir un contournement permanent dans le projet.
- Pour un projet de solution temporaire, consignez la version à laquelle il peut être retiré.

## Voir aussi

- [Version publiée et fiche de publication](/fr/guide/connection/delivery/#version-et-fiche-de-version) et [Fixer une version](/fr/guide/connection/versions/) présentent les identifiants de version et la manière de fixer une version.
- [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/) par [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet) couvre les anciens noms, `SF.deprecations` et `sf-upgrade`.
- [Ports et suites de tests](/fr/guide/standards/ports/) couvre les ports hôtes et les kits de conformité.
- [Comment le framework vérifie sa conformité](/fr/guide/standards/framework-checks/) décrit les vérifications déjà effectuées sur le framework.
