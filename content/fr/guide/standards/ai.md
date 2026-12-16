---
title: "Travailler avec des outils d’IA"
description: "Retrouvez les sources de référence lisibles par machine, résolvez les contradictions et utilisez un assistant d’IA pour créer un projet ou faire évoluer le framework."
---

# Travailler avec des outils d’IA

Ce chapitre présente les sources lisibles par machine qu’un assistant d’IA peut consulter pour travailler sur un projet ou sur SIMAI Framework lui-même.

## Travailler avec des outils d’IA

Vous pouvez utiliser le framework sans lire son code source. Chaque règle a une source lisible par machine. Donnez à l'assistant les normes, les manifestes et le journal de modification pour la version épinglée par le projet afin qu'il puisse chercher le contrat pour chaque opération.

### Sources lisibles par machine

| Source | Emplacement | Contenu |
|:---|:---|:---|
| Index de la documentation | `/ai.json` à la racine du site de documentation | Un index IA First 1.0 des pages publiées et des fichiers normatifs, avec URL, langues et hachés SHA-256. Voir la structure de l'index ci-dessous. |
| Pages de documentation | `ai.md` et `ai.json` dans chaque répertoire page | Texte des pages et code des démonstrations, JavaScript compris. |
| Publication de la documentation | `/ai/framework-lock.json` | Version documentée par le site : identifiant de version dans `runtime.pair_id`, révisions des distributions et empreintes. Ce fichier de verrouillage appartient au site de documentation. Les chemins de `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) désignent les fichiers lisibles. Les pages en production chargent les fichiers minifiés correspondants. Voir [Fichiers minifiés](/fr/guide/connection/loader/#fichiers-minifiés). Chaque `package_projections.<name>.receipt` est une représentation abrégée comportant les champs `schema` et `framework_source`. Pour le format `package-receipt.json` complet, voir [Paquets de composants du produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits). |
| Normes | `/ai/standards/<id>/<version>/` | Les enveloppes standards, le schéma du contrat standard, les schémas pour les manifestes, les ports, les descripteurs de fragments et les manifestes d'effets, ainsi que le kit de recettes de composition. Les fichiers sont publiés sous leur édition, par exemple `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json`, et `/ai/standards/effect-schema/1.3.0/effect.schema.json`. |
| Ports | `distr/core/contracts/ports/<port>/<version>/` dans `ui`, ou `/ai/ports/<port>/<version>/` sur le site de documentation | Chaque déclaration de port et sa trousse de conformité. La distribution contient toutes les versions publiées. |
| Manifestes des composants | `smart.manifest.json` dans le répertoire des composants: `distr/smart/<folder>/` dans `ui` ou `src/smart/<folder>/` dans un paquet produit sources. Le site de documentation ne publie pas de manifestes de composants. L'URL de sortie est `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/smart/<folder>/smart.manifest.json`. Pour `pro`, utilisez `components/src/smart/<folder>/smart.manifest.json` dans `simai/ui-pro` au commit du paquet nommé dans le reçu. | Contrat de composants et section `ai_guidance`. |
| Référence des paquets | `distr/core/contracts/packages/<name>.package.json` dans `ui` | Éléments que le paquet fournit et ce que chacun exige du cadre. |
| Journal des modifications | `contracts/changes/journal.json` dans le dépôt public `simai/ui-source`. Voir [Journal des modifications](/fr/guide/connection/change-lifecycle/#journal-des-modifications). | Noms précédents et actuels, dates de retrait et instructions de migration. |
| Règles de chargement | `distr/core/js/core-rules.js` et `distr/rule/` dans `ui` | Associe les balises à leurs répertoires. Une règle `cl-<folder>` énumère ses balises dans `tags`. Par exemple, `cl-buttons` déclare `sf-button`, dont le code se trouve dans `distr/smart/buttons/`. |
| Rapport de mise à niveau | Exécutez `node scripts/sf-upgrade.mjs <project> --json` depuis une commande `simai/ui-source` à la version source commit. Voir [L'outil sf-upgrade](/fr/guide/connection/updating/#l-outil-sf-upgrade). | Emplacements des noms précédents dans le projet et comment les migrer. |

Lisez la version du projet de son propre [fichier de verrouillage](/fr/guide/connection/versions/). Comparez cette version avec `runtime.pair_id` dans le site de documentation `/ai/framework-lock.json` (par exemple, `ui-87018fb0417e`). Si les IDs diffèrent, signalez que le site décrit une autre version avant d'utiliser sa documentation.

La section manifeste `ai_guidance` contient:

- `use_when` — quand utiliser le composant.
- `do_not` — utilisations à éviter.
- `required_reads` — matériel à lire avant d'utiliser le composant.
- `minimal_example` — Marquage minimal de fonctionnement.
- `owner_commands` — commandes que le propriétaire utilise pour vérifier un changement.

Voir le [guide des composants Smart pour les outils d’IA](/fr/guide/smart-components/ai/) pour plus de détails.

Une seule commande, `composer docs:build`, construit le site et l’export pour l’IA à partir des mêmes sources. Le contrôle `composer docs:ai:check` recalcule les textes et leurs empreintes. Il échoue si un fichier a changé ou manque. L’export compare également chaque fichier du kit de recettes et l’empreinte du kit entier avec le kit normatif de référence. Ces contrôles vérifient la cohérence des fichiers. En cas de changement de comportement, il faut aussi relire les pages concernées pour en vérifier le sens.

### Où lire la documentation

Le [site de documentation publique](https://ui.simai.io/) a une adresse permanente. Son [Index pour l’IA](https://ui.simai.io/ai.json) est à la racine du site. Le fichier de sortie est `https://ui.simai.io/ai/framework-lock.json`. Chaque page a un fichier `ai.md` dans son répertoire, par exemple `https://ui.simai.io/en/guide/standards/ai/ai.md`.

Le site documente la version unique nommée dans `/ai/framework-lock.json`. Fournissez l'adresse de documentation dans la tâche ou dans les instructions de projet décrites ci-dessous afin que l'assistant puisse la trouver. Une compilation de documentation locale est accessible uniquement à l'intérieur de l'environnement qui l'héberge.

### Structure de l’index

L'index `/ai.json` est un document AI First 1.0 avec `"format": "ai-first"`, `"formatVersion": "1.0"`, et `"document": "manifest"`. Il décrit les catalogues de ressources de documentation et de références comme `/ai/catalogs/01.json` et `/ai/catalogs/02.json`, avec 100 entrées par catalogue, et un fichier de sortie (`frameworkLock`). Chaque référence a un hash SHA-256. Une entrée de catalogue décrit une ressource.

| Champ | Contenu |
|:---|:---|
| `id` | Identifiant stable, tel que `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` pour une page ou un fichier normatif, `contract` pour un port |
| `title`, `description`, `language` | Titre, description et langue |
| `revision` | Empreinte SHA-256 du contenu |
| `source`, `representations` | Adresse du fichier. Chaque représentation a `href`, `mediaType`, et `sha256`. |
| `htmlPage` | Page du site associée à la ressource |

Chaque répertoire de page contient le texte Markdown dans `ai.md` et sa description JSON dans `ai.json`. Le Markdown inclut le code source de démonstration, y compris JavaScript, afin que l'assistant puisse lire directement le contenu des onglets d'exemple. Pour construire des pages avec la recette de composition, trouvez `urn:simai:framework:composition-recipe:specification` dans l'index. Il conduit à l'algorithme complet, avec les schémas, les contraintes et l'exemple de référence à côté. Voir [Où trouver la spécification](/fr/guide/layouts/reference/specification/).

### Priorité des sources

En cas de contradiction, consultez les sources dans l’ordre suivant :

1. **La distribution publiée dont la version est fixée par le projet.** Utilisez les fichiers `distr/` et `contracts/` de `simai/ui` au commit de publication. Pour un paquet de produit, utilisez la construction identifiée par son relevé. Ces octets exacts font foi. Le responsable du framework maintient les sources dans `ui-source`, à partir desquelles la distribution est construite de manière reproductible. Voir [Reproductibilité des versions publiées](/fr/guide/standards/framework-checks/#reproductibilité-des-versions-publiées).
2. ** Contrats lisibles par machine pour cette version**. Ces contrats comprennent les manifestes de composants, les enveloppes standards, les ports et le registre des changements.
3. **Pages de référence** pour les composants, les utilitaires et les jetons.
4. **Le guide**, y compris ce chapitre et les pages de normes.
5. **Exemples et le terrain de jeu**, qui illustrent l'utilisation.

Une branche récente, un projet différent, ou un souvenir d'une autre version ne peuvent pas établir le comportement de la version épinglée. Rapporter des écarts à la [suivi des tickets de simai/ui-source](https://github.com/simai/ui-source/issues). Inclure la version du projet, ce que la source dit, et ce que la distribution fait réellement.

### Utiliser l’IA dans un projet fondé sur le framework

Quand un assistant écrit le code du projet avec SIMAI Framework :

- Identifier la version brochée du cadre et les reçus des colis de produits. Utilisez la documentation et les manifestes pour ces versions.
- Utilisez un composant de paquet uniquement si le projet déclare le paquet. Voir [Paquets de composants](/fr/guide/connection/loader/).
- Avant de rédiger le balisage, consultez les pages de référence correspondantes. Pour un composant Smart, suivez `ai_guidance.required_reads` et commencez par `minimal_example`.
- Utilisez des classes, des jetons, des attributs, des valeurs et des événements documentés. Citez une source pour chaque choix. Des noms similaires provenant d'autres bibliothèques n'établissent pas qu'une API existe.
- Écrivez des noms canoniques tels que `appearance`, `status`, `kind`, `size`, et `scheme`. Utilisez `inline-start` et `inline-end` dans les valeurs et les utilitaires (par exemple, `placement="inline-start"` et `m-inline-start-2`) et `start` ou `end` dans les noms d'attributs tels que `icon-start`. Utilisez les noms actuels dans un nouveau balisage.
- Indiquez les couleurs à travers des jetons et des rôles, les côtés à travers des directions logiques et les tailles à travers l'échelle de taille partagée.
- Gardez les données, les autorisations et les décisions du projet. Ne copiez pas le code `ui` généré ou les paquets intégrés dans les sources du projet.
- Mise à niveau en utilisant le journal de changement. Appliquer des remplacements mécaniques avec `node scripts/sf-upgrade.mjs <project> --apply`, puis utiliser les instructions et l'exemple dans chaque entrée pour les changements qui nécessitent un travail manuel.
- Testez la version fixée dans le navigateur. Vérifiez le chargement, les erreurs dans la console, le clavier, le focus, les deux thèmes, la largeur mobile et les états vide et erreur.

L'exemple suivant établit un lien entre le travail et la publication du projet et demande des sources :

```text
Build an action bar for this project using the SIMAI Framework release pinned in the project lockfile.
Use only classes and components documented in the reference pages and manifests for that release.
Cite a source for each decision. Do not invent parameters or events.
Test at mobile widths, check keyboard interaction in both themes, and look for errors in the browser console.
```

Nommer la version, restreindre les sources et lister les contrôles aide à empêcher l'assistant d'utiliser une version différente ou des paramètres d'invention.

**Instructions de projet pour l'assistant** Mettre les règles dans un fichier que votre assistant lit à la racine du projet, comme `AGENTS.md` ou `CLAUDE.md`, pour les réutiliser dans les tâches :

```markdown
# SIMAI Framework in this project

- Find the Framework release in the project lockfile (`simai-framework.lock.json`).
- Read the documentation at https://ui.simai.io/ and use /ai.json as the AI index.
  If `runtime.pair_id` in /ai/framework-lock.json does not match the project release,
  report the mismatch before applying the documentation.
- Follow the rules at https://ui.simai.io/en/guide/standards/ai/ai.md and
  https://ui.simai.io/en/guide/smart-components/ai/ai.md.
- Use only existing classes, tokens, attributes, and events. Cite the page or manifest
  that supports each decision.
- Use `node scripts/sf-upgrade.mjs` and consult the changelog whenever you upgrade
  the release.
- Before marking work as ready, test in the browser. Check the console, keyboard
  interaction, both themes, and the layout at mobile widths.
```

Remplacez le nom et les chemins du fichier de verrouillage par ceux utilisés dans votre projet.

### Utiliser l’IA pour développer le framework

Un changement de cadre peut affecter chaque projet consommateur, donc les règles suivantes s'appliquent également:

- **Mettre à jour le contrat en premier.** Changer le manifeste, le schéma, le jeton, la norme ou l'entrée du journal de changement, puis implémenter le changement.
- **Test chaque nouvelle règle.** Utilisez un test de contrat pour le mécanisme et une sonde de navigateur pour le résultat.
- **Éditer les sources.** La compilation génère `ui` et les paquets de produits.
- **Conserver les noms précédents pendant la période de compatibilité.** Enregistrer chaque alias dans le journal des changements avec une date de suppression qui suit la politique.
- **Mesure de la géométrie de rendu** à la fois des largeurs de bureau et mobiles.
- **Mettre à jour la documentation dans la même distribution.** Voir [Porte de documentation](/fr/guide/standards/framework-checks/#porte-de-documentation).
- ** Vérifier le candidat construit.** Lancer la porte et sonder contre ce candidat avant de publier la publication.
- **Compte pour les vérifications ignorées.** Nommer chacun et expliquer pourquoi il a été sauté. Un contrôle qui ne pouvait pas être exécuté n'a pas passé.
- **Publier une nouvelle édition pour modifier une norme.** Préserver l'enveloppe publiée, consigner la raison de la nouvelle version et archiver l'édition précédente.
- Utiliser le nom public SIMAI Framework et le préfixe technique `sf`.

Pour les règles de composants Smart, voir [Règles de travail](/fr/guide/smart-components/ai/#règles-de-travail).

### Mesures à prendre pour éviter

- Édition des distributions générées.
- Traitement d'un test de réussite dans un projet comme preuve de compatibilité entre les projets.
- Prétention à l'essai sans test de navigateur.
- En référence à `main` ou la dernière branche comme une version.
- Déclarer les exigences futures ou écrire les détails de mise en œuvre en une norme.
- Signaler un échec ou un échec invoqué incorrectement comme passé.

### Que faire

Fournir des preuves que d'autres personnes peuvent évaluer.

- Ce qui a changé, les dossiers concernés, et la révision.
- Les vérifications ont été effectuées, la version candidate ou publiée qu’ils ont testée, et les résultats.
- Mesure du navigateur pour la géométrie, la mise au point et le contraste, avec les largeurs du viseur.
- Les entrées dans le registre des changements et les mises à jour de la documentation.
- Tout chèque et pourquoi ils ont été ignorés.
- Des questions ouvertes et qui doit les résoudre.

Revoir les éléments de preuve indépendamment du rapport. Voir [Garanties d’une version publiée](/fr/guide/standards/framework-checks/#garanties-d-une-version-publiée).

### Voir aussi

- [Guide intelligent pour les composants IA](/fr/guide/smart-components/ai/) décrit la section manifeste `ai_guidance`.
- [Règles de travail](/fr/guide/smart-components/ai/#règles-de-travail) couvre les travaux assistés par l'IA sur des composants Smart.
- [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet) décrit la migration à l'aide du journal des changements.
- [Vérifications du framework](/fr/guide/standards/framework-checks/) et [Contrôles de projets](/fr/guide/standards/project-checks/) décrivent les vérifications pour chaque champ.

## Chapitres connexes

- Pour la mise à niveau de la version, les mises à jour et le journal de modification, voir [Fixer une version](/fr/guide/connection/versions/) par [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).
- Pour les jetons, les rôles de couleur et le contraste, voir [Jetons de design](/fr/guide/colour/design-tokens/), [Roles couleur](/fr/guide/colour/colour-roles/), et [Contraste](/fr/guide/colour/contrast/).
- Choisissez un [contexte](/fr/guide/colour/surfaces/) pour son contexte : page, région, carte, surface de superposition ou inverse. Utilisez uniquement des couches translucides sur cette surface. Utilisez `--sf-primary-container` pour la sélection. Voir [Surfaces et ombres](/fr/guide/colour/elevation/) pour l'élévation.
- Pour l'échelle de taille, le focus, la direction d'écriture et le langage, voir [Échelle de taille](/fr/guide/size-and-type/size-ladder/) et [Thème](/fr/guide/size-and-type/focus/) par [Langue d'interface](/fr/guide/size-and-type/language/). Pour la géométrie, voir [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques).
- Pour la recette et la composition, voir [Dispositions et composition](/fr/guide/layouts/).
- Pour les manifestes de composants Smart, les vérifications et les conseils d'IA, voir [Répertoire et manifeste des composants](/fr/guide/smart-components/folder/), [Contrôles](/fr/guide/smart-components/quality/), et [Règles de travail](/fr/guide/smart-components/ai/#règles-de-travail).
