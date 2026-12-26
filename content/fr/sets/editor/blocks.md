---
title: "Blocs personnalisés"
description: "Créez un type de nœud personnalisé à partir d’un modèle, générez les fichiers du bloc et vérifiez son fonctionnement dans les pages et les mises en page de SIMAI Framework."
---

# Créer un bloc personnalisé

Un bloc est un élément qu’un auteur insère dans l’éditeur de page, comme un titre, une carte, une mise en page de colonne ou une table. Les développeurs peuvent étendre SIMAI Framework avec des blocs personnalisés. Ils apparaissent aux côtés des blocs intégrés dans le catalogue de l’éditeur et peuvent avoir leurs propres variantes, paramètres et données.

Ici, un **bloc** est un type de nœud Composition personnalisé créé avec les outils destinés aux auteurs de blocs. Il peut figurer dans une page (profil `structured-content`) ou une mise en page (profil `ui-layout`) à côté des types de SIMAI Framework. Il utilise le même moteur de rendu `SF.Composition.render` et les mêmes éditeurs. Une recette ([Bloc](/fr/guide/layouts/building/block/)) regroupe des nœuds existants et ne possède pas de manifeste de bloc.

Les blocs personnalisés utilisent les formats de SIMAI Framework existants :

- Manifeste de type (`simai.composition.type-manifest`, version du schéma 1) : nom, données, paramètres, slots, rendu et ressources ([Manifeste de type](/fr/guide/layouts/reference/type-manifest/)).
- Manifest de l’éditeur (`simai.composition.editor-manifest`, version du schéma 1) : champs de la forme des paramètres ;
- Rendu, qui enregistre l’hôte : une fonction qui transforme un nœud en HTML.
- ** Exemples de contrôle** (`simai.composition.structured-content-conformance-case`, version du schéma 1): documents avec bloc et ce qu’ils dessinent.

L’ensemble est disponible dans le dépôt SIMAI Framework, dans le dossier [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) : un modèle de départ, un générateur et une vérification que le développeur lance sur son bloc. Le lien pointe vers la source du document `ui-1ed6b6c9a040`, où cette documentation est rassemblée. Ces outils se trouvent en dehors des sources du SIMAI Framework (`src/`) et ne sont pas inclus dans la livraison, ni ne modifient les versions des modules.

Voici quelques exemples de blocs créés uniquement à partir des outils de configuration : `sample.quote` (citation de l’auteur) et `sample.cards` (bloc de données : position dans le catalogue, options, paramètres de disposition, emplacement nommé et association avec l’hôte). Ils se trouvent dans `src/core/kits/block/` et font partie de la livraison complète : `distr/core/kits/block/sample-quote/` et `distr/core/kits/block/sample-cards/` dans le paquet `@simai-studio/ui`. L’hôte peut les télécharger depuis un CDN, par exemple `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Démarrage rapide

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

La première commande génère un bloc à partir du modèle. Éditer `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css` et `cases/`. La seconde commande enregistre la sortie courante du bloc dans les cas de conformité. Examiner la diff. La troisième commande vérifie le bloc.

Par défaut, le vérificateur utilise `src/` dans le même contrôle du dépôt. Utilisez `--framework <Dossier>` pour vérifier une autre compilation de SIMAI Framework, comme une distribution libérée (`--framework ../ui/distr`). Utilisez `--json` pour imprimer le rapport en tant que JSON.

## Fichiers du bloc

| Fichier | Présentation | Contenu attendu |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | Nom, version, catégorie, mode, profils, `data_schema`, `props_schema`, slots, rendeur, et actifs |
| `editor.json` | `simai.composition.editor-manifest` v1 | Un champ par paramètre |
| `words.json` | `simai.composition.editor-words` v1 | Étiquettes de champ par langue |
| `renderer.mjs` | Module ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | La feuille de style bloc, déclarée comme l’un de ses actifs |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | Un document et les résultats escomptés |

## Espaces de noms

Un nom de type comporte deux ou plusieurs segments minuscules, comme dans `<Propriétaire>.<nom>`. Le premier segment identifie le propriétaire:

- `content.*` identifie les types de contenu de SIMAI Framework (voir [Types de contenu](/fr/guide/layouts/content-and-data/content-types/)).
- `layout.*` identifie les types de mise en page de SIMAI Framework.
- `smart.*` identifie les composants Smart de SIMAI Framework dans Composition.
- `<Produit>.*` identifie tous les autres types utilisant le nom du produit propriétaire, comme dans `acme.price-card` et `sample.quote`.

Le bloc ne s’incruste ni dans l’espace des noms du SIMAI Framework, ni dans le nom de type qui existe déjà dans ce framework : la vérification rejette les deux (`type_namespace_reserved`, `type_taken`). L’espace des noms indique qui possède un nom, et non où le bloc est positionné. La position du bloc est précisée par (`category`, `content`, `layout`) et (`profiles`). Un bloc de contenu est `category: "content"`, et il est accepté par n’importe quel slot de contenu, et dans (`profiles`) il liste (`structured-content` et `ui-layout`, si possible, lorsqu’il est intégré dans un modèle).

## Données, paramètres et formulaire

Un noeud est une invocation. Son `data` tient le contenu et son `props` tiennent les paramètres.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema` et `props_schema` sont des objets fermés (`type: "object"`, `additionalProperties: false`). Le validateur Composition reconnaît uniquement `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties` et `additionalProperties: false`, ainsi que les annotations `title`, `description` et `default`. Il ignorerait d’autres mots-clés, tels que `format`, `$ref` ou `anyOf`. Un document censé être refusé pourrait alors passer la validation. La vérification du kit refuse donc les mots-clés inconnus (`schema_keyword_unsupported`). Un nom interdit dans tout document (`html`, `script`, `class`, `token`, `password`, entre autres) ne peut pas non plus servir de clé de bloc (`schema_key_forbidden`).

Omettre un paramètre lorsqu’il est égal à sa valeur par défaut. Déclarer la valeur par défaut sur son champ de manifeste de l’éditeur, et faire utiliser cette valeur par le rendeur lorsque la clé est absente.

### Manifeste de l’éditeur

Fournir un champ pour chaque paramètre et chaque clé de données scalaires que le noeud nécessite. Un formulaire construit à partir du manifeste de l’éditeur seul doit pouvoir créer un bloc complet. Sinon, le vérificateur rend des rapports `form_required_field_missing`.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` lie la liste des champs à une version de type exacte. L’identité de propriété (`property`) et la présence de `choices` sélectionnez une vue de champ publiée:

| Style | `property` | `choices` | Élément affiché |
|:---|:---|:---|:---|
| Choix | `string` 1 ou 2 | Requis | Liste de sélection |
| entier | `integer` 1 | Néant. Nécessite `min` et `max`. | Champ numéro |
| texte | `string` 2 | Néant. Nécessite `max_length` (jusqu’en 2000). | champ de texte |
| Commutateur | `boolean` 1 | non | Changer. Omettre `false` lors de l’écriture de la valeur. |

Deux clés de champ facultatives :

- `property.format: "media"` : le champ contient une adresse que l’hôte peut
  remplir depuis son stockage ; un téléversement donne une référence
  `media:<id>`. Une adresse ordinaire dans ce champ est également valide. C’est
  ainsi que sont déclarés `src` de `content.figure` et `content.media` et
  `href` de `content.file`.
- `each: "column"` : une valeur par colonne du tableau ; un tableau avec une
  entrée pour chaque colonne du champ tabulaire du bloc, chaque entrée ayant le
  type du champ. Seuls le choix et l’entier le permettent (sinon
  `editor_each_kind`), et le champ tabulaire doit être à côté, et non être le
  champ lui-même (`editor_each_no_table`). Un tel champ se modifie avec le
  tableau : il n’a pas de champ de formulaire de secours. Une seule valeur au
  lieu d’un tableau est acceptée et lue comme cette valeur pour chaque colonne.

Définir `owner` au propriétaire du bloc (`<Produit>/<nom>`). Les champs intégrés appartiennent à `simai/framework`. Un propriétaire incorrect produit `editor_owner_foreign`. Stocker les étiquettes dans `words.json`. Pour chaque langue, fournir `label_key`, `help_key` et `<label_key>.<choice>` pour chaque choix. L’hôte les enregistre comme n’importe quel composant des chaînes localisées:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

Pour chaque nœud de bloc dans les cas de conformité, le vérificateur construit son formulaire en utilisant `projectEditorFields` puis `renderFieldFallback` pour chaque champ. Il essaie chaque valeur que le formulaire offre dans le document : chaque choix, les deux positions de commutation, et les nombres minimum et maximum. Le document doit rester valide après chaque substitution (`form_value_breaks_document`).

## Déclarer le moteur de rendu

`renderer: {"kind": "registered", "name": "sample.quote"}` spécifie un serveur fourni par l’hôte. L’hôte ajoute le type à côté des intégrés et enregistre une fonction sous ce nom:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry` conserve les types de SIMAI Framework intégrés. `createRegistry(list)` traite la liste fournie comme l’ensemble du registre (voir [Son type.](/fr/guide/layouts/reference/custom-type/)). Le même appel fonctionne sur le serveur. Le rendu est un module ordinaire, et le cycle Composition s’exécute en nœud (`core/js/composition/index.mjs` dans la distribution publiée).

Le rendeur reçoit `{node, slots, locale, context, manifest, resolvedBindings}` et renvoie une chaîne ou une promesse qui résout une chaîne :

- `node` est le nœud validé tel qu’il est stocké dans le document. Traitez-le en lecture seule. Le vérificateur détecte les changements après chaque appel (`renderer_mutates_node`).
- `slots.<nom>` contient le HTML produit par chaque rendeur d’enfant pour l’ensemble de l’emplacement. `slots.<nom>List` contient une chaîne séparée par enfant. Inclure chaque fente déclarée dans le type dans le HTML (`renderer_slot_dropped`).
- `locale` est le langage du document (par défaut `en`).
- Mettez `data-sf-composition-id="<id Nœud>"` sur l’élément externe exactement une fois (`renderer_node_id_missing`). Les éditeurs de disposition, l’éditeur de texte, et les contrôles de glisser-déposer l’utilisent pour trouver le noeud sur la page rendue.

Un type non enregistré ne produit pas de sortie dans sa position, et `render` reports `renderer_unavailable` at `node:<id>`. Le vérificateur teste ce premier, donc il capture un nom déjà géré par un rendu Framework (`renderer_name_taken`). Pour un bloc de composants web, déclare `"kind": "custom-element"` et met sa balise dans `name`. Le rendeur émet cet élément avec des paramètres comme attributs et l’inclut dans la liste `hydration` retournée par `render`. L’hôte charge le script élément=s comme un atout.

## Emplacements et mise en forme du texte en ligne

Déclarez ce qu’un emplacement accepte et ses limites (voir [Slots et ordre](/fr/guide/layouts/building/slots/)):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` listes de types acceptés. `categories` (`content`, `layout`, `smart`) accepte des catégories entières. Le validateur rejette les enfants en dehors de ces types ou catégories (`slot_child_type_forbidden`, `slot_child_category_forbidden`) et compte des enfants en dehors des `min` et `max` (`slot_cardinality`).

Le texte, avec les éléments mis en évidence et les liens, est stocké dans le slot de la section `content.paragraph` (ou d’autres types de contenu), et non dans les données propres du bloc. Il est géré par le modèle de texte intégré SIMAI Framework : des fragments de texte provenant des sections `strong`, `em` et `code`, ainsi que des liens vers ces fragments et des composants intégrés ([Texte structuré](/fr/guide/layouts/content-and-data/structured-text/)). Chaque lien est soumis à une règle d’adressage de document, et le rendu de paragraphe l’encodage, tandis que les éditeurs modifient le texte directement, chaque paragraphe selon la section `data-sf-composition-id`. Ainsi, l’exemple `sample.quote` conserve les mots de citation, tandis que l’auteur est stocké dans les données brutes.

Si un bloc a besoin de texte en ligne dans ses propres données, il peut réutiliser le schéma de texte en ligne `content.paragraph` (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). Le validateur applique la politique URL aux types de Framework par nom, de sorte que le rendeur d’un type de produit doit valider ses propres données, y compris les liens et les URLs. Le kit vérifie chaque champ de texte en ligne et chaque champ de chaîne dont le schéma lui permet en insérant un lien `javascript:`. Il rejette la sortie qui rend ce lien.

## Ressources et aperçu sécurisé

`assets` identifie les ressources nécessaires aux blocs rendus en plus du HTML. Nom des ressources du cadre comme le font les types intégrés (`component/alerts`, `utility/table-frame`). Nommer la feuille de style du bloc dans son propre espace de nom (`sample/quote`). `render` retourne les actifs pour l’ensemble du document, et l’hôte charge chaque ressource dans la liste. Une page sans citation ne charge pas les styles de citation. Le bloc de style utilise les variables publiques de SIMAI Framework (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`) pour suivre le thème, y compris le mode sombre.

Le format HTML de rendu apparaît à la fois dans l’aperçu de l’éditeur et sur la page reader.

- Échapper à chaque valeur (`& < > " '`).
- Vérifiez chaque URL dans la politique URL du document : URLs relatives, fragments, `http:`, `https:`, `mailto:` et `tel:`.
- Exclure les `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link`, et `template` éléments, `on*` attributs, et `style` attributs qui chargent ou exécutent quoi que ce soit.

Implémenter un comportement tel qu’un carrousel ou un compteur dans un élément personnalisé dont le code d’hôte charge comme un actif. Le vérificateur inspecte chaque cas de conformités et exerce chaque champ texte, URL et contenu en ligne avec des valeurs hostiles (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`).

## Versions

`version` dans `type.json` est la version de bloc. `type_version` dans `editor.json` doit correspondre exactement à celui-ci (`editor_type_registration_mismatch`). Un document nomme le type sans version. Chaque document sauvegardé contenant le bloc doit rester valide et rendre la même chose que les versions ultérieures sous ce nom. Utilisez les mêmes règles de version que le kit de conformité (voir [Versions et empreintes.](/fr/guide/layouts/reference/versions/)):

- **patch** – correction du moteur de rendu, qui conserve l’HTML de tous les exemples de test, un nouvel exemple de test, et des mots corrigés.
- — Ajout d’une clé de données ou d’un paramètre optionnel, ajout d’une option de sélection, augmentation du slot `max` ; tous les exemples précédents passent sans modification.
- «tout ce qui modifie ou redessine un document enregistré : clé supprimée ou renommée, nouvelle clé obligatoire, option de sélection supprimée, modification de l’HTML d’un exemple existant. Dans ce cas, il est nécessaire que l’hôte d’abord déplace ses documents ; sinon, le nouveau nom est créé, et l’ancien reste enregistré tant que les documents le contiennent.»

La vérification signale une différence via `case_html_mismatch`. Si le moteur de rendu est en cause, corrigez-le. Si le changement est prévu, mettez les exemples à jour avec `--update` et augmentez le numéro de version.

## Préserver les nœuds de type inconnu

Un hôte gère un type inconnu comme suit:

- `validate` rapports `type_unknown` au nœud et marque le document invalide. `render` ne produit aucune sortie, de sorte que les utilisateurs ne voient jamais une page partiellement rendue.
- L’ancien éditeur de contenu `sf-editor-content` ([Rédacteur de contenu](/fr/pro/editor/editor-content/)) affiche un nœud inconnu comme élément de remplacement, conserve ses données et ses emplacements de bytes, et ne fait que le déplacer ou le supprimer complètement ; l’éditeur de texte effectue la même opération avec un élément intégré inconnu.
- La validation alerte l’hôte du type inconnu avant que les données puissent être perdues.

Un document peut donc passer par un hôte où son bloc n’est pas disponible et être sauvegardé sans changer ce bloc. Le vérificateur vérifie qu’un hôte sans le bloc rejette l’ensemble du document d’exemple (`unknown_not_refused`, `unknown_drawn`). Un type inconnu à l’intérieur de l’emplacement du bloc doit également être rejeté et conservé tel qu’il a été reçu (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`). Le rendeur doit laisser chaque nœud pour octet intact (`renderer_mutates_node`).

## Modèle et générateur

`node kits/block/new.mjs <Produit>.<nom> <Dossier>` copie `kits/block/template/` (le bloc `product.block-name`) à un nouveau répertoire. Il remplace le nom du bloc partout où les fichiers l’utilisent: type et nom du destinataire, clés d’étiquette, nom du propriétaire de champ et nom de classe (`<Produit>/<nom>`). Le générateur rejette les espaces de noms de SIMAI Framework (`block_namespace_reserved`) et refuse d’écraser un répertoire non vide (`block_folder_not_empty`).

## Vérification

`node kits/block/check.mjs <Dossier de bloc>` effectue cinq groupes de contrôles par rapport au délai de composition-cadre de la SIMAI :

| Groupe | Contrôles |
|:---|:---|
| `manifest` | Valide `type.json` contre le schéma publié, vérifie l’espace de noms et les schémas fermés pour les mots clés supportés, valide `editor.json` avec `validateEditorManifest` et vérifie les vues sur le champ. |
| `renderer` | Vérifie que `renderer.mjs` exporte une fonction. Le type ne produit pas de sortie avant l’enregistrement et rend le bloc avec ses `id` et les emplacements après l’enregistrement. |
| `form` | Vérifie que chaque scalaire requis a un champ, le formulaire construit pour chaque nœud d’exemple, toutes les valeurs offertes maintiennent le document valide, et les chaînes localisées sont présentes. |
| `output` | Cochez chaque cas par rapport aux règles du kit de conformité pour `valid`, HTML, diagnostics et actifs. Vérifiez que chaque sortie et chaque valeur hostile rend en toute sécurité. |
| `unknown` | Vérifie les règles d’opacité ci-dessus. |

Un groupe qui ne peut pas exécuter des rapports `SKIP` avec une raison, et le bloc échoue la vérification. Un `WARN` identifie quelque chose qui mérite d’être ajouté: un champ pour un paramètre, un cas qui rend un choix, une chaîne manquante, ou un cas que le bloc doit rejeter.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

Le code de sortie est 0 si le bloc passe, 1 s’il échoue, ou 2 si la vérification ne peut pas être effectuée. Le kit teste (`tests/block-author-kit.test.mjs`) exécute le vérificateur sur l’exemple, le gabarit et des copies délibérément cassées de l’exemple.

## Voir aussi

- [Son type.](/fr/guide/layouts/reference/custom-type/) couvre l’enregistrement de type et de rendu.
- [Manifeste de type](/fr/guide/layouts/reference/type-manifest/) décrit les champs du `simai.composition.type-manifest`.
- [Diagnostic](/fr/guide/layouts/reference/diagnostics/) explique les codes d’erreur de document.
- [Configuration d’un bloc d’auteur sur GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block)  Bref modèle, générateur et contrôle.
- [Exemples de répositoires GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) : `sample.quote` et `sample.cards`.
