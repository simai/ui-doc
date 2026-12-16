---
title: "Blocs de contenu"
description: "Utilisez le profil structured-content pour les articles et les pages éditoriales. Découvrez les blocs disponibles, leur rendu et la manière d’intégrer la page dans une mise en page."
---

# Blocs de contenu

Les articles, instructions et nouvelles utilisent le même schéma Document v1 que les mises en page, avec le profil `structured-content`. Ils utilisent les mêmes ID, validation, forme canonique et règles d'empreintes. Chaque nouveau type de bloc est entré dans le registre de type de cadre à la version 1.0.0. Le contrat Recette et son empreinte restent inchangés.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Premiers pas"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Avant de commencer"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Enregistrez votre travail."}]}}]}}
    ]}
  }
}
```

Un bloc précise son contenu dans `data` et ses paramètres dans `props`. Écrivez un paramètre uniquement lorsque sa valeur diffère de la valeur par défaut. Un bloc utilise les noms correspondants des paramètres du composant SIMAI Framework là où ils sont disponibles et les noms Docara ailleurs.

Utilisez le [page editor](/fr/sets/editor/editor/) pour créer ces pages.

## Types de blocs

| Type | Contenu (`data`) | Paramètres (`props`) | Fentes | Produit |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` avec un titre `h1` |
| `content.paragraph`, `content.heading` | `content` (texte), plus `level` (1–6) pour une position | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` ou `ol` |
| `content.list-item` | `content` (texte) | | `default` : blocs imbriqués | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | Composant `highlight` |
| `content.divider` | | | | Composant [Diviseur](/fr/components/content/content-divider/) |
| `content.table` | `rows` (cellules contenant du texte), `caption` | `header` (ligne, colonne, toutes les deux, aucune), `align` (start, center, end, par colonne), `widths` (poids relatif de chaque colonne, pour les rendus en page) | | Utilitaire `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (couvrir, contenir) | | Composant [Figure](/fr/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (octets), `value` (clé de stockage) | | | [`sf-file-download`](/fr/smart/actions/download-file/) ligne avec une icône de type de fichier, nom et taille ; sans adresse ni nom, rien n’est affiché |
| `content.alert` | `title` (texte) | `status` (neutral, info, succès, avertissement, erreur), `appearance` (par défaut, délimité, plat) | `default` | Classes `sf-alert` |
| `content.details` | `summary` (texte) | `open`, `layout` (surface, lignes) | `default` | `details`, extensible sans JavaScript |
| `content.tabs` | `label` | | `tabs`: `content.tab` | Composant `tabs` |
| `content.tab` | `label` | | `default` | Tableau |
| `content.steps` | | `current`, `layout` (ligne temporelle, liste) | `steps`: `content.step` | Composant [Procédure](/fr/components/content/procedure/) |
| `content.step` | `title` (texte) | | `default` | Étape de procédure |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | Utilitaires `grid` avec une colonne sur les téléphones ; un bloc qui n’affiche rien ne reçoit pas de cellule |
| `content.card` | `title` (texte), `action_icon`, `action_label`, `action_href`. L'en-tête montre le titre et un bouton d'icônes de trail lorsque les trois champs d'action sont présents. | `variant` (par défaut, en clair) | `default` | Composant [Carte](/fr/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (gauche, droite), `ratio` | `default` | Les utilitaires `grid` et le composant `figure` |
| `content.html` | `markup` | | | Sous-ensemble html@1 |
| `content.diagram` | `source` | `engine` (mère), `title` | | Réglage enregistré par l'hôte |
| `content.math` | `source` (TeX) | `label` | | Réglage enregistré par l'hôte |
| `content.outlet` | | | | Point d'insertion d'une page dans une mise en page |

Les champs de texte (`content`, `title`, `summary`, `caption`, et les cellules de table) utilisent [texte structuré](/fr/guide/layouts/content-and-data/structured-text/). Chaque lien et l'URL d'image suit les règles URL du Document. Les URLs non valides produisent `unsafe_url`.

Un bloc sans données n’affiche rien. Un fichier sans adresse ni nom n’est pas
rendu sur la page, comme un paragraphe vide : il n’occupe pas de place, ne
devient pas une cellule de grille et ne décale pas les marges de ses voisins.
L’adresse de stockage (`media:<id>`) n’est jamais affichée à la place du nom.
Dans l’éditeur, un tel fichier reste une ligne avec une icône et un nom vide,
pour montrer ce qu’il faut remplir. Les grilles (`content.grid` et
`layout.grid`) ne donnent pas de cellule à un bloc qui n’affiche rien.

## Règles au-delà du schéma de type

- Placez `content.list-item`, `content.tab`, et `content.step` seulement dans leurs parents respectifs. Un parent invalide produit `content_parent_invalid`.
- Une mise en page peut contenir au maximum un `content.outlet`. Un duplicate produit `outlet_duplicate`. Seuls les mises en page peuvent utiliser ce type.
- Utilisez explicitement `content.html` pour intégrer du balisage existant. Au moment du rendu, le filtre html@1 commun à `sf-input-rich` autorise `p h2 h3 h4 strong em a[href] ul ol li blockquote br` et uniquement l’attribut sûr `href`. Stockez le HTML dans `markup`. La clé `html` est interdite partout dans le document. Le convertisseur crée ce bloc uniquement si l’auteur le demande.

## Essais de conformité du donneur

La mise en œuvre de framework (`SF.Composition.validate` et `SF.Composition.render`) est la référence. Pour vérifier un render dans une autre langue, comme une mise en œuvre côté serveur, exécutez les cas dans `contracts/conformance/structured-content/` de `simai/ui-source`. Chaque cas fournit un document d'entrée, HTML attendu et diagnostics, et une règle pour comparer HTML. Passant la suite confirme que le moteur de rendu produit des pages équivalentes pour les cas de test.

## Diagrammes et mathématiques

Le framework ne regroupe pas de moteur de diagramme ou de typeetter mathématique. L'hôte enregistre les renders pour `content.diagram` et `content.math` et charge leurs fichiers. La liste `assets` du résultat inclut `composition/diagram` et `composition/math`, respectivement.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Sans rendereur enregistré, `render` signale `renderer_unavailable` et laisse le bloc vide.

## Une page dans une mise en page

Un `layout.region` contient des blocs qui appartiennent à la mise en page. Utilisez `content.outlet` pour insérer une page fournie à l'extérieur. Une mise en page peut servir de nombreuses pages, et les auteurs peuvent éditer une page sans modifier la mise en page.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

Le document de page doit utiliser le profil `structured-content`. Tout autre profil produit `outlet_content_invalid`. Le même registre valide et rend la page. Les diagnostics de page apparaissent sous `$.content`, et ses actifs sont ajoutés aux actifs de la mise en page. Une page non valide laisse le point de sortie vide.

## Paramètres dans l'éditeur

Chaque type avec les paramètres a un manifeste d'éditeur avec un champ par réglage. Chaque champ définit `key`, `choices`, `default`, et une condition de visibilité, et utilise un type de champ publié : choix, entier, texte ou commutateur. L'éditeur de contenu construit le formulaire de paramètres du bloc à partir de ce manifeste.

Pour `content.table`, l’alignement `align` et les largeurs `widths` se
définissent par colonne : dans le manifeste, ce sont des champs avec
`each: "column"`, et l’éditeur les modifie directement dans le tableau. Une
seule valeur au lieu d’une liste (`"align": "center"`, `"widths": 40`) est lue
comme cette valeur pour chaque colonne, et la validation ne réécrit pas le
document. Les champs d’adresse d’image et de fichier sont marqués
`property.format: "media"` : l’éditeur peut y proposer un téléversement, et
une adresse ordinaire reste valide. Pour en savoir plus, voir
[Manifeste de l’éditeur](/fr/sets/editor/blocks/#manifeste-de-l-éditeur).
