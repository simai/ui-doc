---
title: "Structure du framework"
description: "Découvrez comment les sources du framework deviennent une distribution que votre projet peut charger dans une version précise."
---

# Structure du framework

Le framework comprend les dépôts sources, les distributions compilées, les versions, les paquets de composants des produits, le chargeur et la documentation. Cette page présente leur contenu et leurs liens.

## Sources et distributions

Le développement se fait dans le dépôt source. Les projets utilisent des distributions prêtes à charger.

| Dépôt | Rôle | Où intervenir |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Sources de Core, du chargeur, des utilitaires, des composants, des composants intelligents, des ports hôtes, des contrats et des tests | Modifier le framework ici |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | Construction reproductible des distributions et des paquets à partir des sources avec [`sf-build`](#construire-un-paquet-avec-sf-build) | Modifier les outils de construction ici |
| [`simai/ui`](https://github.com/simai/ui) | Distribution dans `distr/` : Core, chargeur, utilitaires, composants, composants intelligents et règles de chargement | Générée à partir des sources |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | Même version pour diffusion sur CDN, avec Core complet et modules minifiés. Voir le [paquet npm](/fr/guide/connection/delivery/#paquet-npm). | Publié depuis `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | Documentation publique | Modifier la documentation ici |

La distribution `ui` fournit tout le nécessaire pour une page. **Core** (`distr/core`) comprend les styles de base, les tokens, les thèmes, le chargeur et le socle commun des composants intelligents (`core/js/smart-base.js`). Tous les composants intelligents de la page utilisent ce socle et dépendent de Core. Les autres dossiers contiennent les utilitaires (`distr/utility`), les composants (`distr/component`), les règles (`distr/rule`) et les composants intelligents (`distr/smart`).

Générez `ui` à partir des sources. La prochaine compilation écrasera les modifications apportées directement à la distribution.

Chaque version de `ui` est également disponible sous forme de paquet npm `@simai-studio/ui`. Son numéro provient de l’horodatage du commit de publication. La fiche de version indique ce commit. Voir le [paquet npm](/fr/guide/connection/delivery/#paquet-npm).

Chaque produit maintient et distribue ses propres composants intelligents spécialisés. Voir les [paquets de composants des produits](#paquets-de-composants-des-produits).

## Version

Une **version** est une compilation de `ui` dont Core, les utilitaires, les composants et les composants intelligents ont été vérifiés ensemble. Son identifiant `ui-<revision>` reprend les 12 premiers caractères du commit de compilation de `ui`. Sa fiche est `contracts/releases/ui-<revision>.lock.json`. Cet identifiant est distinct d’un tag Git. Utilisez le commit complet de la fiche dans les URL et les références fixes du projet. Voir [Version et fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version).

Fixez la version entière. La branche `main` et le nom `latest` peuvent changer à tout moment. Voir [Distribution](/fr/guide/connection/delivery/), [Fixer une version](/fr/guide/connection/versions/) et [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).

## Paquets de composants des produits

**Chaque composant appartient au projet qui le maintient.** Le framework fournit les composants génériques. Le dépôt public `simai/ui-pro` (SIMAI Pro) regroupe des composants intelligents avancés utilisés par plusieurs produits, notamment pour l’administration et la messagerie. Ils sont distribués dans un **paquet produit** compilé. Le paquet `pro` contient les composants d’administration `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, ceux de messagerie `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, les composants d’édition de courriels `sf-mail-*` et `sf-content-editor`. La référence des composants intelligents les décrit. Le framework fournit lui-même `sf-confirm-change` pour confirmer les modifications.

Les sources du paquet se trouvent dans `components` du dépôt `simai/ui-pro`. Vous pouvez choisir la licence PolyForm Small Business 1.0.0 ou PolyForm Noncommercial 1.0.0, ou demander une licence commerciale à SIMAI. Dans Larena, la licence de Larena s’applique. Le paquet respecte la [norme `simai.component-package`](/fr/guide/standards/map/#paquet-de-composants-simai-component-package) et utilise exclusivement les points d’extension documentés (voir le huitième [principe](/fr/guide/introduction/principles/)). L’édition 1.1.1 fixe le schéma des manifestes en version 2.5.0. L’édition 1.0.0 fixait la version 2.2.0. Les exigences sont identiques.

Le paquet s’appelait auparavant `larena`. Jusqu’au 1ᵉʳ janvier 2027, le chargeur accepte `SF_BOOT_CONFIG.packages.larena` comme déclaration de `pro`, avec le même chemin de base et les mêmes règles, et consigne chaque déclaration dans `SF.deprecations`. Les mêmes compilations restent disponibles sous leur ancien nom dans les versions `larena-<12>` de `simai/larena-ui`.

Un paquet produit est organisé comme suit :

- **Emplacement des sources.** Placez le paquet à la racine du dépôt d’interface du produit ou dans un sous-dossier. Il reprend l’organisation du framework. Chaque composant dispose de son dossier `src/smart/<folder>/`, avec son entrée `index.js`, sa règle `rule.js`, son manifeste `smart.manifest.json`, ses modèles et ses styles. Voir le [dossier d’un composant](/fr/guide/smart-components/folder/#répertoire-des-composants). Placez les tests dans `tests/`. La compilation ne prend que `src/`, `tests/` et `docs/` du dossier du paquet. Voici un paquet complet avec un seul composant :

  ```text
  acme-ui/
    framework.lock.json              révision du framework utilisée par le paquet
    sf-build.config.json             paramètres de compilation
    src/smart/acme-counter/
      index.js                       classe du composant
      rule.js                        règle de chargement
      smart.manifest.json            manifeste
      js/templates/default.js        modèle intégré
      js/templates/default.css       styles du modèle
    tests/acme-counter.test.mjs      tests du paquet
  ```

  Le [guide du dossier de composant](/fr/guide/smart-components/folder/#répertoire-des-composants) indique les fichiers de chaque répertoire. Voir [Dossier du composant et manifeste](/fr/guide/smart-components/folder/) pour les exigences du manifeste.
- **Imports et styles.** Importez les modules du framework par chemins relatifs, comme les composants intégrés. La classe de base est l’export par défaut de `smart-base`. Utilisez des imports nommés pour les autres exports :

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  Un import nommé tel que `import {SfBaseElement} from '../../core/js/smart-base'` permet de compiler, mais laisse la classe indéfinie et empêche l’enregistrement de l’élément. L’outil superpose le paquet aux sources du framework pour résoudre les chemins relatifs. À l’exécution, le composant reçoit `lit` et ses directives, `smart-base`, `page-language`, `position` et `control-spacing` du [socle commun des composants intelligents](/fr/guide/connection/loader/#socle-commun-des-composants-intelligents). Les autres imports sont intégrés dans le fichier du composant.

  Placez les styles à côté du modèle dans `js/templates/default.css`, importez-les depuis le modèle avec `import './default.css'` et déclarez `css: true` dans la règle de chargement. La compilation écrit les styles dans `<folder>/css/<folder>.css`. Respectez les [couches de cascade](/fr/guide/colour/cascade-layers/) : l’apparence va dans `@layer sf.components`, les états dans `@layer sf.states`.
- **Révision du framework.** Le fichier `framework.lock.json` à la racine du paquet fixe la révision des sources qui fournissent la classe de base, les modules auxiliaires et le rendu des champs. Le paquet peut ajouter des fichiers à côté de ceux du framework sans les remplacer.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "4b03a636dfc51e23d0976e230eca0d18730b031c"
    }
  }
  ```

  Reprenez exactement la chaîne `schema` ci-dessus. Inscrivez `simai/ui-source` dans `source.repository` et le commit complet des sources de la version dans `source.revision`. Vous le trouverez dans `build_inputs.source.commit` de la [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version). L’exemple utilise la révision de `ui-22467e65a6a9`. Le champ facultatif `package` doit correspondre au nom du paquet compilé. L’outil ignore les autres champs.
- **Règle du composant.** Définissez une seule règle `cl-<folder>` dans `src/smart/<folder>/rule.js`. Utilisez des données simples, sans expressions régulières, fonctions ni champ `package` :

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  Dans `relation`, énumérez les règles de chaque élément rendu. Incluez les composants intelligents (`cl-icons` pour `<sf-icon>`) et les classes utilisées par le modèle (`buttons` pour `sf-button`, `icons` pour les classes `sf-icon`). Utilisez le champ `name` de chaque règle de `distr/rule/rule.json` dans la version choisie. Si vous omettez une dépendance, ses styles ne se chargeront que si un autre élément les demande. Les boutons d’un paquet pourront ainsi apparaître sans style sur une page vide.

  `sf-build package` et `sf-build verify package` signalent les dépendances manquantes et nomment les règles à ajouter. Ils contrôlent les balises des modèles, les éléments créés avec `createElement` ou `SF.create` et les déclarations comme `component: {type: …}`. Les éléments chargés explicitement avec `SF.Loader.ensureSmartElementLoaded` ne déclenchent pas d’avertissement. Ces avertissements permettent de poursuivre la compilation.

  L’outil réunit les règles individuelles dans un seul [fichier de règles du paquet](/fr/guide/connection/loader/#paquets-de-composants).
- **Noms des éléments.** Préfixez chaque nouvelle balise du nom du propriétaire, par exemple `shop-catalog`. Le chargeur reconnaît les balises déclarées dans une règle du paquet. Seules les règles des paquets peuvent déclarer des balises hors de l’espace de noms `sf-`. Les composants transférés depuis le framework gardent leur nom conformément à la [norme des paquets](/fr/guide/standards/map/#paquet-de-composants-simai-component-package), par exemple `sf-table`, `sf-data-view`, `sf-property-view` et `sf-admin-menu` dans `pro`. Donnez au dossier le nom complet de la balise, préfixe inclus (`acme-counter`). La règle `cl-acme-counter` reste ainsi distincte de celles du framework.
- **Tests.** Avant utilisation, le propriétaire teste son paquet compilé avec la révision fixée, y compris dans le navigateur. `sf-build` ne lance pas ces tests. Utilisez `--workspace` et `--keep-workspace` pour conserver l’espace de travail (voir [Construire un paquet avec sf-build](#construire-un-paquet-avec-sf-build)). Le dossier `wave-1/overlay` réunit les sources du framework et les dossiers `src/`, `tests/` et `docs/` du paquet. Les tests peuvent reprendre les chemins de ceux du framework. Écrivez les tests `tests/*.test.mjs` pour le moteur de test de Node.js. Les deux suites partagent `tests/` : sélectionnez les vôtres par préfixe, par exemple `node --test tests/acme-*.test.mjs`. Dans le même dossier, exécutez `node scripts/sf-contract.mjs build` pour vérifier tous les manifestes. Le code de sortie 0 indique le succès. Les dépendances ont déjà été installées pendant la compilation. Voici un test minimal :

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter déclare sa balise', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```

- **Compilation.** L’[outil sf-build](#construire-un-paquet-avec-sf-build) de `ui-builder` superpose le paquet aux sources fixées et le compile deux fois. Les résultats doivent être identiques à l’octet près. Le dossier `smart/` produit contient `rule.js` et un dossier par composant avec `<folder>/js/<folder>.js`, ainsi que `<folder>/css/<folder>.css` si des styles sont déclarés. Le chargeur utilise par défaut les fichiers minifiés `.min.js` et `.min.css`. Modifiez les sources puis régénérez la distribution.
- **Distribution.** Livrez le dossier `smart/` avec la version du framework utilisée pour la compilation. Distribuez les fichiers compilés hors de Git, sans dépôt de compilation distinct. Pour `pro`, utilisez la distribution Larena ou un [paquet précompilé](#paquet-pro-précompilé) du dépôt source `simai/ui-pro`. Le reçu indique la version du framework requise. Déclarez `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}` dans la page. Le chargeur lit le [fichier de règles](/fr/guide/connection/loader/#paquets-de-composants) à l’adresse `<base>/rule.js`. Au déploiement, placez `smart/` sous un chemin contenant la valeur `package_source.revision` du reçu. Inscrivez ce chemin dans la configuration ou le modèle qui produit `SF_BOOT_CONFIG` pour le garder cohérent avec le reçu.
- **Reçu du paquet.** Chaque compilation produit un reçu permettant au projet de fixer la version du paquet, comme indiqué ci-dessous.
- **Licence.** Les composants du paquet relèvent de la licence du produit. Le framework (`ui`) utilise Apache 2.0. Voir les [principes](/fr/guide/introduction/principles/).

Le **reçu du paquet**, `package-receipt.json`, porte l’identifiant de format `simai.framework.product-package-receipt` dans `schema_id` et la version majeure dans `schema_version`. Il décrit les entrées, les outils et le résultat de la compilation.

| Champ | Contenu |
|:---|:---|
| `package` | Nom du paquet |
| `loader` | Configuration de la page : `SF_BOOT_CONFIG.packages.<name>.base`, dossier `smart/` et fichier de règles `smart/rule.js` |
| `package_source` | Dépôt, révision, chemin du dossier du paquet et arbre Git de ce dossier |
| `licence` | Objet `{ref}` issu de `package.json` dans le dossier du paquet à la révision compilée. Son champ `license` contient un identifiant SPDX ou `LicenseRef-…`, ou une expression SPDX. Pour `pro`, il s’agit de `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. Un fichier absent, un champ `license` manquant ou la valeur `UNLICENSED` empêche la génération du reçu. |
| `framework` | Révision des sources et version `ui-<revision>` correspondante, ou `null` si elle n’existe pas |
| `builder` | Révision de l’outil de compilation et état de propreté de la copie de travail |
| `node` | Version de Node.js utilisée |
| `output` | Nombre de fichiers, empreinte du manifeste (`manifest_sha256`), nom et empreinte (`archive_sha256`) de `package-<name>.tar` |
| `required_files` | Empreinte SHA-256 et taille des fichiers obligatoires : règles, scripts des composants et feuilles de style déclarées |
| `inventory` | Nombre de composants et de règles. Pour chaque balise : règle, dossier, disponibilité du JS et du CSS, dépendances |
| `package_reference` | Comparaison avec la référence de la version du framework : `{path, release, status}`. Les états sont `agrees`, `absent`, `no-release` et `not-checked`. Un nouveau paquet sans référence produit normalement l’état `absent` et un avertissement. |
| `files` | Empreinte SHA-256 et taille de chaque fichier |
| `claims` | `production_ready: false`. Le reçu ne certifie pas l’aptitude à la production. |

La commande [`sf-build package`](#construire-un-paquet-avec-sf-build) compile deux fois et délivre le reçu. La sortie contient `smart/`, `package-receipt.json` et l’archive déterministe `package-<name>.tar`.

Pour utiliser un reçu, respectez les règles suivantes :

- Le reçu est délivré après vérification et comparaison des résultats à l’octet près.
- Avec `--ui`, l’outil vérifie aussi que chaque dépendance correspond à une règle du paquet ou de la version, que les balises du paquet et du framework sont distinctes et que la référence éventuelle `distr/core/contracts/packages/<name>.package.json` concorde avec les règles. Une référence absente déclenche un avertissement.
- [Fixez ensemble la version du framework et celle du paquet](/fr/guide/connection/versions/). Notez `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (ou `output.archive_sha256`) et les empreintes de `required_files`. Comparez-les aux fichiers effectivement servis par le projet.
- Pour la mise à jour, partez d’une version publiée du framework. Fixez sa révision source dans le `framework.lock.json` du paquet, lancez les tests, recompilez et obtenez un nouveau reçu.

Le framework conserve les ports hôtes et leurs suites de tests, les moteurs de rendu des champs et les parties de l’éditeur de composition. Les composants du produit accèdent aux données via un [port public du framework](/fr/guide/smart-components/data/#port). L’application implémente l’hôte et le vérifie avec le [contrat et la suite de tests du port](/fr/guide/standards/ports/).

### Construire un paquet avec `sf-build`

**`sf-build`** construit le framework et les paquets de composants. Le dépôt `ui-builder` fournit une interface en ligne de commande (`bin/sf-build.js`) et une API Node.js (`libs/api.js`). La première analyse les arguments puis appelle la seconde. Les résultats sont donc identiques.

**Accès.** Les dépôts `ui-builder`, `ui-source` et la distribution `ui` sont publics sous licence Apache 2.0. Pour construire un paquet, il faut des copies de travail des deux dépôts (voir les prérequis ci-dessous). L’historique public de `simai/ui-source` commence à la version `ui-82fc0ba882ba`. Pour compiler avec une version antérieure, demandez à l’équipe du framework l’accès aux archives privées des sources.

`sf-build` vérifie la structure du paquet, les règles, la reproductibilité et le reçu. Les tests du paquet doivent contrôler la conformité des manifestes au schéma 2.5.0, conformément à `manifest-conforms` dans la [norme des paquets de composants](/fr/guide/standards/map/#paquet-de-composants-simai-component-package).

**Commandes**

| Commande | Action | Résultat dans `--out` |
|:---|:---|:---|
| `sf-build package` | Compile deux fois avec la révision de `framework.lock.json`, compare les résultats et délivre un reçu | `smart/…`, `package-receipt.json`, `package-<name>.tar` |
| `sf-build framework` | Compile deux fois Core, composants, utilitaires et composants intelligents depuis la copie de travail de `ui-source`, puis compare | `core/`, `component/`, `utility/`, `smart/` et `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | Compile deux fois et compare les résultats | Aucun fichier. Utilisez `--workspace` pour conserver les deux compilations. |
| `sf-build receipt --report <report.json>` | Délivre un reçu à partir d’un rapport de compilation vérifié | Avec `--out`, même résultat que `sf-build package` |

Consultez `sf-build --help` pour la liste des options, notamment `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace` et `--json`.

**Fichier de configuration `sf-build.config.json`**

Placez `sf-build.config.json` près du dossier du paquet ou à la racine du dépôt. Le format est `simai.sf-build.config`, son schéma est `schemas/sf-build.config.v1.schema.json` dans `ui-builder`. Cet exemple construit le paquet `acme` depuis `resources/ui` :

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| Champ | Obligatoire | Rôle |
|:---|:---|:---|
| `schema` | Oui | Nom et version du format `simai.sf-build.config`, comme ci-dessus. Voir [Noms et versions](/fr/guide/standards/map/#noms-et-versions). |
| `package.name` | Oui | Clé dans `SF_BOOT_CONFIG.packages` et nom enregistré dans le fichier de règles. Commencez par une lettre minuscule et utilisez des lettres ASCII minuscules, des chiffres et des traits d’union. |
| `package.kind` | Oui | Type de paquet. Utilisez `components` pour des composants. |
| `package.path` | Non | Dossier contenant `framework.lock.json` et `src/smart/<folder>/`. Par défaut, dossier du fichier de configuration. |
| `package.revision` | Non | Commit du dépôt du paquet à compiler. Par défaut, `HEAD`. L’outil lit uniquement les fichiers validés dans Git. |
| `package.repository` | Non | Identifiant du dépôt pour le reçu, par exemple `simai/acme`. Par défaut, dépôt GitHub désigné par le dépôt distant `origin`. |
| `framework.source` | Non | Copie de travail de `ui-source` contenant la révision du `framework.lock.json` du paquet. |
| `framework.ui` | Non | Copie de travail de `ui`. L’outil retrouve la version associée aux sources et vérifie le paquet. Choisissez une copie qui contient déjà la [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version), par exemple la branche `main` actuelle. |
| `out` | Non | Dossier de sortie. |
| `workspace` | Non | Nouveau dossier pour chaque exécution, hors de `ui-builder`, du dépôt du paquet et de `ui-source`. Par défaut, un dossier temporaire. |

Règles de configuration :

- Le schéma rejette les champs inconnus.
- Les chemins relatifs sont résolus depuis le dossier du fichier de configuration.
- Les arguments de la ligne de commande et de l’API priment sur les variables d’environnement (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), qui priment sur le fichier. Un serveur de compilation peut ainsi utiliser ses propres copies de travail.
- En l’absence de `--config`, les commandes `package` et `verify package` utilisent le fichier `sf-build.config.json` du dossier courant s’il existe.

**Dossier de sortie `--out`**

L’option `--out` (ou le champ `out`) choisit le dossier de sortie. Pour un paquet, il contient :

- `smart/` : les fichiers des composants, notamment `smart/<folder>/js/<folder>.js` et `smart/<folder>/css/<folder>.css` pour les styles. Ce dossier contient aussi le fichier de règles `smart/rule.js`. La page déclare ce dossier dans `SF_BOOT_CONFIG.packages.<nom>.base` (voir [Paquets de composants](/fr/guide/connection/loader/#paquets-de-composants)).
- `package-receipt.json` : le [reçu du paquet](#paquets-de-composants-des-produits).
- `package-<name>.tar` : une archive déterministe de la même compilation.

Règles du dossier de sortie :

- L’outil prépare le résultat dans un dossier temporaire voisin, vérifie les fichiers par rapport au reçu, puis les déplace dans `--out`.
- Pour remplacer un dossier `--out` non vide, il faut `--replace-out` et un fichier écrit par `sf-build` (`package-receipt.json` ou `build-report.json`). L’outil préserve les dossiers qu’il n’a pas créés.
- Le dossier de sortie ne peut contenir ni l’outil, ni le dossier du paquet, ni la copie de `ui-source`. Il ne peut pas non plus être situé dans l’espace de travail de compilation.
- `--workspace` doit désigner un dossier neuf hors de `ui-builder`, du dépôt entier du paquet et de `ui-source`. Un chemin dans le dépôt du paquet, par exemple `build/` à côté des sources, produit le code `2` (`USAGE`) et le message `workspace root must be outside the builder, the package repository and ui-source`.
- `sf-build package` exige `--out` ou `--workspace`. Sans `--out`, la compilation et le reçu restent dans l’espace de travail.
- Après une exécution réussie avec `--out`, l’outil supprime son espace temporaire. En cas d’échec, il le conserve pour le diagnostic.

**Sortie JSON**

Avec `--json`, la commande écrit un seul document `simai.sf-build.result` sur la sortie standard. L’API Node.js renvoie le même objet. Sans cette option, la progression s’affiche sur la sortie d’erreur et se termine par un bref bilan.

| Champ | Signification pour l’appelant |
|:---|:---|
| `status` | `PASS` ou `FAIL`. Consultez ce champ pour savoir si l’opération a réussi. |
| `exit_code` | Code de sortie (voir ci-dessous). |
| `error` | `null` en cas de succès, sinon objet `{code, message}` décrivant l’erreur. |
| `out.runtime` | Chemin de `<out>/smart`, à servir sous `SF_BOOT_CONFIG.packages.<name>.base`. |
| `out.receipt` | Chemin du reçu `<out>/package-receipt.json` que le projet conserve avec la version. |
| `out.archive` | Chemin de `package-<name>.tar`. |
| `output.manifest_sha256`, `output.archive_sha256` | Empreintes du manifeste de fichiers et de l’archive, identiques au reçu. |
| `framework.release` | Version du framework compilée à partir de la révision fixée, ou `null` si elle est introuvable. |
| `package_reference` | Comparaison avec la [référence du paquet](/fr/guide/connection/loader/#paquets-de-composants) dans la version du framework. |
| `warnings` | Avertissements non bloquants. |

**Codes de sortie**

| Code | Résultat | `error.code` |
|:---|:---|:---|
| `0` | Compilations identiques. Le reçu et les fichiers de sortie ont été écrits. | — |
| `1` | Échec de compilation ou différence entre les résultats. | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | Arguments, configuration ou dossier de sortie invalides. | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | Reçu refusé : le paquet diffère de la version du framework. | `RECEIPT_REFUSED` |
| `4` | Environnement non pris en charge. | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**API Node.js**

Le module `<ui-builder>/libs/api.js` exporte `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig`, `validateConfig`, `EXIT_CODES`, `RESULT_SCHEMA` et `SfBuildError`. L’API utilise les options en camelCase : `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace` et `keepWorkspace`. Elle accepte aussi `config`, `cwd` (base des chemins relatifs), `env` et `onProgress(message)`. Exemple de compilation depuis un script Node.js du produit (`build-ui.mjs`, module ES) :

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

En cas d’erreur prévue (échec de compilation, reçu refusé, argument invalide), la fonction renvoie un objet avec `status: "FAIL"` sans lever d’exception. Vérifiez `status` dans le script appelant.

**Appeler sf-build depuis la compilation du produit**

Deux interfaces sont disponibles :

- Dans un script de compilation, exécutez `node <ui-builder>/bin/sf-build.js package --replace-out --json` dans le dossier de `sf-build.config.json`. Lisez le résultat JSON sur la sortie standard.
- Depuis Node.js, appelez `buildPackage` comme dans l’exemple précédent.

En cas de succès, servez `out.runtime` sous `SF_BOOT_CONFIG.packages.<name>.base` avec la version du framework indiquée par le reçu. Fixez `out.receipt` avec cette version. Voir [Fixer une version](/fr/guide/connection/versions/).

**Prérequis de compilation**

- Exécutez `sf-build` dans une copie Git de `ui-builder` après `yarn install --frozen-lockfile`. Chaque rapport consigne le commit de l’outil. Une copie sans `.git` échoue avec `BUILDER_NOT_A_CHECKOUT`.
- Fixez la révision de l’outil. La fiche de version indique dans `build_inputs.builder.commit` le commit utilisé pour compiler le framework. Utilisez-le, ou un commit ultérieur, pour construire les paquets de cette version. Le reçu du paquet indique le commit sous `builder`. Voir [Version et fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version).
- Installez Node.js 20.19.0 ou une version ultérieure, ainsi que `git`.
- Les commandes `package` et `receipt` nécessitent `python3` pour écrire le reçu.
- Fournissez une copie de `ui-source` contenant la révision fixée dans le `framework.lock.json` du paquet. Utilisez `--ui-source`, `SF_BUILD_UI_SOURCE` ou `framework.source`.
- Chaque compilation réinstalle les dépendances verrouillées de l’outil. Prévoyez un cache Yarn ou un accès réseau.

#### Paquets de thème

Outre les composants, `sf-build` compile des paquets de thème. Ils utilisent le calcul du framework pour générer les couleurs d’un site ou d’un produit. Un paquet de thème contient deux fichiers :

- `framework.lock.json` fixe la révision de `ui-source` qui fournit les règles des thèmes, comme pour un paquet de composants.
- `theme.json` déclare `{"schema": "simai.framework.theme-source", "schema_version": 1}` ainsi que `color` (`#rgb` ou `#rrggbb`) ou le couple `hue` et `chroma`. Les champs facultatifs sont `selector` (par défaut `:root`) et `palettes`. Ce dernier accepte des valeurs `{hue, chroma}` personnalisées pour `primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success` ou `info`.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

L’outil utilise `src/core/js/theme-palette.js` de la révision fixée, le même calcul que le [champ de couleur de marque](/fr/smart/forms/color/#utiliser-le-thème-en-javascript). Il exécute le calcul deux fois puis compare les résultats à l’octet près. Le dossier `--out` contient :

| Fichier | Contenu |
|:---|:---|
| `theme/theme.css` | Règle définissant les variables de thème sous `selector` |
| `theme/theme.json` | Thème complet avec ses palettes et nuances |
| `theme-receipt.json` | Reçu `simai.framework.theme-receipt` indiquant les entrées et les empreintes des fichiers |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Sélectionnez le type avec `--kind theme` ou `package.kind: "theme"` dans `sf-build.config.json`. Chargez `theme/theme.css` après `core.css`.

#### Paquet `pro` précompilé

Chaque compilation de `pro` est publiée dans les [versions de simai/ui-pro](https://github.com/simai/ui-pro/releases). Son nom commence par `pro-` suivi des douze premiers caractères du commit du paquet. Elle contient l’archive `package-pro.tar`, son empreinte SHA-256 dans `package-pro.tar.sha256` et un `package-receipt.json` indiquant la version compatible du framework. Choisissez le paquet dont le champ `framework.release` correspond à la version du projet. Pour le télécharger :

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Sans `gh`, téléchargez les mêmes fichiers depuis `https://github.com/simai/ui-pro/releases/download/<release>/<file>`. Vérifiez l’empreinte avant d’extraire l’archive, qui contient le dossier `smart/`. Déclarez son URL sous la forme `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`. Si l’empreinte diffère, interrompez l’opération avant l’extraction.

Pour reproduire la compilation avec `sf-build package`, utilisez les mêmes conditions. L’archive doit être identique à l’octet près et produire la même empreinte SHA-256. Fixez les révisions de trois dépôts publics : `simai/ui-builder` (voir le [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product) pour l’installation et l’utilisation), `simai/ui-source` à la révision de `components/framework.lock.json` du paquet (`4b03a636dfc51e23d0976e230eca0d18730b031c` pour cette version) et `simai/ui-pro` pour les sources du paquet. L’exemple reproduit `ui-22467e65a6a9`. Remplacez `<ui-builder>`, `<ui-source>` et `<ui>` par les chemins de vos copies de travail. La copie `<ui>` utilise la branche `main` actuelle.

1. **Compiler.** Utilisez le dossier `components` de `simai/ui-pro`. Le champ `package_source.revision` du reçu identifie le dernier commit ayant modifié ce dossier pour cette compilation. Voir [Version et fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version).

   Placez l’outil de compilation au commit indiqué dans le reçu du paquet. Il peut être plus récent que celui utilisé pour le framework. Pour ce paquet, exécutez `git -C <ui-builder> checkout 58fc73027f3b40a9f6fcc82f67e89542e4f1fb05`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Vérifier le reçu.** La commande doit renvoyer le code `0` et `status: "PASS"`. Dans `build/pro/package-receipt.json`, vérifiez que `framework.release` vaut `ui-22467e65a6a9`, que `package_source.revision` correspond au commit de l’étape 1 et que `package_reference.status` vaut `agrees`.
3. **Charger le paquet.** Placez `build/pro/smart` sous un chemin public contenant le commit du paquet, par exemple `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Déclarez-le avant de charger `core.js` :

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   Copiez `output.manifest_sha256` du reçu de cette compilation dans le fichier de verrouillage du projet. Voir [Versions](/fr/guide/connection/versions/).

## Chargeur

Le **chargeur** est un module de Core inclus dans `core.js`. Après son initialisation, il est accessible via `SF.Loader`. Il remplit trois fonctions :

- Repérer les classes utilitaires, les classes de composants et les balises des composants intelligents d’après les règles de la distribution.
- Charger les modules nécessaires, minifiés par défaut. La classe `sf-button` charge le composant bouton. La balise `<sf-button>` charge le bouton intelligent, ses dépendances et le socle commun.
- Surveiller la page et charger les modules des nouveaux éléments, y compris ceux ajoutés après une réponse du serveur.

Définissez `window.sfPath` sur le dossier `distr/` de la distribution avant de charger `core.js`. Sinon, le chargeur déduit ce chemin de l’URL du script de Core. Il charge les composants intelligents depuis `<sfPath>/smart/`. Utilisez `window.SF_BOOT_CONFIG` pour régler le chargement et déclarer les [paquets de composants des produits](#paquets-de-composants-des-produits). Voir les [paramètres globaux](/fr/guide/connection/project-setup/#paramètres-globaux) pour les valeurs par défaut, le [fonctionnement du chargeur](/fr/guide/connection/loader/) pour la détection et le chargement des modules, et les [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants) pour les déclarations.

## Documentation

Le **site de documentation** (`ui-doc`) comprend ce guide et trois références sur les utilitaires, les composants et les composants intelligents. Le guide explique leur utilisation. Les références précisent les classes, les paramètres et les événements. La documentation correspond à une version précise de la distribution et elle est vérifiée par rapport au code. Le site propose aux outils d’IA un index `ai.json` lisible par machine et les pages au format Markdown.
