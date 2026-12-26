---
title: "Où trouver la spécification"
description: "Retrouvez les spécifications des recettes de composition, des zones, des routes et des champs de l’éditeur. Utilisez les jeux d’essai correspondants pour vérifier la construction."
---

# Où trouver la spécification

Le guide explique comment utiliser les mises en page. Les paquets **spécification** du framework définissent leurs règles exactes :

- **Recette** (la norme `simai.composition-recipe`) comprend l'algorithme, les schémas pour les recettes, les entrées et les dépendances, les limites, les accessoires de test avec les résultats escomptés, et un fichier de verrouillage contenant des empreintes pour tous les fichiers normatifs.
- **Régions de composition**, **Routing de composition** et **réditeur de champs** ont des paquets séparés pour les régions, les routes et les champs de propriétés. CompositionRévision de routage 1.1.0 utilise des noms de type de valeur non convertis. Il accepte les étiquettes anciennes versions jusqu'au 1er décembre 2026. Voir [Nom du type](/fr/guide/layouts/reference/value-types/#nom-du-type).

Trouvez les paquets dans la distribution `ui` sous `distr/core/contracts/composition-*` et dans le catalogue de documentation AI sous `/ai/standards/composition-recipe/<version>/`. L'index racine identifie le paquet Recette par `urn:simai:framework:composition-recipe:specification`. Le catalogue fournit du matériel de référence. Le projet conserve le contrôle sur l'accès et la publication des données.

Le site de documentation héberge ces fichiers Recette :

| Fichier | Ce qu'il précise ou vérifie |
|:---|:---|
| [Algorithme](/ai/standards/composition-recipe/1.1.0/README.md) | L'algorithme complet de construction. Commencez ici. |
| [Schème de la recette](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | Le plan de construction |
| [Système d'entrée](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Aperçu des données et paramètres autorisés du projet |
| [Fichier de verrouillage du contrat](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | Impressions digitales exactes de tous les dossiers normatifs |
| [Fixation de l'en-tête](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | Prévu Document et liste de dépendance pour les deux variantes d'en-tête |
| [Fixation du nom du format](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | Les deux formes du format et les noms de profil canonique, et le digest pour la forme non convertie |

Révision 1.1.0 accepte les noms de format non convertis. Les schémas Recette, modèle de manifeste, entrée et dépendance acceptent les deux formulaires :

- L'identificateur `simai.composition.<name>.v1`, avec ou sans `"schema_version": 1`.
- Le nom non converti `simai.composition.<name>`, qui nécessite `"schema_version": 1`.

Le profil de canonisation peut être nommé `simai.recipe.canonical-json.v1` ou `simai.recipe.canonical-json`. Les deux noms identifient le même algorithme et produisent des octets et des digests canoniques identiques. Le constructeur accepte l'un ou l'autre nom dans `executionContract.canonicalization` et le répète dans la liste de dépendances. Si le nom est omis, il écrit le nom de l'héritage. Un nom non reconnu produit `incompatible_profile`.

Le format de la recette détermine le format de sortie. Une recette héritée produit les mêmes octets de document et digests que la révision 1.0.1. Le fichier d'en-tête utilise toujours ce formulaire hérité. Une recette non convertie produit un document (`simai.composition.document`) et une liste de dépendance (`simai.composition.dependencies`) avec des noms non convertis. Le champ `schema` modifié compte pour le différent digest enregistré dans le fichier de nom de format. En conséquence, `sf-upgrade` conserve les recettes, les manifestes de template et les entrées stockées. Leur propriétaire peut les migrer lorsque prêt à adopter les nouveaux digests. La révision 1.1.0 conserve l'algorithme, les limites et les schémas de valeur de 1.0.1.

Utilisez les accessoires pour vérifier un constructeur personnalisé ou vérifiez qu'un outil AI utilise des champs valides, des types de nœuds et des modèles d'accès aux données. Dans le montage d'en-tête, le paramètre `headerMode` sélectionne le modèle. Seule la source de la variante sélectionnée est lue :

| `headerMode` | Modèle sélectionné | Source inutilisée |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Comparez la liste de documents et de dépendances avec la sortie prévue avant d'intégrer le constructeur à un site. Consultez le paquetage lors de l'élaboration d'une recette, de l'écriture d'un adaptateur de produit ou de l'attribution d'un travail à un [Outil d'IA](/fr/guide/standards/ai/).

Le [carte des normes](/fr/guide/standards/map/#recette-simai-composition-recipe) décrit comment Recette s'intègre parmi les normes de cadre et quelles exigences en dépendent.
