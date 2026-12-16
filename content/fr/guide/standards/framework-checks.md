---
title: "Comment le framework vérifie sa conformité"
description: "Découvrez les vérifications exigées avant une publication du framework et les garanties apportées aux projets qui utilisent cette version."
---

# Comment le framework vérifie sa conformité

Avant la publication d’une version, le framework passe plusieurs séries de vérifications. Chacune permet de repérer des défauts que les autres peuvent laisser passer.

| Calque | Ce qu'il vérifie | Comment ça marche |
|:---|:---|:---|
| Essais contractuels | Schémas, règles CSS, manifestes, normes et le journal des changements | `npm run test:unit` (inclus dans `npm test`) |
| Vérification intelligente des contrats | Les manifestes et le registre | `npm run contract:verify` |
| Sondes de navigation | Géométrie, focalisation, événements et comportement du cycle de vie dans la sortie construite | `node scripts/run-browser-probes.mjs <build-output>` |
| Reproductibilité de construction | Deux constructions de la même version produisent des octets identiques | Vérification de la reproductibilité par l’outil de construction du framework |
| Porte de documentation | La documentation correspond au contrat public | `npm run test:public-docs` (inclus dans `npm test`) et le site de documentation des vérifications propres |
| Vérification du site publié | Le navigateur reçoit la version attendue du site | [Contrôles de projets](/fr/guide/standards/project-checks/) |

## Porte du propriétaire

La porte **proprietaire** couvre toutes les couches de la table qu'une modification de cadre doit passer. Plusieurs commandes sont nécessaires pour exécuter la porte complète.

Exécutez `npm test` dans les sources de framework pour les contrôles de base :

- Tous les tests de contrat (`npm run test:unit`, les fichiers correspondant à `tests/*.test.mjs`).
- La vérification de la documentation publique (`npm run test:public-docs`) contre une révision exacte épinglée des sources de documentation. Un répertoire de travail ou branche voisin ne permet pas d'identifier cette révision.

GitHub Actions exécute ces vérifications pour chaque changement. La vérification manifeste (`npm run contract:verify`), les sondes de navigateur et la vérification de reproductibilité exécutent séparément.

Un **test de contrat** lit le code source ou le contrat pour vérifier une règle : schéma de manifeste, héritage de normes, entrées du journal des modifications, tokens déclarés, contraste calculé à partir des primitives ou clés de port. Ces tests sont rapides et déterministes. Les contrôles dans le navigateur vérifient le résultat à l’écran.

## Sondes de navigation

Une sonde **browser** ouvre une page réelle et mesure le rendu et le comportement : espacement, hauteurs, axes d'alignement, contraste, focus, nombre d'événements par action et ce qui se passe lorsqu'un élément est ajouté, enlevé et ajouté à nouveau.

Lors de la mise en marche des sondes:

- Cibler le candidat ** construit**. Tester la source ou la version publiée précédemment laisse le candidat non testé.
- Vérifie la distribution par défaut de la version publiée. Avant de publier, passez explicitement les répertoires racine candidats.
- Utiliser le coureur partagé, `scripts/run-browser-probes.mjs`. Il détermine les arguments pour chaque sonde. Les arguments non reconnus échouent la course comme une sonde échouée. Le coureur liste les sondes nécessitant un environnement de test séparé par nom et donne la raison de chacun.

Des sondes supplémentaires sont utilisées sur des pages d'exemple dédiées. Elles montrent toutes les variantes, tailles et apparences d'un composant à côté de ses voisins, comme un champ à côté d'une liste, des boutons à côté d'un champ ou une case à cocher à côté d'un champ.

## Reproductibilité des versions publiées

Le constructeur de framework génère la distribution `ui` à partir de la source. Tous les changements appartiennent aux sources.

- Avant la publication, construire la version **deux fois** à partir de checkouts de source propre.
- Les deux constructions doivent produire des octets identiques pour chaque partie de la distribution : Core , composants, utilitaires et composants Smart.
- Construisez un paquet de produits deux fois aussi bien, en utilisant la révision de la source de framework qui a produit la version nommée dans le reçu du paquet.

N'importe qui peut répéter la construction à partir des mêmes sources et obtenir les mêmes octets.

Une version reçoit une ID du formulaire `ui-<revision>`. Un paquet produit est construit reçoit un reçu. Un projet épingle la version complète du cadre et épingle le paquet par son reçu. Voir [Version publiée et fiche de publication](/fr/guide/connection/delivery/#version-et-fiche-de-version) et [Fixer une version](/fr/guide/connection/versions/).

## Porte de documentation

Le **documentation gate** nécessite une mise à jour de documentation **dans la même distribution** pour tout changement à un jeton public, comportement des composants, contrat, nom précédent, ou état supporté.

1. Mettre à jour le contrat lisible par machine dans les sources de cadre.
2. Générer sa représentation documentaire avec un hachage de contenu.
3. Copier la représentation générée inchangée dans les sources de documentation. Mettez à jour l'explication, les exemples et les notes de compatibilité à côté.
4. Effectuez la vérification de fraîcheur dans les sources de framework en fonction de la révision exacte du site de documentation.
5. Exécutez les propres vérifications du site de documentation.

Les règles suivantes s'appliquent:

- Utiliser la représentation générée comme source de valeurs. Une deuxième table, manuellement entretenue peut diverger.
- Une valeur doit apparaître dans la ligne de tableau correcte. Une correspondance ailleurs dans la table ou en prose ne compte pas.
- ** Mise à jour de la documentation manquante en bloc de publication**

Le site de documentation vérifie également l'existence de chaque classe d'utilité référencée, attribut de composant Smart, exemple, et jeton, ainsi que les liens de page et la cohérence de son [sortie lisible par machine](/fr/guide/standards/ai/#sources-lisibles-par-machine).

## Garanties d’une version publiée

Une version publiée a passé tous les calques de contrôle et a un ID de version et un enregistrement. Passant seuls les tests ne publie pas de version.

Une version publiée apporte les garanties suivantes :

- La porte du propriétaire a été franchie, y compris la vérification des manifestes contre le registre.
- Les sondes de navigation ont été dirigées contre les octets exacts de la version publiée.
- Deux builds produites par octet-for-byte sortie identique.
- La même distribution comprend la documentation mise à jour.

Pour évaluer la version :

- Utilisez les résultats réels de vérification comme preuve.
- Un test de réussite dans un projet ne peut établir la compatibilité entre les projets.
- Préciser la disponibilité à la production seulement après l'acceptation conjointe de la version par tous les consommateurs requis.
- Identifier la version publiée par son ID. Ni `main` ni `latest` n'identifie une version.

## Voir aussi

- [Principes de qualité](/fr/guide/standards/quality-principles/) explique ce que ces contrôles font appliquer.
- [Vérifier l’utilisation du framework dans un projet](/fr/guide/standards/project-checks/) couvre les vérifications spécifiques au projet.
- [Distributions et versions](/fr/guide/connection/delivery/) et [Fixer une version](/fr/guide/connection/versions/) expliquent comment un projet sélectionne une version.
- [Contrôles intelligents des composants](/fr/guide/smart-components/quality/) couvre les contrôles spécifiques aux composants Smart.
