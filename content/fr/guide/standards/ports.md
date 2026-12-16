---
title: "Ports et suites de tests"
description: "Découvrez comment déclarer et tester les ports de l’hôte, ce que vérifie l’hôte de référence et quels ports sont fournis avec SIMAI Framework."
---

# Ports et suites de tests

Un **port de l’hôte** déclare l’interface entre un composant composite dynamique et une application. Quel que soit son langage, l’application peut consulter les données acceptées et les opérations demandées par le composant, puis vérifier leur prise en charge avec le kit de conformité du port.

## Déclaration de port

Chaque port a un fichier `port.json` dans les contrats Core. Chaque version a son propre répertoire contenant la déclaration et le kit de conformité: `src/core/contracts/ports/<port>/<version>/` dans les sources de framework et `distr/core/contracts/ports/<port>/<version>/` dans la distribution `ui`. Le framework expédie des ports et des kits même lorsque les composants de produits sont leurs consommateurs. Une déclaration décrit:

- **Capacités** qu'un hôte peut fournir à une instance individuelle.
- **Données* acceptées par le composant, définies par des schémas fermés.
- **Intentions** le composant peut demander, avec des réponses hôtes possibles : appliquées, en conflit avec la révision actuelle, refusées avec une raison, ou non disponibles.
- **Paramètres** indiquant les couches qui persistent.
- **Kit de conformité** (`conformance`), y compris son référence, son hachage et son nombre de cas.
- **Compatibilité** avec d'autres versions de port.

Un schéma de port séparé définit le format de déclaration, `simai.composite.host-port`. Le kit est situé à côté de `port.json`, avec son manifeste à `kit/manifest.json` et ses cas de test sous `kit/cases/`. Par exemple, la déclaration de port de vue des données et le kit pour la version 1.12.0 sont à `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` et `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Trousse de conformité

Une trousse de **conformité** contient des échantillons de données, des intentions soulevées par le composant et des réponses attendues de l'hôte, y compris les conflits, les refus et les refus de permission.

Le kit est **indépendant du transport**. Il spécifie les données et les réponses sans prescrire les endpoints ou les formats de fil. Une application PHP, un serveur Node ou un stub de test peuvent exécuter le même kit.

Exigences relatives à la demande:

- Demander le soutien d'une version de port seulement après avoir passé le kit pour cette version.
- Enregistrez la version du kit, la révision de l'application et le résultat du test.

## Hôte de référence

Un host ** de référence** est une petite implémentation de l'hôte dans les tests de composants. Le propriétaire du composant, que ce soit le framework ou une équipe de produit, exécute le kit contre lui. Ceci capture les défaillances de l'interface à la source. Les produits ne doivent pas passer un cas où l'hôte de référence lui-même échoue.

Le propriétaire du composant vérifie également :

- La conformité de la déclaration du port à son schéma.
- La correspondance entre les octets du port et l’empreinte fixée dans le manifeste.
- Chaque intention contre un événement déclaré par le composant.
- Le kit a le hachage contre le kit lui-même.

## Ports publiés

Les ports publiés couvrent les vues des données (`simai.dataview-port`), les vues des propriétés (`simai.property-view-port`), la navigation des administrateurs (`simai.admin-navigation-port`), le chat (`simai.chat-port`), et la recherche (`simai.search-port`). Les quatre premiers servent des composants Smart composites dans [paquets de composants du produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits). Le port de recherche sert [`sf-search`](/fr/smart/composite/search/#source-de-résultats-personnalisée) dans la version de cadre. Le framework expédie les ports et les kits de manière à pouvoir implémenter et tester un hôte par rapport au contrat public. Chaque version de port a son propre kit. Voir le [carte des normes](/fr/guide/standards/map/#niveaux-des-normes) pour les versions actuelles. Toutes les versions publiées sont disponibles dans la distribution `ui` sous `distr/core/contracts/ports/<port>/<version>/`.

Un port hôte adapte les données pour le composant. Les ports de routage de composition ont un but différent : ils portent des valeurs typées entre les composants. Voir [Rôles et liens](/fr/guide/smart-components/assemblies/#rôles-et-liens) et [Composant composite dans une mise en page](/fr/guide/layouts/building/composite-smart-component/).

## Voir aussi

- [Norme du port hôte](/fr/guide/standards/map/#port-hôte-simai-composite-host-port) décrit les exigences de `simai.composite-host-port`.
- [Données du serveur](/fr/guide/smart-components/data/) couvre les ports hôtes dans des composants Smart.
- [Vérifier l’utilisation du framework dans un projet](/fr/guide/standards/project-checks/) explique comment confirmer le support du port.
