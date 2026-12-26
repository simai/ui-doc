---
title: "Recette, document et HTML"
description: "Une page possède trois représentations : ses instructions de construction, son arbre résolu et le balisage produit par le rendu."
---

# Recette, document et HTML

Une page comporte trois représentations : ses instructions de construction, l'arbre résolu et le balisage rendu. Ce que vous devez stocker dépend de la façon dont la page est rédigée.

## Pourquoi trois représentations ?

Chaque représentation a un but différent.

| Représentation | Sommaire | Utilisé par |
|:---|:---|:---|
| **Conteneur** | Construire des instructions, y compris des modèles, des points d'insertion, des variantes et des références aux paramètres et au contenu | Auteur, éditeur, produit |
| **Document** | Arborescence validée avec variantes résolues, données de peuplement et ID de noeud stable | Cadre, cache, système de publication |
| **HTML** | Marquage rendu | Navigateur |

Le **Recipe spécifie comment construire la page, le Document contient le résultat, et HTML l'affiche**.

Choisissez la représentation de la source selon les besoins de la page :

- Utilisez une recette lorsque la page a des variantes.
- Si la page n'a pas de variantes, vous pouvez stocker un document directement.
- Conservez HTML comme sortie. Il ne peut servir comme description source.

Un produit peut générer une recette à partir de ses propres fichiers. Par exemple, un générateur de site statique peut stocker Markdown et les paramètres, puis les transformer en une recette pendant la construction. Les auteurs éditent les fichiers source. Chaque compilation régénère le Document et HTML sans créer de copies supplémentaires à maintenir à la main.

## Exemple : un article avec deux en-têtes

L'article Recette utilise un modèle partagé, sélectionne un en-tête à partir d'un paramètre et insère le corps de l'article. Le paramètre `headerMode` accepte `compact` ou `expanded`. Les deux variantes tirent le même texte de corps à partir d'une seule source.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

Le document résolu contient l'en-tête sélectionné et le texte de l'article. Avec `expanded`, la page contient une section avec l'en-tête élargi et une ligne supplémentaire d'explication, suivie du paragraphe du corps commun. Avec `compact`, la ligne explicative est absente. Le document contient le résultat du choix. Les deux variantes se transforment en articles ordinaires dans le navigateur.

Changez le paramètre d'en-tête dans l'exemple en direct, puis ouvrez le document résolu ou le HTML rendu pour comparer les trois représentations avec les mêmes données.

:::internal_preview {size="tall" title="Paramètre de l'en-tête de l'article"}
[Ouvrez l'exemple en direct](/fr/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.fr.js" lang="javascript" title="index.js"}
:::

Le [jeu d’essai JSON](/fr/demos/guide/composition-recipe/header-switch.json) inclut la recette complète, les sources, les deux ensembles de paramètres et les documents attendus. Un outil de développeur ou d'IA peut reproduire la compilation et comparer la sortie. Le projet fournit des données et des références sources. Le framework construit l'arbre et rend HTML.

## Le document de présentation

Un document utilise le format `simai.composition.document`. Chaque arbre a la même structure extérieure :

| Zone | Signification |
|:---|:---|
| `schema` | Nom du format, `simai.composition.document`, comme dans l'exemple ci-dessous. La version va dans `schema_version`. Un nom de format versionné est également accepté. Voir [Noms et versions](/fr/guide/standards/map/#noms-et-versions). |
| `schema_version` | Version format, `1` |
| `id` | Identificateur du document |
| `profile` | `ui-layout` pour une interface ou `structured-content` pour un contenu structuré autonome |
| `locale` | Langue facultative pour les documents |
| `root` | Le nœud racine unique |
| `extensions` | Extensions optionnelles entre noms |

Chaque noeud a les champs `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings`, et `extensions`. La validation rejette les champs inconnus.

- `type` identifie un [type de noeud](/fr/guide/layouts/introduction/levels/#type-de-noeud) enregistré.
- `data` détient du contenu, comme le texte en titre.
- `props` contient des paramètres structurels, tels que le nombre de colonnes.
- `slots` fournit des emplacements nommés pour les nœuds enfants. Voir [Emplacements et ordre des éléments](/fr/guide/layouts/building/slots/).
- `presentation` sélectionne parmi les options `view`, `preset`, et `modifiers` autorisées.
- `bindings` relie un champ à une source de données externe. Voir [Lien avec la source](/fr/guide/layouts/content-and-data/data-sources/#lien-avec-la-source).

L'exemple suivant décrit une page d'information minimale :

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "À propos"}]}}
      ]}}
    ]}
  }
}
```

Chaque `id` dans un document doit être unique. Un document peut contenir jusqu'à 1 MiB de texte UTF-8, 32 niveaux de nidification, 2 000 nœuds et 500 enfants par fente. Vérifiez ces champs et limites lors de la construction d'un générateur, de l'entreposage d'une mise en page, ou diagnostiquer une erreur de niveau supérieur.

L'inspecteur de la mise en page comprend cette page d'information minimale :

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.fr.json" lang="json" title="Page d'information minimale"}
:::

**Extensions.** Une clé d'extension a la forme `namespace:name`. Un processeur conserve une extension optionnelle inconnue sans l'exécuter. Si une extension a `required: true` et le processeur n'a pas déclaré support pour elle, le traitement s'arrête.

Le montage catalogue combine le texte structuré avec un lien, une liaison externe des données, une présentation de section et une extension entre noms dans un seul document. La documentation vérifie son octet copie pour octet contre le montage de framework à `tests/fixtures/composition/catalog-page.json`.

## Voir aussi

- [Étapes de construction](/fr/guide/layouts/introduction/document-flow/) suit une recette jusqu'au document et au HTML.
- [Niveaux d’une mise en page](/fr/guide/layouts/introduction/levels/) décrit les types de nœuds.
- [Versions et empreintes](/fr/guide/layouts/reference/versions/) couvre la version et la prise d'empreintes.
