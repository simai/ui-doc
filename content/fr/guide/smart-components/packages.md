---
title: "Paquets partenaires et paquets de projet"
description: "Distribuez les composants Smart sous le préfixe du paquet, déclarez celui-ci dans chaque manifeste et reliez les composants aux assemblages SIMAI par une interface versionnée."
---

# Paquets partenaires et paquets de projet

SIMAI développe ses composants dans SIMAI Framework et ses [ensembles de composants](/fr/sets/). Les partenaires et les projets clients peuvent distribuer leurs propres paquets. Cette page présente la responsabilité de chaque paquet, les règles de nommage, l’intégration aux assemblages SIMAI et les vérifications à effectuer.

## Qui peut libérer un paquet ?

| Propriétaire | Politique de diffusion des éléments |
|:---|:---|
| SIMAI Framework | Publie les composants partagés sous le préfixe `sf-`. |
| Ensemble de composants SIMAI (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | Publie les composants des familles dont il est responsable avec `sf-`. |
| Produit SIMAI, tel que Larena ou une solution de Bitrix | Les composants nécessaires au produit sont développés dans un ensemble de composants ou dans SIMAI Framework . |
| Projet partenaire ou client | Publie un paquet sous son propre préfixe. |

Un paquet regroupe des composants qui partagent un préfixe et sont versionnés et libérés ensemble. Il dépend de SIMAI Framework et de ses ensembles. Les composants SIMAI n'ont pas de dépendances sur les paquets partenaires.

## Préfixes des paquets

- Utilisez le préfixe du paquet sur chaque tag qu'il définit, comme dans `acme-map` et `acme-route-list`.
- Choisissez un préfixe autre que `sf-`, `simai-`, ou tout mot listé dans `naming-words.json`.
- Suivez les règles de nommage habituelles. Mettez la famille en premier et la variante après elle, utilisez au plus trois mots après le préfixe, et déclarez la famille dans `family`. Voir [Noms et vocabulaire commun](/fr/guide/smart-components/names/).
- Utilisez la balise de composant pour nommer les événements du paquet, comme dans `acme-map-pick`.

## Le champ de manifeste `package`

Chaque manifeste de composants identifie le paquet auquel il appartient:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

Un composant SIMAI peut omettre `package`.

## Intégration par une interface

Un assemblage SIMAI accepte un composant de paquets par une interface versionnée, `<name>@<major version>`. Il y a deux façons de fournir le composant :

- Avec un **slot qui déclare `accepts` **, la page le fournit.
- Avec un **role qui déclare `accepts` **, l'assemblage le fournit. Le rôle peut aussi nommer une partie spécifique et une version majeure, par exemple `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

Une interface définie par un paquet comprend son préfixe, comme dans `acme-map-view@1`. Une interface publiée par SIMAI omet le préfixe, comme dans `record-view@1`. Une partie qui manque de l'interface requise ou implémente une version importante différente est refusée. Les raisons viennent de la même liste utilisée pour les emplacements, y compris `no-interface`, `other-interface`, et `major-mismatch`.

:::diagram {engine=mermaid title="Un assemblage SIMAI accepte le composant partenaire via l'interface acme-map-view@1"}
flowchart LR
    subgraph pkg["Paquet acme-widgets, préfixe acme"]
        map["acme-map implémente acme-map-view@1"]
    end
    subgraph asm["Assemblage SIMAI"]
        role["Le rôle map accepte acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "vérifier implements" --> role
    points -- "settings.points" --> role
    role -- "événement map.pick" --> chosen
:::

## Un registre à portée de portée pour chaque version de paquets majeurs

- Le runtime définit les balises de paquets dans un registre d'éléments personnalisé ** scoped** pour chaque version majeure. Ceci permet deux versions majeures d'un paquet se déroulent sur la même page.
- Le navigateur analyse le balisage statique en utilisant le registre global, donc chaque balise a une version majeure dans le premier cadre de la page.
- Dans les navigateurs sans registres couverts, la page utilise une version majeure de chaque tag. Les registres couverts sont une amélioration progressive, suivant la politique de Framework pour les fonctionnalités avec support limité du navigateur. Voir [Navigateurs](/fr/guide/smart-components/runtime/#navigateurs).

Dans l'environnement de test, `acme-widgets` 1.2.0 et 2.0.0 ont été exécutés sur la même page dans des registres séparés dans Chromium 149. Sur une page qui ne fournissait que `@2`, un assemblage construit pour `@1` a été rejeté avec `major-mismatch` et les deux numéros de version.

## Les paquets utilisent le temps d'exécution partagé

Construisez un paquet produit, comme `pro` à partir de ui-pro ou d'un projet de composants propres, contre ui-source de sa version SIMAI Framework épinglée. Le paquet fonctionne sur cette version de runtime. Ses builds demande Lit, la base d'éléments intelligents, et le calque d'éléments de la page à `SF.runtimeModule(id, abi)`.

- ui-builder maintient les modules d'exécution partagés hors du paquetage.
- Le reçu du colis enregistre l'ABI, les modules et les noms requis dans `framework.runtime`. Un reçu ne peut être émis que si la version cible a l'ABI correspondant et tous les modules et noms requis.
- Quand un élément intelligent a besoin d'un autre, demandez-le par tag afin que Loader peut le définir à partir de sa propre compilation. Importation de l'autre élément `index.js` bundlerait une seconde copie.

Voir [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/) pour la structure de l'exécution et ABI.

## Contrôles du paquet

Les paquets passent les mêmes contrôles que les composants SIMAI, avec une différence dans la validation du nom. La vérification lit le préfixe du paquet et sa propre liste de noms à la place du registre `sf-`, et le manifeste doit déclarer `package`. Voir [Vérifications](/fr/guide/smart-components/quality/).

## Voir aussi

- [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) explique où les composants SIMAI sont développés et comment le manifeste est structuré.
- [Emplacements](/fr/guide/smart-components/slots/) décrit `accepts` et les raisons de refus.
- [Assemblages](/fr/guide/smart-components/assemblies/) couvre les champs de rôles, y compris `accepts` et une version majeure sur `part`.
- [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/) décrit l'instance partagée de code d'élément intelligent sur une page et son ABI.
