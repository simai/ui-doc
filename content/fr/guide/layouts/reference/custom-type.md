---
title: "Types personnalisés"
description: "Définissez, enregistrez et testez un type de nœud personnalisé pour représenter une structure réutilisable absente des types intégrés."
---

# Types personnalisés

Utilisez un type personnalisé pour une structure récurrente que les types intégrés ne peuvent représenter. Pour en définir un :

1. Identifier ce que l'élément représente sur la page et pourquoi les types intégrés sont insuffisants.
2. Décrivez ses données, paramètres, slots, options de présentation, render et actifs dans un manifeste de type.
3. Enregistrez le moteur de rendu sous le nom déclaré.
4. Ajoutez un support valide et un support invalide, par exemple avec un emplacement inconnu et un lien non sûr. Confirmez que la validation rejette le support invalide.
5. Inclure le dispositif testé directement dans votre documentation.

Gardez à l'esprit les règles de propriété suivantes :

- Définir les types d'usage général dans le dépôt de framework. Utiliser une extension contrôlée par projet pour les types spécifiques à un domaine.
- Gardez les renders et le code exécutable hors du document.

Le [bloc kit d'auteur](/fr/sets/editor/blocks/) fournit un modèle, un générateur et des vérifications pour les types personnalisés.

## Exemple : une grille de produits

Le type `project.product-grid` déclare un slot `items`, un preset `cards` et un actif `project/product-grid`. Son [type manifeste](/fr/guide/layouts/reference/type-manifest/) utilise `simai.composition.type-manifest`. Un montage valide vérifie l'ordre de carte. Les cas négatifs vérifient qu'un slot inconnu et un lien dangereux sont rejetés.

1. Définir `project.product-grid` dans le manifeste.
2. Enregistrez son render sous le même nom.
3. Ajouter un support valide contenant deux cartes.
4. Ajouter un dispositif avec un emplacement inconnu et confirmer que la validation le rejette.
5. Inclure le fichier d'exemple testé dans la documentation.

## Enregistrer un type

Enregistrez le type avec son render. `SF.Composition.extendRegistry(manifests, renderers)` crée un registre contenant à la fois vos types et les types intégrés, tels que `layout.page`, `layout.columns`, et `content.paragraph`. La clé dans `renderers` doit correspondre à `renderer.name` dans le manifeste.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

Le render reçoit un objet avec ces champs :

- `node` est le nœud validé.
- `slots` contient des fentes HTML rendues. Lisez la chaîne combinée par nom de fente ou le tableau à `slots.<name>List`.
- `manifest` est le manifeste de type.
- `context` est le contexte passé à `render()`.
- `resolvedBindings` contient les résultats de `resolveBinding`, clavé par le champ `target` de la reliure.

Le render retourne une chaîne HTML. La fente rendu HTML est déjà sûre. Escape des données et des paramètres du noeud dans le moteur de rendu parce que le framework insère sa sortie comme fourni. Ajoutez `data-sf-composition-id` si le nœud doit être sélectionnable dans l'éditeur. L'exemple insère `id` directement parce que son schéma permet uniquement des lettres latines, des chiffres, `.`, `_`, `:`, et `-`. Les données textuelles nécessitent une évasion. Les erreurs de document apparaissent dans `diagnostics`.

`SF.Composition.createRegistry(manifests, renderers)` traite la liste fournie comme l'ensemble du registre et exclut les types intégrés à moins que vous ne les fournissiez. Ceci est utile pour tester un type. Les manifestes intégrés sont disponibles sous la forme de `SF.Composition.BUILTIN_TYPE_MANIFESTS`.
