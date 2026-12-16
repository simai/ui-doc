---
title: "Distribution et versions"
description: "Suivez le passage d’une révision source à une version du framework et identifiez les fichiers distribués ainsi que le paquet npm correspondant."
---

# Distribution et versions

Le projet charge des fichiers compilés provenant d’une même version. Cette page explique leur provenance, leur identification dans la fiche de version et les deux modes de distribution : paquet npm ou copie hébergée par le projet.

## Sources et fichiers compilés

Le développement se fait dans le dépôt `ui-source`. L’outil `ui-builder` construit la distribution à partir d’une révision précise. Il construit également les [paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) à partir de leur dossier de composants et d’une révision fixée des sources du framework.

| Dépôt | Contenu | Dossier de distribution |
|:---|:---|:---|
| `ui` (framework) | Core, tokens, utilitaires, composants à base de classes, composants intelligents, chargeur et règles de chargement | `distr/` |

Le dépôt `ui` est **généré**. Corrigez les sources puis recompilez. Toute modification apportée directement à `distr/` dans un projet sera écrasée par la prochaine mise à jour.

Le projet peut servir le CSS, le JavaScript, les polices et le JSON compilés depuis un serveur statique ou un CDN, sans installer l’outil de compilation. Dans la distribution complète, chaque script ou feuille de style de module existe en version minifiée (`<name>.min.css`, `<name>.min.js`), utilisée par défaut, et en version lisible pour le débogage. Voir les [fichiers minifiés](/fr/guide/connection/loader/#fichiers-minifiés). Dans `ui`, chaque fichier est également fourni en `.gz` pour les serveurs prenant en charge les ressources précompressées. Le [paquet npm](#paquet-npm), plus léger, omet les copies gzip et les versions lisibles des modules d’utilitaires et de composants.

## Version et fiche de version

Les composants intelligents utilisent les styles des composants à base de classes et dépendent de la classe de base de Core. Voir [Dossier du composant et manifeste](/fr/guide/smart-components/folder/). La distribution entière est donc testée et publiée en une seule **version**. Fixez cette version pour Core et les composants intelligents.

Une version correspond à un commit de compilation dans `ui`. Son identifiant reprend les douze premiers caractères du commit :

| Élément | Valeur pour la version `ui-87018fb0417e` |
|:---|:---|
| Identifiant de version | `ui-87018fb0417e` |
| Commit complet de `ui` pour héberger la distribution ou fixer la version dans le projet | `87018fb0417e44798c45131c1a679827e6b441eb` |
| Version du paquet npm `@simai-studio/ui` pour les URL du CDN | `5.20261213.2224` |
| Commit de `ui-source` pour le fichier `framework.lock.json` du paquet | `39688984276b8cce34ef32fbf382f658c6909503` |
| Commit de `ui-builder` | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| Fiche de version | `contracts/releases/ui-87018fb0417e.lock.json` dans `ui`, ajoutée au commit `27bb15097d45e54650b6782e134a3e1c380eafb2` |
| Paquet produit `pro` compilé pour cette version | `simai/ui-pro` au commit `cfaab360bb397013e3eadec139b60b9d9b9f14e4`. Voir [Paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits). |

**Pour une copie hébergée par vos soins, utilisez le commit complet. Pour un CDN, utilisez la version npm.** Les versions n’ont pas de tag Git : la fiche affecte `null` à `tag`. Une référence telle que `simai/ui@ui-87018fb0417e` n’existe donc pas. Voir le [paquet npm](#paquet-npm).

Pour chaque version, `ui/contracts/releases/` contient une **fiche de version** nommée `ui-<revision>.lock.json`, conforme à `contracts/schema/framework-release-lock.v2.schema.json`. Elle indique la révision de publication, le dernier commit ayant modifié chaque partie de la distribution (`distr` et `distr/smart`), les révisions des sources et de l’outil de compilation, ainsi que les empreintes des archives. Elle permet de vérifier que les fichiers servis correspondent à la version testée.

**Lisez la fiche depuis la branche `main` actuelle de `ui`.** Elle est ajoutée dans un commit distinct après la compilation. Le commit de compilation ne contient donc pas encore `contracts/releases/ui-<revision>.lock.json`. La branche contient aussi les fiches des versions précédentes.

**Ordre des versions.** La fiche ne contient pas de date et les empreintes des identifiants ne sont pas chronologiques. Pour voir les versions de la plus récente à la plus ancienne, listez les commits qui ont ajouté les fiches :

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Consultez les champs suivants :

| Champ | Signification |
|:---|:---|
| `compatibility_id` | Identifiant de version, `ui-<revision>` |
| `runtime_sources.core.commit` | Commit complet de `ui`. Utilisez-le pour une copie auto-hébergée. Son horodatage détermine la version npm. |
| `runtime_sources.core.tag` | `null` pour une version sans tag |
| `runtime_sources.core.runtime_tree` | Identifiant de l’arbre Git de `distr/` à ce commit |
| `runtime_sources.core.archive_sha256` | Empreinte SHA-256 de `git archive --format=tar <commit> distr` |
| `runtime_sources.smart` | Informations correspondantes pour `distr/smart/` |
| `build_inputs.source.commit` | Commit complet de `ui-source` utilisé pour construire la version et fixé dans `framework.lock.json` du paquet produit. Voir [Paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits). |
| `build_inputs.builder.commit` | Commit de `ui-builder` utilisé pour compiler la version |

**Obtenir les fichiers.** Récupérez `distr/` depuis `simai/ui` au commit complet de la version, puis comparez-le à la fiche :

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# correspond à runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# correspond à runtime_sources.core.runtime_tree
```

Le fichier `VERSION` facilite la lecture du journal. Pour vérifier la compatibilité, utilisez l’identifiant de version.

**Les compilations des paquets produits** comprennent un reçu indiquant les empreintes des fichiers et la version du framework utilisée pour la compilation et les tests. Compilez le paquet avec la révision des sources de cette version. Voir les [paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits).

## Paquet npm

Chaque version est publiée sous forme de [paquet npm `@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui). jsDelivr et unpkg servent ses fichiers avec des URL qui contiennent le numéro de version.

| CDN | URL de `distr/` pour la version `ui-87018fb0417e` |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

Affectez l’URL du dossier à `window.sfPath`. La feuille de style et le script de Core se trouvent sous `core/css/core.css` et `core/js/core.js`. Voir l’[ordre de chargement](/fr/guide/connection/project-setup/#ordre-de-chargement).

**Version du paquet.** Elle dérive de l’horodatage UTC du commit de publication selon `5.<year><month><day>.<hour><minute>`. Le dernier segment ne comporte pas de zéro initial : 09:05 UTC donne `905` et 15:59 donne `1559`. Le commit identifie la version du framework. Le numéro de paquet permet de la trouver sur npm. Dans `package.json`, le champ `simai` établit la correspondance :

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**Contenu du paquet.** Le paquet contient le dossier `distr/` de la version avec deux différences par rapport au dépôt `ui`. Pour Core (`distr/core/`), il fournit les fichiers lisibles et minifiés. Pour les modules d’utilitaires, de composants et de composants intelligents, seuls les fichiers `<name>.min.css` et `<name>.min.js` sont fournis. Les copies `.gz` sont également omises. Le chargeur utilise les modules minifiés par défaut et se rabat sur eux en mode débogage lorsque les fichiers lisibles sont absents. Pour ces derniers, utilisez la distribution complète de `ui`. Voir les [fichiers minifiés](/fr/guide/connection/loader/#fichiers-minifiés). À côté de `distr/`, le fichier `package-manifest.json` indique la version, le commit, le numéro du paquet et l’empreinte SHA-256 de chaque fichier au format `sha256-…` accepté par l’attribut `integrity`.

**Vérifiez la publication d’une version avant de la demander au CDN.** jsDelivr met les réponses `404` en cache. Une URL demandée trop tôt peut continuer à renvoyer cette réponse après la publication. Consultez les versions disponibles avec `npm view @simai-studio/ui versions`.

Pour héberger vous-même les fichiers, récupérez le dossier `distr/` complet depuis `simai/ui` au commit de publication. Il comprend les modules lisibles et les copies `.gz`. Voir [CDN ou fichiers auto-hébergés](/fr/guide/connection/project-setup/#cdn-ou-fichiers-auto-hébergés).

## Associer un paquet produit à une version

Chaque paquet SIMAI Pro cible une version précise du framework. L’[index commun des paquets](https://github.com/simai/ui-pro/releases/download/package-index/releases.json) répertorie dans `by_framework` les paquets compatibles, en commençant par la version la plus récente. Sous `packages`, chaque entrée comporte un numéro lisible tel que `1.20261030.1242` pour comparer les compilations. Fixez le paquet par son identifiant `pro-<12>`.

## Fixer une version plutôt que `main` ou `latest`

La branche `main` et la référence `latest` évoluent. Un projet qui charge ses fichiers depuis `main` peut commencer à utiliser à son insu une compilation qui n’a pas été testée avec ses pages.

Fixez chaque projet à une version précise. Utilisez le commit complet pour une copie auto-hébergée et la version npm exacte pour un CDN. Le tag npm `latest` peut lui aussi changer. Si le projet utilise un paquet produit, son reçu doit désigner la même version du framework.
