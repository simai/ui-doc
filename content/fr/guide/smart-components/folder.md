---
title: "Répertoire et manifeste d’un composant"
description: "Découvrez où créer un composant Smart, quels fichiers écrire, comment enregistrer son manifeste et comment la construction détecte les changements du contrat."
---

# Répertoire et manifeste d’un composant

Cette page précise où développer un composant, comment organiser son répertoire, quels fichiers la construction génère et quels noms sont réservés. Elle présente également un manifeste `component.json` complet, son format de stockage et le suivi des changements d’interface pendant la construction.

## Où développer des composants

Chaque couche ne dépend que des couches en dessous.

:::diagram {engine=mermaid title="Les produits utilisent des ensembles de composants et SIMAI Framework. Les ensembles dépendent du framework. Les flèches pointent vers les dépendances."}
flowchart TB
    products["Produits et applications de référence"]
    partners["Paquets partenaires et paquets de projet"]
    sets["Ensembles de composants : view, chat, mail, editor, effects, chart, pro"]
    framework["Éléments de base de SIMAI Framework"]
    products -->|utilisent| sets
    products -->|utilisent| framework
    partners -->|dépendent de| sets
    sets -->|dépendent de| framework
:::

Les produits incluent Larena, les solutions Bitrix, le courrier et le chat. Les applications de référence sont ui-admin et ui-chat. SIMAI Framework utilise la licence Apache-2.0.

- SIMAI développe les composants de SIMAI Framework et de ses [ensembles de composants](/fr/sets/) (view, chat, mail, editor, effects, chart et pro). Le préfixe `sf-` est réservé à ces composants.
- Les produits et les applications de référence utilisent les ensembles existants. Si un composant est manquant, ajoutez-le à un ensemble. Ajoutez des composants fondamentaux à SIMAI Framework .
- Les produits décrivent les écrans comme **ensembles** de composants. Un écran qui mérite une réutilisation se déplace dans un ensemble comme composant avec sa propre étiquette.
- Les ensembles dépendent de SIMAI Framework . Le framework n'a aucune dépendance sur les couches supérieures.
- Les partenaires et les projets clients peuvent publier des paquets de composants sous leurs propres préfixes. Ces paquets peuvent dépendre du cadre ou de ses ensembles. Voir [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/).

## Répertoire des composants

Chaque composant occupe un répertoire nommé d'après son tag sans le préfixe. Par exemple, `sf-button` vit dans `button/`. Selon la norme 1.4, les auteurs maintiennent **cinq fichiers** et la construction génère le reste.

:::diagram {engine=mermaid title="Version 1.4 répertoire des composants avec cinq entrées entretenues par l'auteur et les fichiers générés par la construction"}
flowchart LR
    subgraph authored["Fichiers gérés par l’auteur"]
        direction TB
        manifest["component.json — contrat"]
        examples["examples.json — exemples"]
        code["index.js et js — implémentation"]
        words["lang — chaînes par langue"]
        text["docs.md — documentation"]
    end
    build(["Construction"])
    subgraph generated["Fichiers produits par la construction"]
        direction TB
        rule["rule.js et aliases.json"]
        registry["smart.manifest.json et meta.mjs"]
        studio["studio.fixture.json et studio.scenario.json"]
        probe["probe.json"]
        snapshots["static — first-paint snapshots"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**Fichiers conservés par l'auteur**

| Fichier | Sommaire |
|:---|:---|
| `component.json` | Le manifeste est la source de vérité pour le contrat. Il déclare également les dépendances Loader (`relations`), les alias pour les anciens noms (`aliases`), la règle Loader (`x-rule`) et les informations actuellement spécifiques au registre (`x-registry`). |
| `examples.json` | Exemples dans le formulaire `{"examples": […]}`, un exemple Studio (`studio`) et la page de conformité (`pages`). |
| `index.js` et `js/` | Comportement des éléments et modèles. |
| `lang/<language>.json` | Chaînes orientées vers l'utilisateur, un fichier par langue. |
| `docs.md` | Documentation en une seule langue. |

Ajoutez un répertoire `scss/` si le composant a besoin de styles au-delà des classes de framework et des jetons. Écrivez `skeleton.html` uniquement lorsque le snapshot produit un squelette incorrect. Actuellement, seul `sf-profile-picker` en a besoin.

**Fichiers générés**

| Fichier | Source | Consommateur ou objet |
|:---|:---|:---|
| `rule.js` | `relations` et `x-rule` | Loader |
| `aliases.json` | `aliases` | Alias datés pour les anciens noms |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | Le registre utilisé par ce site de référence, le catalogue Studio, et les suggestions ui-vscode |
| `meta.mjs` | Paramètres et leurs chaînes localisées | Description des attributs dans Studio |
| `studio.fixture.json`, `studio.scenario.json` | L'exemple `studio` | Studio |
| `probe.json` | La page de conformité `pages` | Sonde de conformité du navigateur |
| `static/<template>/<example>.html`, `static/sheets.json` | Exemples capturés dans un navigateur | Apparence initiale. Voir [Premier affichage](/fr/guide/smart-components/first-paint/#snapshots-de-la-durée-de-construction). |

- Les fichiers générés vivent actuellement dans le répertoire des composants et sont engagés à côté de leurs sources. Effectuez des changements dans les sources. La vérification de compilation compare chaque fichier généré avec la sortie attendue et rejette les différences.
- Exécutez `scripts/generate-component-files.mjs` dans le fichier simai/ui-source. Utilisez `--check` pour comparer, `--write` pour écrire et `--package` pour traiter les répertoires dans un paquet.
- Quand l'apparence change, une commande régénère les instantanés de premier affichage. Voir [Lignes directrices pour l'élaboration](/fr/guide/smart-components/authors/).

Un assemblage a également des fichiers de mise en page `layout.<name>.html` et une section `rules` dans son manifeste.

La page de documentation d’un composant commence par `docs.md`, puis affiche la référence générée et les exemples. Tous les textes rédigés par l’auteur se trouvent dans `docs.md`.

Le répertoire ne contient aucun fichier dont le seul but est d'importer d'autres fichiers comme point d'entrée.

**Pourquoi cinq fichiers ?** Les contrats du référentiel, de Studio et de la sonde étaient maintenus séparément et pouvaient diverger de `component.json`. Dans la version 1.3 du registre, il manquait l’événement `press` de `sf-button`, six événements de la version 2.0 de `sf-tree` et treize réglages de liste de `sf-view-table`. Ces omissions se retrouvaient dans le référentiel du site, le catalogue de Studio et les suggestions de l’éditeur. La norme 1.4 produit désormais les trois à partir d’une source commune. Pour `sf-button`, les auteurs maintiennent cinq fichiers de contrat totalisant 1 189 lignes, contre douze fichiers et 1 728 lignes auparavant. Pour `sf-tree`, le nombre de fichiers est passé de onze à cinq.

**Format actuel des composants.** Tous les composants Smart SIMAI Framework utilisent le format 1.4 et reproduisent leurs fichiers générés par octet. Déplacer le balisage vers `template.html` reste un objectif. La plupart des composants rendent toujours le balisage en JavaScript (`js/templates/`). Un snapshot capture la sortie de l'élément en direct, donc déplacer le même balisage dans un gabarit préserve le snapshot et ne nécessite pas de migration de premier affichage séparée.

## Noms réservés

Les noms suivants sont réservés aux paramètres, valeurs, événements, actions, clés de données et rôles :

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside`, et `data`.
- Membres de l'interface de base tels que `template`, `focus`, et `blur`.
- Noms commençant par `_` ou `sf`.
- Noms dont la forme de camel correspond à une propriété de `HTMLElement.prototype` ou de ses ancêtres, y compris `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style`, et `dataset`.

La restriction prototype vient de collisions réelles. Un réglage `id` a pris le contrôle de l'identificateur DOM, en attribuant au getter `children` a lancé une erreur, et `role` est devenu un attribut ARIA. La validation manifeste lit les propriétés directement du prototype du navigateur.

**Les attributs ARIA appartiennent à l'hôte.** La base lit `aria-*` et `role` pour déterminer le nom accessible et les transmet à l'élément qui porte le rôle. Le manifeste les laisse hors de ses paramètres. D'autres noms de prototype trouvés dans les manifestes expédiés (`title`, `prefix`, `blur`, `spellcheck`) sont renommés avec des alias datés.

`state` est disponible comme terme de vocabulaire pour l'état des données. L'exécution utilise des champs privés (`#fields`) en interne et expose uniquement l'interface de base.

## Conventions relatives au nom

| Contexte | Affaire | Exemple |
|:---|:---|:---|
| Manifeste, attributs, clés de données, règles | kébab-case | `has-more`, `only-active` |
| Propriétés JavaScript | Cas de chameau | `hasMore` |
| Champs `detail` de l'événement | CamelCase sur l'élément, kebab-case dans le manifeste | `inheritedValue` / `inherited-value` |

L'auteur écrit une forme et la construction tire l'autre.

## Manifeste complet

Ce manifeste de commutation vient de la norme. Le `sf-switch` expédié est la version 1.3.4 et expose huit variables CSS. L'exemple spécifie la famille, les sources de noms accessibles, l'action pour chaque clé, et une variable CSS publique. Un composant réel expose habituellement cinq à dix.

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "What the person sees, the inherited state included"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| Champs | Objet | Détails |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | Identité, famille, paquet et version d'interface | [Noms et vocabulaire commun](/fr/guide/smart-components/names/), [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/) |
| `traits`, `implements` | Traits partagés et interfaces que le composant implémente | [Champs de formulaire](/fr/guide/smart-components/forms/), [Emplacements](/fr/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | Interface des composants | [Modèle de composant](/fr/guide/smart-components/model/) |
| `form`, `validity` | Comment le composant participe dans une forme | [Champs de formulaire](/fr/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | Markup, squelette et styles | [Balisage et modèles](/fr/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Les dépendances Loader, les anciens noms, la règle Loader et les informations spécifiques au registre. La compilation utilise ces données pour générer `rule.js`, `aliases.json`, et `smart.manifest.json`. | Voir les fichiers ci-dessus et [Noms et vocabulaire commun](/fr/guide/smart-components/names/). |
| `examples`, `docs`, `lang` | Exemples, documentation et chaînes localisées | Voir ci-dessous et [Langue](/fr/guide/smart-components/language/). |
| `accessibility`, `keyboard` | Rôle, nom, actions clés, navigation par clavier dans le composant et annonces | [Accessibilité](/fr/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | États hôtes visibles et crochets de style disponibles sur la page | [Présentation](/fr/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | Effets en dehors du composant, de son port hôte et des points de connexion | [Modèle de composant](/fr/guide/smart-components/model/#effets-de-bord), [Données du serveur](/fr/guide/smart-components/data/) |

**La liste des champs de premier niveau est fermée.** Leur ordre canonique est le suivant : `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- Seuls les assemblages ont `keys`, `roles`, `rules`, et `layouts`. Le champ `keys` décrit toujours les données d'assemblage. Le comportement du clavier va dans `keyboard`.
- Le format de répertoire 1.4 ajoute `relations` et `aliases` au manifeste. Les versions précédentes ont conservé ces informations dans `rule.js` et `aliases.json`.
- Un champ non listé cause une erreur à moins qu'il ne commence par `x-`. Les outils possèdent ces champs. Par exemple, `x-studio` stocke les coordonnées de toile, et la compilation lit `x-rule` et `x-registry`. Ces champs sont conservés sans validation et ignorés à l'exécution.
- Tout objet peut contenir `$comment`.

Le commutateur n'a pas d'action `set-checked`. L'écriture du réglage `checked` a le même effet.

## Format du fichier manifeste

Les outils de l'IA, Studio et les personnes écrivent tous des manifestes. La norme définit comment ils enregistrent un fichier.

- Utilisez UTF-8 JSON avec des terminaisons de ligne LF, aucun signe de commande d'octets et une dernière nouvelle ligne.
- **Nouveaux fichiers** utilisent le format canonique. Indiquez par deux espaces et ordrez des champs de niveau supérieur comme listé ci-dessus. Préservez l'ordre de l'auteur dans `settings`, `values`, `events`, `actions`, `keys`, et `roles`. Écrivez `rules` dans l'ordre de liste. Deux outils devraient produire des octets identiques pour le même manifeste.
- Les **fichiers existants** conservent chaque octet inchangé, y compris les espaces, les formats numériques comme `0.50` et les séquences d’échappement. N’écrivez que les parties modifiées en respectant l’indentation autour d’elles. Ouvrir puis enregistrer un fichier sans modification laisse ses octets intacts.
- **Conservez l’ordre des règles.** Insérez une nouvelle règle à la position choisie par l’auteur parmi les règles du même événement. Identifiez les règles par `id`, indépendamment de leur position dans la liste.
- **Rejeter les clés objet dupliqué.** Vérifier si le texte source est dupliqué parce que `JSON.parse` ne conserve que la dernière valeur silencieusement.

L'analyse et la résérialisation peuvent réécrire des centaines de lignes même lorsqu'un utilisateur enregistre sans modifier. Un sauvegarde par octet-conservation laisse chaque ligne intacte.

## empreinte du contrat

La compilation calcule une interface **empreintes de calcul** en prenant le hash SHA-256 de la représentation canonique de `settings`, `values`, `events` et leurs champs de charge utile, `actions` et leurs paramètres, `slots`, `traits` et `implements`. Les noms et types affectent l'empreinte. Les défauts, les chaînes localisées et les exemples ne le font pas. La compilation écrit l'empreinte à côté de `version` dans l'entrée du registre.

- Le **build lockfile** enregistre la version et l'empreinte de chaque pièce utilisée pour construire un assemblage.
- **Sur charge et sur mise à jour**, l'exécution et Studio comparent l'empreinte de la partie installée avec celle du fichier de verrouillage.
  - Si elles correspondent, aucune autre action n'est nécessaire.
  - Si elles diffèrent, comparez les interfaces membre par membre et enregistrez les changements, y compris les membres ajoutés ou supprimés et les changements aux types, aux champs de charge utile ou aux paramètres.
  - Si un changement affecte un membre que l'assemblage utilise, rejetez la partie et rapportez les deux versions et la raison (`missing-setting`, `missing-event`, `carries-mismatch`, ou `major-mismatch`). Ceci couvre les liens, les déclencheurs de règles (`on`), les champs de charge utile une règle lit, et les requêtes de règles.
  - Enregistrer tout autre changement comme une note.
- Au temps de chargement, l'exécution vérifie également chaque règle des champs de déclenchement et de charge utile par rapport aux événements déclarés par la partie installée, avant le premier événement incendie.

Un rôle peut spécifier la version principale de sa partie, comme dans `"part": "sf-view-table@2"`. Si la version principale diffère, le chargement échoue avec `major-mismatch` et rapporte les deux versions. Un rôle sans version utilise celui dans le fichier de verrouillage. Voir [Rôles et liens](/fr/guide/smart-components/assemblies/#rôles-et-liens).

## Exemples et fichiers connexes

`examples.json` contient des exemples nommés avec les paramètres et les résultats attendus (`expect`). Studio, la documentation, et les tests utilisent tous ce fichier.

Un exemple d'assemblage dans `examples.json` inclut un script. Chaque étape prend l'une de ces formes :

| Étape | Fonctionnement |
|:---|:---|
| `{"fire": "<role>.<event>", "with": {…}}` | Une partie déclenche un événement. |
| `{"set": "<setting>", "to": …}` | Le parent écrit un cadre. |
| `{"act": "<action>", "with": {…}}` | Le parent demande une action. |

L'exemple `expect` contient `values`, les valeurs de l'assemblage après le script est exécuté, et `events`, les verbes émis par l'assemblage, par ordre.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

Le répertoire des composants contient les fichiers suivants à côté de `examples.json` :

| Fichier | Objet |
|:---|:---|
| `probe.json` | Sonde de conformité navigateur qui teste le composant de la même manière que les environnements de test standard. La construction le génère à partir de `pages` dans `examples.json`. |
| Réponses enregistrées de l’hôte | Pour un composant avec un port, le test rejoue ces réponses par l'adaptateur généré. |
| `baseline.json` | Des échecs connus, s'il y en a. |

Chaque entrée de `baseline.json` identifie le contrôle, l’exemple ou le cas de test et renvoie à un ticket ou à la section de la norme qui autorise cet échec. Un échec ne peut être qualifié de connu que s’il possède une référence.

## Voir aussi

- [Vérifications](/fr/guide/smart-components/quality/) décrit ce que les vérifications couvrent dans ce répertoire.
- [Balisage et modèles](/fr/guide/smart-components/markup/) couvre ce qu'il faut écrire dans `template.html`.
- [Assemblages](/fr/guide/smart-components/assemblies/) décrit les sections manifestes spécifiques aux assemblages.
- [Studio](/fr/guide/smart-components/studio/) explique comment Studio ouvre et enregistre les manifestes.
