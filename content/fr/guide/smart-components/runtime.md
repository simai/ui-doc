---
title: "Chargement et environnement d’exécution commun"
description: "Découvrez comment les composants Smart partagent les modules d’exécution, vérifient la compatibilité ABI, chargent en priorité les éléments déclarant des ports et attendent les styles avant le rendu."
---

# Chargement et environnement d’exécution commun

Cette page présente le code partagé par les composants Smart, la manière dont Loader détermine l’ordre de définition des éléments et les navigateurs pris en charge par SIMAI Framework. Pour l’affichage d’un composant avant le chargement de son code, voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/).

## Un temps d'exécution partagé par page

Une page qui contient des éléments Smart exécute **une seule copie** du code partagé. Chaque paquet compilé de composant Smart (`distr/smart/<folder>/js/<folder>.min.js`) contient son propre élément et chaque paquet de produit contient ses propres éléments. Lit, la base des éléments Smart et la couche des éléments proviennent de l’**environnement d’exécution partagé** de la page, `distr/core/js/smart-base.min.js`, aux côtés de `core.min.js`.

:::diagram {engine=mermaid title="Les paquets de composants et les paquets de produits demandent des modules à partir de la page ."}
flowchart TB
    core["core.min.js — Core et chargeur"]
    runtime["smart-base.min.js — environnement commun : Lit, base et couche des éléments"]
    button["Paquet sf-button — élément bouton"]
    tree["Paquet sf-tree — élément arborescence"]
    pro["Paquet pro de ui-pro — éléments du paquet"]
    core -->|charge| runtime
    button -->|demande des modules| runtime
    tree -->|demande des modules| runtime
    pro -->|demande des modules| runtime
:::

La page charge la couche d'élément une fois. Le regroupement séparé avec chaque composant ajouterait environ 26 KB de code minifié par paquet, plus de la moitié de la taille d'un paquet moyen.

**Modules de routine.** Chaque version liste ses modules dans `core/contracts/shared-runtime.v1.json` :

| Modules | Objet |
|:---|:---|
| `lit` et ses directives (`ref`, `keyed`, `repeat`, `unsafe-html`, et autres) | Modèles |
| `smart-base` | Mise en œuvre de base pour les éléments intelligents |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Éléments basés sur des manifestes, alias pour les noms précédents et chemins d'instance |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Port hôte, boutons `data-sf-action` et pile de calque partagée |
| `page-language`, `position`, `control-spacing` | Langue de page, positionnement et espacement des contrôles |

Un paquet demande un module de la page à travers `SF.runtimeModule(id, abi)` et attend pour elle. Core exécute certains modules lui-même, y compris des alias, des déprécations, le langage de page, la pile de couches, et le positionnement. Il fournit **s propres instances** à des paquets, donc Core et tous les éléments intelligents partagent le même état. Un test, une sonde, ou une page autonome peut également charger `smart-base.js` sans Core . Le temps d'exécution fournit ses propres copies de ces modules dans ce cas. Dans les deux cas, leur état vit sur `SF`.

**Champs du manifeste inclus dans le paquet compilé.** Un élément importe son `component.json` pour se construire. Dans le format 1.4, le manifeste contient aussi des données destinées aux outils de construction, au registre et à la documentation. Le paquet compilé conserve uniquement les clés de premier niveau lues à l’exécution : `id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words` et `css-variables`. À partir de deux niveaux d’imbrication, la construction supprime les champs descriptifs tels que `description`, `summary` et `examples`. Si le code d’exécution commence à lire une autre clé du manifeste, ajoutez-la à cette liste. Le contrôle de contrat détecte les lectures de clés non répertoriées et échoue.

## L'ABI en cours d'exécution

L'ABI d'exécution est le contrat versionné pour ses modules. Sa version actuelle est 1. Chaque paquet demande des modules utilisant l'ABI qu'il a été construit contre. Un décalage ABI enregistre une erreur de console et rejette la définition d'élément, empêchant un paquet construit pour une version différente de recevoir `undefined`.

| Changement | Impact de l'ABI |
|:---|:---|
| Ajouter un module ou une exportation | Gardez l'ABI actuel. |
| Supprimer ou renommer un module ou une exportation, ou modifier la signification d'une exportation | Incrémenter l'ABI, mettre à jour le contrat et reconstruire chaque paquet pour la nouvelle version. |

Un module d'exécution exporte uniquement `const`, `function`, et `class`. Les paquets reçoivent une copie gelée de l'espace de nom du module, donc une réaffectation ultérieure d'une liaison `export let` laisserait le paquet avec sa valeur initiale. La vérification du contrat rejette `export let`, `export var`, et `export *` dans ces modules.

Les paquets de produits utilisent la page . Voir [Les paquets utilisent le temps d'exécution partagé](/fr/guide/smart-components/packages/#les-paquets-utilisent-le-temps-d-exécution-partagé).

## Ordre de chargement

- **Fetch the runtime beginue.** Core commence à récupérer `smart-base.min.js` dès qu'il trouve un élément `sf-` non défini. Il exécute le temps d'exécution lorsque Loader fait filer le premier élément intelligent. Une page peut le récupérer plus tôt avec `<link rel="modulepreload">`. Si la page inclut directement le script d'exécution, Loader attend cette copie.
- **Donner la priorité à l’élément qui déclare un port.** Loader demande d’abord la règle de cet élément, ses parties imbriquées et leurs dépendances. La base définit ces éléments en un lot distinct, avant les autres définitions de cette trame. Core adresse la première requête au port encore plus tôt, avant l’exécution du code des composants. Voir [Port déclaré sur un élément](/fr/guide/smart-components/data/#port-déclaré-sur-un-élément).
- **Render après les styles s'appliquent.** Le composant attend sa propre feuille de style, les feuilles de style de ses dépendances, et les feuilles de style utilitaires utilisent ses modèles. Cette vérification est interne à Loader . Une feuille de style déjà liée dans `<head>` compte immédiatement. Les dépendances lazy ne retardent pas le rendu. Jusqu'à ce que la vue initiale reste à l'écran, évitant un flash de texte non styled. Le travail post-render est exécuté une fois les styles en place (`data-sf-style-ready`).
- **Évitez les tâches longues après la charge de page.** Loader maintient ses tâches de filetage principal dans 50 ms. Il recherche les règles d'utilité par classe, traverse le balisage nouvellement ajouté en tranches de 16 ms au plus avec `scheduler.yield`, et définit les composants prêts dans un lot par cadre, insérant leurs feuilles de style ensemble.

## Navigateurs

SIMAI Framework cible ** navigateurs modernes**. Il ne précise pas les versions minimales du navigateur.

- Les composants se fondent sur les fonctionnalités de plateforme Web disponibles dans Chromium, Gecko et WebKit.
- Une fonction disponible dans un seul moteur peut fournir une amélioration tandis que les composants continuent à fonctionner sans elle. Les registres d'éléments personnalisés à portée pour deux versions principales d'un paquet sont un exemple.

## Voir aussi

- [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/) couvre la réserve d'espace avant les charges de code, les instantanés et les squelettes.
- [Données du serveur](/fr/guide/smart-components/data/) décrit les ports déclarés par des éléments et la revalidation de fond.
- [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/) explique comment les paquets utilisent le temps d'exécution partagé.
- [Vérifications](/fr/guide/smart-components/quality/) décrit la vérification 38 dans l'environnement de test d'administrateur.
