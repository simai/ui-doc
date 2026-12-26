---
title: "Étapes de construction"
description: "La construction résout une recette et un instantané des données pour produire un document, puis le rend en HTML."
---

# Étapes de construction

La compilation résout une recette et un instantané de données dans un document, puis le transforme en HTML. Chaque étape détermine si la page peut être publiée.

## De la recette au HTML

Chaque compilation suit la même séquence :

```text
Recipe + snapshot of settings and content
              ↓ SF.Composition.resolveRecipe()
     Document + dependency list
              ↓ SF.Composition.render()
        HTML + resources + hydration metadata
```

1. **Résolver la recette.** Le framework lit la recette, reçoit les paramètres et le contenu autorisés du produit et n'agrandit que les modèles et variantes sélectionnés.
2. **Valider et normaliser.** Le framework valide l'arbre résultant comme un Document, le convertit en forme canonique et calcule son empreinte.
3. **Render.** Un render est une fonction spécifique au type qui produit un balisage. Le rendu convertit le Document en HTML et énumère les actifs requis.

## Tout ou rien

Une erreur à n'importe quelle étape arrête toute la compilation. `document` et la liste de dépendances sont `null`, et les diagnostics expliquent l'échec. Il n'y a pas de document partiel à publier. L'accès au texte, un défaut de révision du modèle, un cycle de référence, ou une limite dépassée échouent tous la compilation.

Les mêmes règles s'appliquent aux prévisualisations, publications et reconstructions après un changement de modèle ou de contenu. Vous pouvez retracer le résultat jusqu'à ses entrées, et une page incomplète ne devient jamais active.

## Le render utilise des données résolues

Une fois le Document existant, le moteur de rendu ** utilise les variantes et les données déjà présentes**. Cela rend le résultat reproductible : un Document donné produit le même HTML sur le serveur et dans le navigateur.

## Quand un produit génère la recette

Un produit peut générer sa propre recette. Par exemple, un générateur de site statique lit Markdown et les paramètres hérités du site, section, et page, génère une recette, et la transmet au constructeur de framework. Les renders du produit transforment le document résultant en HTML statique.

```text
Markdown + site settings
             ↓ product adapter
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ product renderers
       static HTML
```

Le produit lit les fichiers source et résout les paramètres héréditaires. La norme partagée définit comment construire et valider l'arbre. Le rapport de page inclut des empreintes pour la recette et le document afin que vous puissiez retracer la sortie jusqu'à ses entrées.

Un produit côté serveur peut utiliser le module de composition directement depuis la distribution `ui`. Les modules ESM s'exécutent à côté de Core dans `distr/core/js/composition/`. Dans le navigateur, `SF.Composition` est disponible dès que Core exécute (`core.min.js` ou le lisible `core.js`). Vous pouvez l'utiliser avant le feu [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur).

Sur le serveur ou dans une construction Node.js, importer le module de la distribution. Les exportations nommées de `index.mjs` correspondent aux membres de `SF.Composition`, y compris `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS`, et `compositionTypeFromSmartManifest`. L'exportation par défaut est l'objet `Composition` :

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// Le type de composant intelligent vient du manifeste dans la même distribution.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // document simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

Si le Document contient un nœud de composant Smart, inclure Core et Loader sur la page rendue. Le render émet la balise de composant, et Loader charge le composant. Voir [Composants Smart dans une mise en page](/fr/guide/layouts/building/smart-component/).

Le module nécessite uniquement les Globals `crypto.subtle`, `TextEncoder`, et `URL`, tous disponibles dans Node.js 20 et plus tard. Il n'a aucune dépendance à des objets de navigateur tels que `window` ou `document`. Le framework exécute ses vérifications sur Node.js 20. Les navigateurs exposent `crypto.subtle` uniquement dans un contexte sécurisé (HTTPS ou `localhost`). Sans lui, `render()` lance `composition_crypto_unavailable`.

## Voir aussi

- [Modèles, insertions et variantes](/fr/guide/layouts/building/recipe-templates-and-variants/) couvre l'expansion de la recette.
- [Contenu et données](/fr/guide/layouts/content-and-data/) décrit les entrées, les instantanés et la liste de dépendances.
- [API de construction et de rendu](/fr/guide/layouts/reference/api/) documente les opérations, leurs arguments et leurs résultats.
