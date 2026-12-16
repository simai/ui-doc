---
title: "API de construction et de rendu"
description: "Utilisez SF.Composition dans le navigateur ou importez le module ESM depuis la distribution ui."
---

# API de construction et de rendu

Dans le navigateur, utilisez `SF.Composition`. Sur le serveur, importez `distr/core/js/composition/index.mjs` de la distribution `ui`. Le module fournit des exportations nommées correspondant aux membres de `SF.Composition` et exporte l'objet lui-même comme le défaut. Un produit côté serveur peut utiliser la distribution directement.

| Fonctionnement | Objet | Résultat |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Résout une recette | Promettre de résoudre un objet avec `document`, `dependencyReceipt`, `trace`, et `diagnostics` |
| `validate(document, registry, options)` | Valider un document de manière synchrone | `valid` et `diagnostics` |
| `normalize(document, registry, options)` | Valider et produire la forme canonique | Promesse de résolution à `document`, `digest`, `dependencies` (actifs et reliures), et `diagnostics` |
| `render(document, context)` | Valider, normaliser et rendre un document | Promis de résolution à `html`, `assets`, `hydration`, `digest`, et `diagnostics` |
| `extendRegistry(manifests, renderers)` | Combine les types intégrés et fournis | Greffe |
| `createRegistry(manifests, renderers)` | Construit un registre à partir des manifestes fournis | Greffe |
| `BUILTIN_TYPE_MANIFESTS` | Liste des types intégrés | Manifestes de type intégré |
| `checkPortValue(type, value)` | Valider un [valeur de la route](/fr/guide/layouts/reference/value-types/) | Retourne une copie congelée ou lance `TypeError`. |
| `VALUE_TYPES` | Liste de tous les types de valeurs supportés | Chaque entrée a `summary`, `schema`, et `check`. |
| `checkFragmentDescriptor(descriptor)` | Valider un [descripteur de fragment d'interface](/fr/guide/layouts/building/interface-fragments/#valider-un-descripteur) | Liste des problèmes. Une liste vide indique la réussite. |
| `publishEffects(effects, {origin})` | Publie des effets d'une réponse de port par les sorties [hôte de la page](/fr/guide/layouts/building/interface-fragments/#page-hôte) sur `<sf-page-host>` | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | Dérive un manifeste de type mise en page à partir du [contrat déclaratif](/fr/guide/layouts/building/smart-component/#contrat-déclaratif) d'un composant Smart | Manifeste de type |

Dans le navigateur, le module définit automatiquement `sf-composition-scope`, `sf-page-host`, et `sf-fragment`. Il exporte également les fonctions d'enregistrement `defineCompositionScope()`, `definePageHost()`, et `defineFragmentBoundary()`. Seul le premier est disponible sur `SF.Composition`. Chacun accepte un registre d'éléments personnalisés, par défaut à `customElements`, et saute des éléments qui sont déjà définis.

L'exemple suivant passe une recette vers HTML :

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // région du site fournie par le produit
  inputs,            // simai.composition.intputs snapshot
  ports,             // {readReference, readInput} lit les sources; le produit l'implémente
  registry,          // type de registre, si des types personnalisés sont définis
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

Lorsque vous utilisez ces opérations, gardez à l'esprit ce qui suit :

- `ports` fournit ** ports de lecture de source**, que le produit implémente et utilise pour faire appliquer les contrôles d'accès. Les ports hôtes composants Smart sont séparés, tout comme les ports de routage, fournis ici sous la forme de `compositionPorts`.
- Sans `registry`, la validation ne reconnaît que les types intégrés. Pour les types personnalisés ou les nœuds intelligents, validez et rendez avec un registre de `extendRegistry([...])`. Un registre créé avec `createRegistry(list)` reconnaît uniquement la liste fournie. L'omission des types intégrés fait `layout.page` et autres types intégrés échouer avec `type_unknown`. Les manifestes intégrés sont disponibles chez `SF.Composition.BUILTIN_TYPE_MANIFESTS`. Appeler `extendRegistry(list)` est équivalent à `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...list])`.
- `render()` valide et normalise le document. Un document non valide produit `html` vide et une explication dans `diagnostics`. Vous pouvez appeler `render()` directement.
- `render()` calcule le `digest` avec `crypto.subtle`. Dans un navigateur cela nécessite un contexte sécurisé comme HTTPS ou `localhost`. HTTP simple sur un autre hôte produit `composition_crypto_unavailable`. Si un nœud manque d'un render, le rendu le saute et rapporte `renderer_unavailable`. Publier uniquement les résultats avec des diagnostics vides.
- Le résultat `assets` liste les dépendances du HTML, y compris `smart/<name>` pour les nœuds intelligents et `composition/layout` pour les colonnes. Loader charge des composants Smart de leurs balises. Sans Loader , `smart/<name>` correspond à `distr/smart/<name>/` dans la distribution. La dépendance `composition/layout` est fournie par les utilitaires de grille dans `core.css` et n'a pas de fichier de distribution séparé. Voir [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés).
- Le produit implémente le `ports` utilisé par `resolveRecipe()` pour lire les entrées et les versions exactes des modèles après avoir vérifié l'accès. Le render réutilise les données résolues.

## Le contexte `render()`

Passez les champs suivants dans le deuxième argument à `render(document, context)` :

| Clé | Signification |
|:---|:---|
| `registry` | Tapez le registre de `extendRegistry()` ou `createRegistry()`. Par défaut, les types intégrés sont. |
| `options` | Options de validation et de normalisation. Utilisez `limits` pour remplacer les limites par défaut, `supportedExtensions` pour déclarer les extensions requises prises en charge et `ports` pour les manifestes des ports de routage `layout.scope`. Réglez `unknown` sur `'refuse'` (par défaut) pour refuser un type de nœud non enregistré avec `type_unknown`, ou sur `'placeholder'` dans un éditeur : `type_unknown` devient un avertissement et un élément de remplacement `.sf-composition-unknown` affiche le nom du type, sans ses données ni ses zones. Indiquez `embedded: true` lorsque la page hôte possède déjà un repère principal, par exemple dans un éditeur. Dans ce mode, `layout.page` et la zone principale `layout.region` sont rendus comme des éléments ordinaires munis de `data-sf-composition-landmark="main"`. Il reste ainsi un seul `<main>` sur la page. La valeur par défaut est `false`. Toute valeur de `embedded` qui n’est pas un booléen est invalide. |
| `resolveBinding` | Fonction `(binding, {document, node})` en option. Le render reçoit son résultat dans `resolvedBindings`, clavé par le `target` de la liaison . |
| `resolveSource` | Fonction `(src, {node})` optionnelle pour les hôtes qui stockent leurs propres images. Un noeud `content.figure` ou `content.media` peut contenir une référence d'hôte comme `media:<id>`. La fonction la résout à une URL au moment de la rendu. Les règles URL du Document s'appliquent et permettent également des URL `blob:` d'origine identique. Une URL non valide est omise et produit `unsafe_url` dans `diagnostics`. |
| `media` | Fonction `(ref, {node, field})` optionnelle pour les références de supports depuis le port de document. Une référence `media:<id>` est valide dans `src` sur `content.figure` ou `content.media`, ou dans `href` sur `content.file`, même sans la fonction. Au moment du rendu, l'URL retournée doit passer les mêmes contrôles d'URL. Si la fonction ou URL est manquante, le rendeur émet un marqueur de place. Une image conserve son rapport d'aspect (16:9 par défaut), un fichier affiche son nom sans lien, et un fichier sans nom n’est pas rendu du tout sur la page (dans l’éditeur, il reste une ligne avec un nom vide). La référence elle-même n’est jamais affichée à la place du nom. Le rendu continue pour toute la page et `diagnostics` inclut `media_unresolved`. |

Les nœuds intelligents déterminent leur langue sur la page, donc le contexte n'a pas besoin d'une langue de page. `validate(document, registry, options)` et `normalize(document, registry, options)` acceptent les mêmes `registry` et `options`.

## Insérer `result.html` dans une page

Les renders de nœuds intégrés et intelligents échappent aux valeurs de texte et d'attribut. La validation rejette les URL de lien dangereux (`unsafe_url`) et les champs interdits tels que `html` et `script` avant le rendu. Vous pouvez insérer `result.html` de ces renders comme balisage, par exemple avec `innerHTML`. La sortie ne contient pas de scripts. Loader initialise les éléments intelligents.

Pour un [type personnalisé](/fr/guide/layouts/reference/custom-type/), le moteur de rendu du projet construit le HTML et doit échapper aux données du nœud lui-même. Le projet définit également la Politique de sécurité du contenu (CSP) de la page.
