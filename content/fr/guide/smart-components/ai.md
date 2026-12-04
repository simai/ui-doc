---
title: "Outils d’IA"
description: "Utilisez la synthèse lisible par machine, les règles, les exemples de manifestes et le catalogue des parties pour créer des assemblages et modifier les manifestes avec JSON Patch."
---

# Outils d’IA

Les outils d’IA peuvent utiliser `simai.smart-component.ai.json` (schéma `simai.smart-component.ai.v2`) pour placer des composants Smart dans une page, créer des assemblages et écrire des règles. Cette synthèse doit rester conforme à la norme complète, qui fait autorité.

## Comment le résumé est construit

Chaque version exécute `build-ai-summary.mjs` pour générer le résumé à partir de quatre sources:

- La norme versionnée et son modèle de règle.
- Le vocabulaire des verbes, mutations et événements de flux.
- Les exemples valides sont des manifestes pour une partie, une vue d'enregistrement, une suppression avec confirmation, des sections paresseuses, un ensemble niché, un formulaire dépendant et une liste dont la branche de repli lit le résultat. Les échantillons comprennent une mise en page avec des onglets au-dessus de `<x-role>` et deux fichiers linguistiques couvrant des étiquettes de rôle, des messages par code avec des formulaires pluriels et des étiquettes pour des options et des colonnes fixes.
- Le catalogue de pièces, `parts-catalogue.json`, généré par `build-parts-catalogue.mjs`. C'est la seule source pour les interfaces de pièces dans le résumé.

Le **catalogue des parties** répertorie sous leurs noms normalisés les interfaces des composants livrés dans SIMAI Framework et ses ensembles. Chaque partie livrée indique `real: true` et une référence à sa source. Lorsqu’aucun composant livré ne répond à un besoin donné, un jeu d’essai portant `real: false` complète le catalogue. Les réglages textuels visibles sont répertoriés sous `words`, séparément de l’interface : `label`, `text`, `title`, `placeholder`, `hint` et les noms se terminant par ces termes. Leurs textes fixes vont dans un fichier de langue. Le validateur résout les parties à partir de ce même catalogue.

Vérifiez 37 que chaque échantillon intégré, avec son format et son fichier de langue, passe manifeste, montage et vérifications de langue. Il vérifie également que le catalogue intégré correspond à `parts-catalogue.json`.

## Résumé

| Chapitre | Sommaire |
|:---|:---|
| `model` | Quatre groupes de membres d'interface, les types, types et listes de champs autorisés de haut niveau `leaf` et `assembly` |
| `assembly` | Les clés et leurs propriétaires, les clés dérivées, la structure des rôles, les déclencheurs de règles, les étapes, les lectures, les conditions, la concurrence, l'ordre d'exécution, le framework d'assemblage, les ID d'instance et la portée |
| `host_answers`, `data_states` | Réponses de l'hôte, y compris le résultat `cancelled`, et les sept états de données |
| `events`, `verbs` | Verbes d'événements, patrons de nommage DOM, événements de flux, formes interdites, et chaque verbe de vocabulaire avec sa charge utile et label russe |
| `page` | Le bouton `data-sf-action` et trois types de emplacement |
| `look`, `language`, `naming` | Apparence, préséance linguistique, règles de nom, préfixes de paquets et noms réservés |
| `first_paint`, `saving` | Squelettes et un premier cadre d'assemblage, le format de manifeste enregistré, le patching et la version |
| `quality_profile` | Limites pour le fentrage (300 enregistrements), les nœuds DOM par enregistrement (30), le temps de rendu et la profondeur de la chaîne (32) |
| `recipes` | Les modèles des tâches communes |
| `do_not` | Pratiques interdites |
| `manifest_examples` | Complétez les manifestes valides avec une mise en page et des fichiers linguistiques. Réutilisez leur structure et fournissez des noms pour votre montage. |
| `parts_catalogue` | Pièces disponibles, leurs interfaces, le drapeau `real` et les paramètres de chaîne listés sous `words` |
| `source_files` | Emplacements du script standard, du vocabulaire, des exemples, du registre et de la compilation |

## Extrait

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "the verb (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "role names in DOM event names", "sf- in a manifest event name"]
  },
  "recipes": [
    {"task": "open a modal from a page button",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## Utilisation du résumé

1. **Lisez le modèle.** L'interface publique se compose de quatre listes : paramètres, valeurs, événements et actions. Utilisez ces listes pour déterminer ce que le composant expose.
2. **Choisissez des parties du catalogue.** Liaison a déclaré les paramètres et les valeurs, écoutez les événements déclarés par verbe et invoquez les actions déclarées. Une partie partenaire entre dans un assemblage par une interface `accepts`.
3. **Démarrer avec un échantillon.** Choisissez l'assemblage le plus proche de `manifest_examples`, conservez sa structure et adaptez ses noms.
4. **Suivez les recettes.** La section `recipes` couvre l'affichage des enregistrements du serveur, la présentation ou la cache d'une partie, la récupération d'un total à partir de clés, l'ajout ou la suppression de lignes, l'empêchement des soumissions en double, l'affichage et l'arrêt d'une réponse en flux, l'ajout d'un composant partenaire, la recherche d'enregistrements, l'étiquetage des colonnes de table, l'affichage d'un message d'erreur de l'hôte et le passage d'un port à une partie à l'intérieur d'un assemblage.
5. **Vérifier le résultat contre `do_not`.** Garder les expressions, boucles et concatenation de chaînes hors des manifestes. Évitez `latest` pour les mutations. Déclarez les événements par verbe. Mettre le texte orienté vers l'utilisateur pour les paramètres, les options fixes et les étiquettes de colonne dans les fichiers de langue. Connectez les pièces par des données et des règles d'assemblage. Développez des composants partagés dans leur propre Framework ou dépôt de configuration.
6. **Vérifier le vocabulaire.** Choisissez un verbe événement dans `verbs`. Introduisez un verbe spécifique à un composant seulement lorsque le vocabulaire n'a pas de correspondance appropriée.

## Partagez un manifeste

Mettre à jour un manifeste avec JSON Patch (RFC 6902). L'outil conserve les octets du contenu intact, donc la diff résultante montre juste les modifications. Avant de modifier une règle, tester l'ID de règle au chemin cible :

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

Si une règle différente occupe cette position, le patch échoue. Effectuez les contrôles de manifeste habituels après avoir appliqué un patch.

## Situation sommaire

Le résumé, le standard complet, le vocabulaire et l'édition abrégée russe sont en train de passer à `src/core/contracts/standards/simai.smart-component/<version>/` dans `simai/ui-source`.

## Règles de travail

[Travailler avec l'IA](/fr/guide/standards/ai/) couvre la priorité de la source, les pratiques interdites, et les rapports pour SIMAI Framework . Le [carte des normes](/fr/guide/standards/map/) décrit les exigences de `simai.ai-development`. Pour les composants Smart, aussi suivre ces règles :

- **Commencez par le contrat.** Lisez `component.json` et le résumé lisible par machine avant de tirer des conclusions du code d'implémentation ou d'une capture d'écran.
- **Utilisez l'interface déclarée.** Le code de page et de projet peut utiliser les paramètres manifestes, les valeurs, les événements et les actions, les variables CSS publiques et les noms `window.SF` publics du [API JavaScript](/fr/guide/connection/js-api/). Utilisez les attributs documentés et les noms actuels dans le nouveau balisage.
- **Éditer les fichiers source.** Changer les cinq fichiers écrits par l'auteur dans le répertoire des composants et régénérer les autres. Voir [Règles de création](/fr/guide/smart-components/authors/).
- **Déclarer les clés de port que le composant lit.** Inclure toutes les clés utilisées et laisser dehors les clés spéculatives.
- ** Préserver les types de charge utile d'un événement.** Évitez de copier `detail` par JSON lorsque la charge utile peut contenir des fichiers ou des dates.
- ** Vérifier dans le navigateur.** Tester le résultat avec la version Framework épinglée par le projet. Rapporter ce que vous avez testé et ce qui reste non vérifié.

## Voir aussi

- [Noms et vocabulaire commun](/fr/guide/smart-components/names/) explique les verbes et les termes des données.
- [Règles](/fr/guide/smart-components/rules/) explique la structure des règles décrite dans `assembly`.
- [Studio](/fr/guide/smart-components/studio/) décrit comment les manifestes sont enregistrés et comment les renoms se propagent.
- [Travailler avec l'IA](/fr/guide/standards/ai/) couvre les règles générales de développement de l'IA pour SIMAI Framework .
