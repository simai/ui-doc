---
title: "Effets d’arrière-plan"
description: "Ajoutez un arrière-plan animé à une zone de la page. Définissez son manifeste, ses réglages et ses thèmes, chargez-le depuis un catalogue vérifié et testez-le avant de l’y référencer."
---

# Effets d’arrière-plan

Un **effet d’arrière-plan** dessine une scène animée dans une zone de la page. Il peut occuper la moitié illustrée d’un écran de connexion, habiller une grande section ou apparaître derrière plusieurs cartes formant autant de fenêtres sur la même scène. Chaque effet comprend un manifeste `effect.json` et un module JavaScript. L’application peut lire le manifeste pour répertorier et décrire l’effet et construire son formulaire de réglages avant d’en exécuter le code. [`simai.effect` 1.5.0 standard](#prescriptions-standard) en fixe les règles. SIMAI Framework fournit le schéma du manifeste, l’API `SF.Effects` dans Core et un kit de tests. [catalogue d'effets](#catalogue-des-effets) propose des effets prêts à l’emploi. L’application gère l’installation, l’activation et le stockage des réglages.

## Manifeste

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"ru": "Dots", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"ru": "Nombre de points"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"ru": "Speed"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"ru": "Shape"}, "default": "round",
      "options": [{"value": "round", "label": {"ru": "Circle"}}, {"value": "square", "label": {"ru": "Square"}}]}
  ],
  "needs": {"network": false}
}
```

| Zone | Obligatoire | Signification |
|:---|:---|:---|
| `schema` | Oui | Utilisez `simai.effect` avec `"schema_version": 1`. Le schéma accepte également `simai.effect.v1`, qui ne nécessite pas de `schema_version` séparé . |
| `schema_version` | Avec `simai.effect` | `1` |
| `id` | Oui | Une lettre latin minuscule suivie de 1 à 40 minuscules, chiffres ou traits d'union |
| `version` | Oui | Version Effet au format `<major>.<minor>.<patch>` |
| `label` | Oui | Label localisé, par exemple `{"ru": "…", "en": "…"}`, jusqu'à 200 caractères |
| `author` | Non | Nom de l'auteur, jusqu'à 200 caractères |
| `homepage` | Non | URL HTTP ou HTTPS où l'auteur présente l'effet, sans identifiants intégrés |
| `interactive` | Non | Définissez `true` pour que les éléments de l'effet reçoivent des entrées hover, appuyant sur, roue et tactile où que le contenu de la page ne les couvre pas. Si omis ou `false`, l'effet ignore l'entrée pointeur. |
| `entry` | Oui | Un fichier de module `.js` ou `.mjs` à côté du manifeste |
| `styles` | Non | Jusqu'à huit fichiers `.css` à côté du manifeste |
| `preview` | Non | Une image de catalogue `.png`, `.jpg`, `.jpeg`, ou `.webp` montrant le schéma de la maison |
| `surfaces` | Oui | Régions de page pour lesquelles l'effet peut être sélectionné, comme `sign-in` |
| `schemes` | Non | Les schémas l'effet peut dessiner: `dark`, `light`, ou les deux. Le premier est le schéma **home**. Omettre le champ signifie que les deux sont pris en charge. |
| `pair` | Non | Un effet qui sert le même but dans l'autre schéma. Voir [Effet couplé](#effet-couplé). |
| `capabilities` | Non | `["windows"]` permet de [mode fenêtre](#mode-fenêtre). |
| `settings` | Oui | Jusqu'à 40 paramètres. Un tableau vide est valide. |
| `needs` | Oui | Exactement `{"network": false}`. L'effet ne fait pas de requêtes réseau. |

Le schéma accepte uniquement les champs listés. La version 1.3.0 du schéma manifeste est livrée à `distr/core/contracts/effect.v1.schema.json` dans la distribution `ui`. Il accepte également les manifestes qui omettent `schemes`, `pair`, et `capabilities`.

### Effet couplé

Un effet mono-système peut utiliser `pair` pour nommer un effet qui sert le même but dans l'autre schéma. La paire est soumise à la même vérification que l'effet lui-même:

- Pour un ID de catalogue, Core examine l'effet dans le même catalogue et vérifie son digest SHA-256 par rapport à l'index avant de l'exécuter.
- Une URL `https://…/effect.json` en dehors du catalogue épinglé identifie un effet externe. Elle fonctionne uniquement dans un [cadre sandboxé](#effets-externes-dans-un-cadre-sablé). Si les effets externes sont désactivés (`foreign: 'refuse'`), un placement qui nécessite la paire reste caché avec la raison `foreign-pair-needs-sandbox` et émet `sf-effect-refused`.

Un effet de confiance ne peut pas apporter une paire non-fiable dans le contexte d'exécution de la page.

## Paramètres

Chaque paramètre déclare un `key` (une lettre latine suivie d'un maximum de 40 lettres ou chiffres), un `type`, un `label`, et un `default` qui passe la validation propre du paramètre. Les champs optionnels incluent `hint`, `unit`, et `step`.

| `type` | Valeur | Exigences supplémentaires |
|:---|:---|:---|
| `choice` | Une valeur de `options` | `options` liste les entrées `{value, label}`. |
| `integer` | Nombre entier dans une gamme | `min` et `max` |
| `number` | Nombre dans une fourchette | `min` et `max` |
| `boolean` | Vrai ou faux | — |
| `string` | chaîne à ligne unique | `max` spécifie la longueur maximale. |
| `text` | Texte multilingue | `max` spécifie la longueur maximale. |
| `color` | Une couleur `#rgb`, `#rrggbb`, ou `#rrggbbaa` | — |
| `file` | Une valeur vide ou l'URL ou l'ID d'un fichier de site déjà validé par le produit | `accept` optionnel spécifie des types de fichiers tels que `image/webp`. |

Les valeurs hors-ligne échouent. Les valeurs stockées ne sont contraintes que lorsqu'elles sont non ambiguës : une chaîne numérique pour un nombre, ou `"1"`, `"0"`, `"true"`, et `"false"` pour un booléen. Le produit génère le formulaire de `settings` en utilisant sa propre vue d'enregistrement, de sorte qu'une implémentation de formulaire peut servir tous les effets.

### Paramètres conditionnels

À partir de `simai.effect` 1.3, vous pouvez afficher et lire un paramètre uniquement lorsque un autre paramètre dans le même effet a une des valeurs spécifiées :

```json
{"key": "trail", "type": "boolean", "label": {"ru": "Trail"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"ru": "Longueur de la traînée"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` nomme un paramètre différent. `when.is` énumère une ou plusieurs valeurs valides pour ce paramètre. Pour `choice`, chacune de ces options doit être l'une de ses. Les conditions peuvent former des chaînes mais ne peuvent pas former des cycles. `checkEffectManifest` et le kit de test rejettent les conditions invalides.
- Bien que la condition soit fausse, `effectSettings` omet la clé. Elle saute à la fois la valeur stockée et la valeur par défaut, et laisse la clé hors de `invalid`. Ni `mount` ni `update` ne reçoit le paramètre.
- Le formulaire montre les clés retournées par `effectSettings` pour ses valeurs courantes. Recalculez-les chaque fois qu'une valeur change. Préservez la valeur stockée d'un paramètre caché afin qu'il devienne disponible à nouveau lorsque la condition est remplie.

## Schémas, couleur et contraste

Dessinez chaque variante pour son propre fond, sombre ou clair. Une simple inversion des couleurs ne suffit pas. Quelle que soit l’apparence de la page, la zone reçoit la classe du thème effectivement dessiné (`theme-dark` ou `theme-light`). Le texte et les commandes qui recouvrent l’effet utilisent alors les rôles de ce thème. Core applique aussi `sf-effect-area`, qui définit `color: var(--sf-on-surface)`. Sur un effet sombre, le texte reste donc clair, même sur une page claire. Un utilitaire de couleur posé sur la zone reste prioritaire. Définissez le fond de la zone, par exemple avec `bg-surface`, pour qu’il reste visible pendant le chargement ou lorsque l’effet est masqué. Voir [Une région avec un thème différent](/fr/guide/colour/themes/#une-région-avec-un-thème-différent).

Dessinez avec les **teintes de la palette**, par exemple `--sf-primary-40` et `--sf-neutral-98`, suivant la convention `--sf-<palette>-<tone>`. Ces teintes reflètent les couleurs du projet et restent identiques d’un thème à l’autre. Sélectionnez-les explicitement pour chaque variante. Les rôles de thème comme `--sf-surface` et `--sf-on-surface` varient selon le thème de la zone et peuvent être absents des pages qui ne chargent pas les styles du framework. Lisez les teintes sur un élément temporaire pour que le navigateur résolve les expressions `var()` et `light-dark()` imbriquées. Prévoyez des couleurs de repli en l’absence de feuille de style et relisez les teintes lors d’un changement de thème ou de palette du projet. Voir [Couleurs primitives et palettes](/fr/guide/colour/palettes/).

Dans les paramètres par défaut, le texte sur le framework le plus lumineux doit répondre à ces rapports de contraste :

| Texte | Rôle | Contraste minimal |
|:---|:---|:---|
| Primaire | `--sf-on-surface` | 4.5:1 |
| Secondaire | `--sf-on-surface-variant` | 3:1 |

Utilisez le texte secondaire sur l'effet uniquement à grande taille : au moins 24px, ou 18.66px si gras, pour le seuil WCAG 3:1. Utilisez le rôle principal pour le texte plus petit. La garantie de contraste s'applique aux valeurs par défaut. Si vous augmentez un paramètre au-delà de son seuil par défaut, vérifiez le contraste résultant.

Les paramètres par défaut doivent produire une sortie répétable. Utilisez une semence aléatoire fixe ou déduisez la semence des paramètres. `Math.random` non semée fait des tests de contraste et de schéma varient entre les exécutions.

## Module d'effet

Exporter une fonction, `mount(host, settings, context)`. Il retourne un objet avec les méthodes `update(settings, context)`, `pause()`, `resume()`, et `destroy()`. Le contexte contient :

| Zone | Signification |
|:---|:---|
| `reducedMotion` | Indique si l'utilisateur a demandé une réduction de la motion |
| `locale` | Langue de page |
| `scheme` | Système en cours d'élaboration : `dark` ou `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* dessine un cadre utilisant des valeurs avec des tons de schéma schéma au rapport de densité */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

Dessinez uniquement dans `host`. Ajoutez-y votre `canvas` ou `video`. Limitez le rapport de pixels à 2. Avec `reducedMotion`, dessinez une seule image fixe et cessez de demander des images. Recevez les nouveaux réglages et les changements de thème via `update(settings, context)` sans remonter l’effet. À l’appel de `destroy`, retirez les nœuds, annulez les demandes d’images et libérez les observateurs et les écouteurs.

## Catalogue des effets

Le [catalogue officiel d'effet](https://effects.simai.io/) montre les effets, leurs schémas et leurs paramètres. Le fichier source et catalogue sont en direct dans `simai/ui-effects`. Pinez l'URL du catalogue à un commit. Ces exemples utilisent commit `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`, dont les effets n'ont pas de paires :

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Régimes soutenus | Effets |
|:---|:---|
| Les deux | `constellation-net`, `hex-conduits`, et `glyph-tide` par défaut à foncé. `contour-map` et `halftone-tide` par défaut à lumière. |
| Seule l'obscurité | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| Lumière uniquement | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

Tous les 17 déclarent `capabilities: ["windows"]`. Configurez le catalogue avant de charger `core.js` :

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| Clé `SF_BOOT_CONFIG.effects` | Obligatoire | Objet |
|:---|:---|:---|
| `catalogue` | Oui | URL du catalogue attachée à un commit |
| `index` | Non | Chemin d'index par rapport à l'URL du catalogue. Par défaut, `catalogue/index.json`. |
| `indexSha256` | Non | SHA-256 digest utilisé pour vérifier l'indice lui-même |
| `foreign` | Non | Politique pour les effets externes. Utilisez `sandbox` (par défaut) pour les exécuter dans un [cadre sandboxé](#effets-externes-dans-un-cadre-sablé) ou `refuse` pour les rejeter. |

Core télécharge chaque fichier une seule fois : `effect.json`, le module et les fichiers déclarés dans `styles`. Avant toute exécution, il compare leur empreinte SHA-256 à `effects[].files[].sha256` dans l’index du catalogue. Il exécute le module à partir des octets vérifiés, sans le télécharger de nouveau. La vérification exige `crypto.subtle` dans un contexte sécurisé (HTTPS ou `localhost`). Core exécute les effets extérieurs au catalogue de référence uniquement dans un [cadre sandboxé](#effets-externes-dans-un-cadre-sablé).

## Effets externes dans un cadre sablé

Un effet en dehors du catalogue épinglé, y compris une paire spécifiée par une URL de manifeste externe, est exécuté dans un cadre séparé. Core crée le framework comme suit:

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // par défaut; 'réfuser' rejette les effets d'autres sources
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // vrai

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // vrai
```

- **Limite de confiance.** Sans index à vérifier, le frame isole l'effet. La page récupère le manifeste et ses fichiers une fois, omettant les cookies et l'URL de page de référence. Il valide le manifeste avec `checkEffectManifest`. Le texte du module ne s'exécute que dans le frame. Le serveur d'effet doit prendre en charge CORS, et `connect-src` de la page doit permettre la requête. Utilisez HTTPS ou une URL de même origine se terminant dans `/effect.json`. Les URLs non valides produisent `invalid-reference`.
- **Autorisations du cadre.** Le `<iframe sandbox="allow-scripts">` occupe toute la zone de l’effet. Sans `allow-same-origin`, son origine est opaque et il ne peut accéder ni au document de la page, ni aux cookies, ni au stockage. Il ne reçoit aucune des autorisations `allow-top-navigation`, `allow-popups`, `allow-forms` et `allow-modals`. La navigation de premier niveau déclenche une exception, `window.open` renvoie `null`, et les dialogues et formulaires sont désactivés. Le cadre est exclu de l’arbre d’accessibilité et ignore les actions du pointeur.
- **Politique de contenu.** Le cadre autorise le script d’exécution Core dont l’empreinte a été vérifiée, le module de l’effet provenant de `blob:`, les styles en ligne et les images, sons et polices issus de `data:` ou `blob:`. Sa politique bloque les requêtes réseau, les workers, les cadres imbriqués ainsi que les images, scripts et styles externes (`connect-src 'none'`, `default-src 'none'`).
- **Messages.** La page passe un `MessagePort` au cadre. Le message `mount` porte le texte du module, les styles, les paramètres validés par `effectSettings`, le contexte, la taille et les tons de palette. Le même port porte `update`, `size`, `pause`, `resume`, et `destroy`. Le framework ne répond qu'avec `mounted` et `error`, que la page traite comme des données.
- **cycle de vie.** Les mêmes règles s'appliquent que sur la page : dessiner un cadre fixe pour un mouvement réduit, faire une pause dans un onglet caché ou hors écran, et laisser la région vide après `destroy`.
- **Thème.** Le `<html>` du cadre reçoit `theme-dark` ou `theme-light` et le `color-scheme` correspondant. La région externe reçoit également le thème dessiné. La page lit des tons de palette (`--sf-<palette>-<tone>`) de la région et les passe au cadre, de sorte que l'effet peut correspondre à la page sans feuille de style de cadre à l'intérieur du cadre.
- **Windows.** Un effet externe peut apparaître derrière un groupe de cartes seulement si elle déclare `capabilities: ["windows"]`. Le framework s'étend sur le groupe et le calque est clippé aux fenêtres, tout comme pour un effet de catalogue.
- **Paris.** Un effet de catalogue charge la paire basée sur URL dans un cadre. Un effet externe ne peut résoudre un ID de catalogue pairé. Core saute cette paire et émet `sf-effect-refused` avec `pair-of-foreign-effect`.

Un cadre `srcdoc` hérite de la Politique de sécurité du contenu de la page en plus de la sienne. Si la page définit `script-src`, inclure le hachage du coureur et `blob:` pour permettre à la fois le coureur et l'effet d'exécuter :

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Utilisez la chaîne `SF.Effects.SANDBOX_RUNNER_SHA256` depuis votre version. Vérifiez à nouveau le hachage lors de la mise à niveau du framework.

Le framework a les limites suivantes:

- Un cadre peut se déplacer vers une autre URL. Si son document change, Core supprime le framework et émet `sf-effect-error` avec `phase: 'sandbox'`. Une telle requête peut porter les informations fournies au cadre, y compris les paramètres, les dimensions, le schéma et les tons de palette.
- Un cadre peut envoyer un message à la page par l'intermédiaire de `parent.postMessage`. Les gestionnaires de niveau de page `message` doivent vérifier `event.source` et `event.origin`.
- Un cadre peut partager le processus de la page et consommer son temps de CPU à moins que le navigateur isole des cadres sandboxed dans un autre processus.

Avec `foreign: 'refuse'`, Core rejette les effets externes avec `foreign-effect-needs-sandbox` et cache les placements qui nécessitent une paire externe avec `foreign-pair-needs-sandbox`. Il ne récupère pas ces URLs. Toute valeur explicite autre que `'sandbox'` refuse les effets externes, donc un typologie échoue. Lisez le mode actuel avec `SF.Effects.foreignMode()`.

## Ajouter un effet dans le balisage

Après les charges de page, Core place un effet de catalogue dans chaque région marquée `data-sf-effect`. Il supprime le placement lorsque la région quitte la page. Lors de son scan initial, Core décide si il faut surveiller les régions insérées plus tard. Il permet l'observation si `SF_BOOT_CONFIG.effects.catalogue` est déjà défini ou la page contient déjà une région d'effet. Pour une page qui insère des régions plus tard, configurez le catalogue avant `core.js` ou utilisez `placeEffect`. Régler le catalogue après la charge de page ne commence pas l'observation. Demander un effet par ID sans catalogue produit `no-catalogue`.

| Attribut | Élément | Objet |
|:---|:---|:---|
| `data-sf-effect` | Région | ID de catalogue ou URL `effect.json`. Une URL en dehors du catalogue identifie un [effet externe](#effets-externes-dans-un-cadre-sablé). |
| `data-sf-effect-settings` | Région | Paramètres comme objet JSON. Pour JSON invalide, Core utilise les paramètres par défaut et enregistre un avertissement. |
| `data-sf-effect-theme` | Région | [Mode thème](#mode-thème) : `auto` (par défaut), `dark` ou `light` |
| `data-sf-effect-windows` | Groupe | Effet pour [mode fenêtre](#mode-fenêtre). Utilisation à la place de `data-sf-effect`. |
| `data-sf-effect-window` | Carte dans le groupe | Marque la carte comme une fenêtre sur la scène. |

Core insère `[data-sf-effect-layer]` comme premier enfant de la région. Il donne des régions positionnées statiquement `position: relative` et toutes les régions d'effet `isolation: isolate` pour garder le calque derrière le contenu. La région expose l'état de placement à travers ces attributs:

| Attribut | Valeurs |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | Raison pour un effet caché ou refusé. Présent uniquement dans les états `hidden` et `refused`. |

:::example {id="guide/background-effects/declarative" label="Placer un effet de catalogue dans le balisage"}
:::

### Mode thème

Définissez le mode thème d'un placement à `auto` pour suivre la page, `dark` pour demander Dark ou `light` pour demander de la lumière. Core résout l'effet dans cet ordre :

1. Utiliser l'effet lui-même s'il soutient le système demandé.
2. Utilisez sa paire si la paire supporte ce schéma.
3. Dans le mode `auto`, un effet à schéma unique maintient son schéma. Un effet foncé reste foncé sur une page lumineuse, et un effet foncé reste l'éclairage sur une page foncée. La région prend la classe du schéma dessiné.
4. Si aucun des deux effets ne supporte un mode fixe, masquer l'effet. La région prend la classe de thème demandée et montre sa surface ordinaire.

Dans le mode `auto`, le placement suit la classe de thème sur `<html>`, l'événement `sf-theme-change`, et `prefers-color-scheme`. Lorsque le même effet peut dessiner le nouveau schéma, il reçoit `update` sans remontage. Utilisez `allowedModes` pour offrir uniquement des modes fixes que l'effet ou sa paire supporte.

| Raison de la cachette | État |
|:---|:---|
| `mode-not-drawable` | Ni l'effet ni sa paire ne supporte le mode fixe. |
| `foreign-pair-needs-sandbox` | La paire requise utilise une URL externe, et les effets externes sont désactivés (`foreign: 'refuse'`) ou son module a été fourni en dehors de `loadEffect`. |
| `pair-refused` | Le chargement de la paire a été refusé. |
| `pair-not-loaded` | Le placement a besoin d'une paire mais n'a reçu aucun, un manifeste invalide, ou un autre manifeste d'effet. |
| `pair-without-windows` | Le mode fenêtre a besoin d'une paire qui ne déclare pas `windows`. |
| `unknown-theme-mode` | Le mode n'est pas `auto`, `dark`, ou `light`. |

:::example {id="guide/background-effects/theme-modes" label="Effets sombres, lumineux et cachés"}
:::

### Mode fenêtre

Le mode fenêtre dessine une scène dans un calque de la taille du groupe. La scène est visible uniquement par les cartes marquées et continue à travers les écarts entre elles. Core reconstruit le masque de fenêtre lorsque le groupe redimensionne ou défile, ou lorsque les cartes sont ajoutées, enlevées ou marquées comme fenêtres. Seuls les fenêtres reçoivent le thème d'effet. Ils ne dessinent pas leur propre arrière-plan. D'autres cartes gardent le thème de page. L'effet doit déclarer `capabilities: ["windows"]`. Sinon, le placement entre dans l'état `refused` avec `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="Une scène à travers deux cartes"}
:::

## Ajouter un effet à partir de JavaScript

`SF.Effects` est disponible dès que `core.js` exécute :

| Membre | Comportement |
|:---|:---|
| `checkEffectManifest(manifest)` | Validé le manifeste et renvoie une liste de problèmes. Une liste vide indique le succès. |
| `checkSetting(setting, value)` | Valide une valeur et renvoie `{ok, value}`. |
| `effectSettings(manifest, stored)` | Résolve chaque clé manifeste active à une valeur valide stockée ou à sa valeur par défaut. Omet les paramètres dont les conditions sont fausses. Retourne `{settings, invalid}`, où `invalid` liste les clés dont les valeurs ont été supprimées. |
| `effectSchemes(manifest)` | Renvoie les thèmes pris en charge. En l’absence de `schemes`, la valeur par défaut est `['dark', 'light']`. |
| `pairIsForeign(manifest)` | Retourne `true` pour une paire basée sur URL. |
| `pageScheme(document?)` | Retourne `'dark'` ou `'light'` de la classe de thème sur `<html>`, retomber sur la préférence du système. |
| `allowedModes(manifest, {pair?, foreign?})` | Retourne `'auto'` et tous les modes fixes que l'effet ou la paire peut dessiner. Si connu, passer le manifeste de la paire sous le nom de `pair`. Les paires externes comptent en mode sandbox et sont exclus sous `foreign: 'refuse'`. |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | Retourne `{effect: 'self' \| 'pair', scheme}` ou `{hidden: true, reason}`. Lorsque vous utilisez la paire, le résultat inclut `pair` et, pour une paire basée sur URL, `sandboxed: true`. |
| `mountEffect(host, options)` | Montage un module chargé. Le passage de `themeMode` crée un placement qui résout son thème. |
| `mountWindows(group, options)` | Montage un module chargé en mode fenêtre. |
| `loadEffect(reference, {catalogue?, foreign?})` | Charge un effet de catalogue avec vérification de l'intégrité ou prépare un effet externe pour un cadre sandboxed. |
| `placeEffect(element, options)` | Charge et place un effet dans une région ou derrière les fenêtres d'un groupe. |
| `foreignMode(value?)` | Retourne `'sandbox'` ou `'refuse'`. Sans argument, lit `SF_BOOT_CONFIG.effects.foreign`. |
| `SANDBOX_RUNNER_SHA256` | Base64 SHA-256 digest du script de core runner pour la politique `script-src` de la page |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`, les champs à inclure lors de l'écriture d'un manifeste `effect.json` |
| `EFFECT_SCHEMA` | Label de format `simai.effect.v1`, supporté jusqu'au 1er décembre 2026. Utilisez `EFFECT_FORMAT` pour de nouveaux manifestes. |

### `loadEffect` et `placeEffect`

`loadEffect(reference, {catalogue, foreign})` accepte un ID de catalogue ou une URL `effect.json`. Les défauts proviennent de `SF_BOOT_CONFIG.effects.catalogue` et `SF_BOOT_CONFIG.effects.foreign`. La promesse se résolve à `{id, url, manifest, module, styles, sandboxed}`. Pour un effet de catalogue, `sandboxed` est `false`. Pour un effet externe, il est `true`, et le module ne s'exécute que dans le framework. Rejet produit une erreur avec un champ `reason` :

| `reason` | Cause |
|:---|:---|
| `integrity` | Le résumé d'un fichier diffère de l'index. Voir `detail.file` pour le nom du fichier. |
| `foreign-effect-needs-sandbox` | L'URL est en dehors du catalogue épinglé et `foreign: 'refuse'` est configuré. |
| `invalid-reference` | L'URL externe n'est ni HTTPS ni même-origine, ou son chemin ne se termine pas dans `/effect.json`. |
| `no-catalogue` | Aucun catalogue n'est configuré. |
| `not-in-catalogue` | L'effet est absent de l'index. |
| `file-not-in-index` | L'entrée index de l'effet omet le fichier. |
| `invalid-index` | L'index est illisible ou a un format invalide. |
| `invalid-manifest` | La validation manifeste a échoué. |
| `manifest-mismatch` | Le manifeste `id` diffère de l'entrée d'index. |
| `fetch-failed` | Un fichier n'a pas été chargé. |
| `module-failed` | Le module a échoué à exécuter ou ne pas exporter `mount`. |
| `no-integrity-check` | La page est en dehors d'un contexte sécurisé et `crypto.subtle` n'est pas disponible. |
| `no-effect` | La référence d'effet est vide. |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` charge l'effet et sa paire, vérifie les ID de catalogue par rapport à l'index et prépare les effets externes basés sur URL pour un cadre. Il dessine un calque sous le contenu de la région. Définissez `windows` à `true` ou un sélecteur de fenêtre pour dessiner derrière les fenêtres d'un groupe. Il retourne un placement avec un champ `sandboxed`, ou `null` au refus. Une région refusée reçoit `data-sf-effect-state="refused"` et un `data-sf-effect-reason` avec la raison de `loadEffect`. Le mode fenêtre refuse un effet sans `capabilities: ["windows"]` avec `windows-not-declared`.

Si une paire ne se charge pas, Core émet `sf-effect-refused` pour la paire. La raison est l'erreur de charge, `pair-of-foreign-effect` si un effet externe nomme un ID de catalogue comme sa paire, ou `pair-failed` si l'échec n'a pas de raison. Core place toujours l'effet original. Si un mode ultérieur nécessite la paire manquante, le placement reste caché pour la raison listée sous [Mode thème](#mode-thème).

:::example {id="guide/background-effects/catalogue" label="Vérifier l'index avec loadEffet et placeEffet"}
:::

### `mountEffect` et `mountWindows`

Utilisez `mountEffect` ou `mountWindows` pour un effet de produit intégré dont le module a déjà chargé et vérifié.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| Véhicule `mountEffect` | Comportement |
|:---|:---|
| Sans `themeMode` | Dessins dans `scheme` si supporté, sinon dans le schéma de la maison. Appelez `update(settings, {scheme})` pour modifier les paramètres et le schéma. |
| Avec `themeMode` | Le placement résout l'effet et le schéma du mode thème. Fournissez une paire de catalogue chargée comme `pair: {manifest, module}`. L'élément `area` reçoit la classe de thème et par défaut `host`. Appelez `update(settings, {themeMode})` pour modifier les paramètres et le mode. |

En plus de `update`, `pause`, `resume`, et `destroy`, le placement expose `effect` (`'self'`, `'pair'`, ou `null` lorsque caché ), `resolution` (le résultat de `resolveTheme`), `scheme` (le schéma dessiné ou `null`), et `themeMode`. Le champ `sandboxed` est `true` tandis que l'effet dessiné fonctionne dans un cadre. Appeler `destroy` restaure les classes de thèmes originales de la région. Puisque `mountEffect` exécute le module fourni sur la page, utilisez `loadEffect` ou `placeEffect` pour le code externe. Une paire basée sur URL doit fonctionner dans le framework préparé par `loadEffect(url)`. Si fourni d'une autre manière, son module ne s'exécute pas et le placement reste caché avec `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` se dessine derrière les fenêtres du groupe. Le sélecteur `windows` par défaut est `[data-sf-effect-window]` et `themeMode` par défaut est `auto`. Appelez `refresh()` pour reconstruire le masque lorsque vous utilisez un sélecteur personnalisé dont les correspondances changent, par exemple lorsque vous changez une classe. Si le manifeste omet `capabilities: ["windows"]`, `mountWindows` lance un `TypeError`.

`mountEffect` lance un `TypeError` si le manifeste est invalide ou si le module n'exporte pas `mount`. Chaque montage :

- Applique `aria-hidden="true"`, `pointer-events: none`, et `data-sf-effect` avec le nom d'effet à l'élément de dessin. C'est `host` pour un montage direct ou la couche d'effet pour les placements de marquage et `placeEffect`. Le fond décoratif reste en dehors de l'arbre d'accessibilité et ne intercepte pas l'entrée par défaut.
- Passe les paramètres dans `effectSettings` et utilise la valeur par défaut pour les valeurs invalides ou manquantes.
- Appelle `pause()` lorsque l'onglet est caché ou que la région est hors écran, et `resume()` quand il devient visible à nouveau.
- Remonte l'effet lorsque la préférence de mouvement réduit de l'utilisateur change, de sorte que le passage au mouvement réduit affiche immédiatement un cadre fixe.
- Efface l'élément et supprime ses auditeurs sur `destroy()`. Les méthodes du cycle de vie supportent des appels répétés dans n'importe quel ordre.

### Événements

| Événement | Quand il s'enflamme | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | Le chargement a été refusé, ou le placement est caché à cause d'une paire externe ou refusé. Les bulles d'événement de la région, et Core enregistre un avertissement. | `{effect, reason, …}` |
| `sf-effect-error` | Une méthode du cycle de vie (`update`, `pause`, `resume` ou `destroy`) a déclenché une erreur, ou le montage d’un effet déclaré dans le balisage a échoué (`phase: 'mount'`). L’événement remonte dans le DOM. | `{effect, phase, message}`, plus `sandboxed: true` pour un effet dans un cadre |

Pour un effet dans un cadre, `phase` est `module` si le module a échoué ou n'a pas pu exporter `mount`. C'est `mount` ou le nom de la méthode si cet appel a été lancé, ou `sandbox` si Core a supprimé le framework après qu'il a navigué loin.

Le produit gère les erreurs de montage et affiche son effet par défaut comme un repli. Core exécute des effets que le produit n'a pas fourni et vérifié seulement dans un [cadre sandboxé](#effets-externes-dans-un-cadre-sablé).

## Trousse d'essai

Avant de l'inscrire, lancez `scripts/effect-kit.mjs` depuis la source de framework (`simai/ui-source` lors de la révision de la version). Le script nécessite Node.js et Playwright avec Chromium installé. Passez le répertoire d'effet (contenant `effect.json` et ses fichiers référencés) et la racine de construction de framework produite par [`sf-build framework --out`](/fr/guide/introduction/structure/). Le kit charge `core/core/js/core.js` depuis cette racine. Vous pouvez également fournir un répertoire dans lequel `core/core` pointe à `distr/core` depuis la version correspondante de `ui`.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

Le script imprime `ok` ou `FAIL` et les détails de chaque vérification. Il sort avec le code 1 si une vérification échoue. Chaque effet doit passer ces onze vérifications:

| Vérifier | Ce qu'il vérifie |
|:---|:---|
| `manifest` | Le manifeste passe `checkEffectManifest`. S'il échoue, les vérifications restantes ne sont pas exécutées. |
| `defaults` | Chaque paramètre a une valeur par défaut valide. |
| `mounts` | `mount()` dessine à l'intérieur de la région et renvoie `update`, `pause`, `resume`, et `destroy`. |
| `no-network` | L'effet ne demande que ses propres dossiers. |
| `still-motion` | Avec le mouvement réduit activé, l'effet dessine puis arrête de demander des cadres. |
| `hidden-tab` | L'effet ne demande pas de cadre pendant que l'onglet est caché. |
| `pixel-ratio` | Les dimensions de la zone de travail ne dépassent pas deux fois celles de la région. |
| `update` | Le changement de paramètres avec `update()` préserve les nœuds de la région sans remontée. |
| `cleanup` | Après `destroy()`, la région est vide et il n'y a pas de requêtes de frame. |
| `remount` | L'effet peut être monté à nouveau après `destroy()`. |
| `accessibility` | La région décorative est en dehors de l'arbre d'accessibilité et ignore les entrées de pointeur. |

Les contrôles supplémentaires dépendent du manifeste:

| Vérifier | Ce qu'il vérifie |
|:---|:---|
| `scheme-<scheme>` | Pour chaque schéma déclaré, chaque cadre échantillonné dans `.theme-<scheme>` a la luminance relative moyenne attendue : inférieure à 0,18 pour l'obscurité et au moins 0,18 pour la lumière. |
| `contrast-<scheme>` | Avec les paramètres par défaut, même dans le pire des cinq cadres, `--sf-on-surface` atteint 4.5:1 et `--sf-on-surface-variant` atteint 3:1 contre au moins 95% des pixels. |
| `scheme-switch` | Un effet double schéma passe par `update(settings, {scheme})` sans montage, et le framework passe de sombre à lumière ou vice versa. |
| `windows` | Une seule scène s'étend sur le groupe derrière trois fenêtres masquées. Rien n'est visible à l'extérieur, y compris après que le groupe se rétrécisse. |
| `pair` | Une paire basée sur URL est marquée pour l'exécution de sandbox uniquement et ne s'exécute jamais sur la page. Un ID de catalogue est résolu dans le catalogue et vérifié par rapport à son index. |

Passez `--sandbox` pour tester l'effet comme un effet externe aussi bien:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Vérifier | Ce qu'il vérifie |
|:---|:---|
| `sandbox` | Chargement à partir de son URL `effect.json`, l'effet fonctionne dans un cadre sandboxed (`sandboxed`), monte sans erreur, dessine à l'intérieur de la région, et laisse la région vide après `destroy()`. |

Les sources incluent des jeux d’essai. `tests/fixtures/effect-sample` réussit tous les contrôles. `tests/fixtures/effect-schemes` prend en charge les deux thèmes et le mode fenêtres. `tests/fixtures/effect-bad` effectue des requêtes réseau, continue l’animation malgré la préférence de mouvement réduit ou dans un onglet masqué et demande encore des images après `destroy`. Il échoue aux contrôles `no-network`, `still-motion`, `hidden-tab` et `cleanup`.

## Prescriptions standard

La norme `simai.effect` 1.5.0 comporte vingt exigences obligatoires.

| Exigence | Comportement |
|:---|:---|
| `manifest-describes-everything` | Le manifeste décrit le nom, la version, label, module, styles, aperçu, surfaces, schémas, paires, capacités, paramètres et besoins de l'effet. Le produit liste et configure l'effet sans exécuter son code. Il génère le formulaire à partir du manifeste en utilisant sa propre vue d'enregistrement. |
| `settings-are-typed-and-bounded` | Chaque paramètre déclare une clé, un type, une étiquette et une valeur par défaut. Les nombres déclarent les limites, les chaînes déclarent les limites de longueur, les options de liste de choix et les paramètres de fichiers décrivent les types de fichiers du site. Une condition `when` nomme un autre paramètre et ses valeurs valides. Les conditions doivent être acycliques. |
| `values-checked-before-use` | Validez les valeurs stockées avant de les enregistrer ou de les transmettre à l’effet. Utilisez les valeurs par défaut si une valeur manque ou est invalide. Ignorez les réglages dont la condition est fausse. |
| `one-module-one-mount` | Le module exporte `mount(host, settings, context)` et renvoie `update`, `pause`, `resume`, et `destroy`. Les nouveaux paramètres et changements de schéma passent par `update(settings, context)` sans remontage. |
| `draws-in-its-host-only` | Ne dessinez que dans l'hôte à un rapport de pixels au maximum 2. Laissez le reste de la page seul. |
| `no-network` | L'effet ne fait pas de demandes réseau. Les fichiers disponibles sont ses propres actifs et les fichiers de site référencés par ses paramètres. |
| `reduced-motion-still` | Afficher un cadre fixe pour un mouvement réduit. Répondre immédiatement lorsque l'utilisateur permet la préférence. |
| `hidden-tab-idle` | Dans un onglet caché, arrêtez de dessiner et de demander des cadres. |
| `not-in-the-way` | La couche décorative se trouve sous les commandes. Elle est exclue de l’arbre d’accessibilité et ignore par défaut les actions du pointeur. Un effet intégré à la page avec `interactive: true` peut les recevoir dans les zones découvertes, mais ne prend pas le focus et reste exclu de l’ordre de tabulation. Un effet externe isolé dans un cadre ne les reçoit jamais. Un clic droit sur le fond peut ouvrir un menu indiquant le nom, la version, l’auteur et le site de l’effet, avec une commande de pause. |
| `clean-destroy` | Supprimer les nœuds, les requêtes de cadre, les observateurs et les auditeurs sur `destroy`. L'effet doit supporter le montage à nouveau. |
| `schemes-and-pair-declared` | Déclarez les schémas soutenus, le schéma d'origine d'abord. Concevez chacun pour son propre arrière-plan. Omettre le champ indique le soutien pour les deux. Un effet de schéma unique peut nommer une paire pour l'autre schéma. |
| `theme-follows-the-placement` | Résolvez `auto`, `dark`, ou `light` en utilisant l'effet d'abord, puis sa paire. En mode automatique, un effet à schéma unique peut garder son propre schéma sur une page du thème opposé. Pour un mode fixe non supporté, montrez la surface ordinaire. Offrez uniquement des modes fixes traçables dans l'éditeur. |
| `area-takes-the-drawn-theme` | Appliquer la classe du schéma dessiné à la région. Dans les paramètres par défaut, le texte primaire doit atteindre 4.5:1 et le texte secondaire grand au moins 3:1. |
| `drawn-with-palette-tones` | Sélectionnez les tons de palette pour chaque schéma et utilisez-les pour dessiner l'effet. |
| `windows-are-mask-safe` | Un effet avec `windows` dessine une scène continue dans le groupe de cartes sans dépendre du contenu caché par le masque. Seuls les fenêtres prennent le thème de l'effet. |
| `failure-falls-back` | Si l'effet ne se monte pas ou ne se bloque pas, signalez l'erreur (`sf-effect-error`) et montrez l'effet de repli du produit. |
| `foreign-effects-sandboxed` | Exécutez les effets externes uniquement dans un cadre dépourvu de `allow-same-origin` et soumis à une politique de sécurité du contenu restrictive. Transmettez les réglages par messages. |
| `pair-under-the-same-trust` | Appliquez les mêmes règles de confiance à la paire. Vérifiez les identifiants de catalogue contre l'index. Exécutez les URL externes uniquement dans un cadre sandboxed et refusez-les lorsque le sandboxing n'est pas disponible. |
| `installed-effects-checked` | Avant l'installation, vérifiez les fichiers autorisés, les tailles, le manifeste et le digest de chaque fichier. Installez l'effet désactivé jusqu'à ce qu'un utilisateur l'active. |
| `kit-before-listing` | Avant de lister un effet, lancez le kit d'essai, y compris les vérifications applicables pour les schémas, le contraste, les changements de schéma, le mode fenêtre et la confiance d'effet apparié. |

La norme s'appuie sur le [les règles d'interaction des composants](/fr/guide/standards/interaction-rules/) pour l'isolement de mouvement et d'échec. Revoir les exigences manuellement. Le kit mesure le comportement qui peut être vérifié dans un navigateur.

## Voir aussi

- [Carte des normes](/fr/guide/standards/map/) énumère les normes connexes et leurs copies lisibles par machine.
- [Règles d'interaction des composants](/fr/guide/standards/interaction-rules/) couvre l'isolement réduit de mouvement et de défaillance.
- [Thèmes](/fr/guide/colour/themes/) décrit `theme-dark`, `theme-light`, et les régions avec leur propre thème.
- [Couleurs primitives et palettes](/fr/guide/colour/palettes/) décrit les tonalités utilisées pour dessiner un effet.
- [Motion](/fr/guide/size-and-type/motion/) explique la préférence de mouvement réduit du système.
- [Construire le paquet de framework avec `sf-build`](/fr/guide/introduction/structure/) explique comment préparer une construction de cadre pour le kit d'essai.
