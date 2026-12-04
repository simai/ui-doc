---
title: "Versions"
description: "Consignez l’identifiant de version du framework, le reçu de chaque paquet produit et les URL de chargement avec les dépendances de votre projet."
---

# Versions

Conservez l’identifiant de version du framework, les reçus des paquets produits et leurs URL de chargement avec vos autres dépendances. Vous pouvez utiliser un fichier de verrouillage comme `simai-framework.lock.json` à la racine du dépôt. Le projet en définit le format et le maintient. Sans fichier de verrouillage, identifiez la version depuis la source de `distr/`. Pour un CDN, retrouvez la version npm : le champ `simai` du paquet indique la version du framework et le commit (voir le [paquet npm](/fr/guide/connection/delivery/#paquet-npm)). Pour une copie hébergée par vos soins, utilisez le commit complet d’origine. Consignez le résultat dans le fichier de verrouillage. Le numéro de `VERSION` ne suffit pas à identifier la version. Voici les informations minimales pour la version `ui-da57c86bfa12` et un paquet `pro` compilé pour elle :

```json
{
  "framework": {
    "release": "ui-da57c86bfa12",
    "commit": "da57c86bfa12fe4449c50b5a412028220d5beb3b",
    "npm": "@simai-studio/ui@5.20261128.1600",
    "distr_archive_sha256": "<valeur de runtime_sources.core.archive_sha256 dans la fiche de version>",
    "distr_tree": "<valeur de runtime_sources.core.runtime_tree dans la fiche de version>"
  },
  "packages": {
    "pro": {
      "receipt": "<chemin du reçu du paquet>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-da57c86bfa12",
      "manifest_sha256": "<valeur de output.manifest_sha256 dans le reçu>"
    }
  }
}
```

Pour `commit`, copiez le commit complet du champ `runtime_sources.core.commit` de la [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version). Utilisez-le pour obtenir les fichiers à héberger. L’identifiant de version est distinct d’un tag Git. Le champ `npm` désigne le paquet et la version utilisés dans les URL du CDN. La [version npm](/fr/guide/connection/delivery/#paquet-npm) dérive du commit de publication. Un projet qui héberge ses fichiers peut omettre ce champ.

Remplacez les indications entre chevrons par leurs valeurs réelles. Copiez `distr_archive_sha256` et `distr_tree` depuis la fiche de version et `manifest_sha256` depuis le champ `output.manifest_sha256` du reçu du paquet.

Pour lire le fichier de verrouillage :

- L’identifiant de version et le nom du paquet permettent de reconnaître les dépendances. Les outils utilisent les révisions et les empreintes exactes.
- Le champ `framework` du paquet doit correspondre à la version fixée du framework. Son champ `source_revision` provient de `package_source.revision` dans le reçu et identifie le commit de `simai/ui-pro` utilisé pour la compilation.
- Le fichier `/ai/framework-lock.json` du site de documentation identifie la version décrite. Le fichier de verrouillage de votre projet identifie celle que vous exécutez. Voir les [sources lisibles par machine](/fr/guide/standards/ai/#sources-lisibles-par-machine).

La [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version) fournit les empreintes d’archive et les identifiants d’arbres Git de la distribution. Le [reçu du paquet produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) donne les empreintes de ses fichiers.

Pour fixer une version, suivez ces règles :

1. Remplacez la distribution entière en une fois. Le mélange de fichiers de deux versions n’est pas pris en charge.
2. Fixez ensemble la version du framework et le paquet produit. Chaque reçu désigne une seule version du framework. Chargez celle-ci.
3. Pour une mise à jour du framework, choisissez une compilation du paquet dont le reçu désigne la nouvelle version. Conservez l’ancienne version en attendant une compilation compatible.
4. Fixez une version précise même si votre projet utilise uniquement Core et les utilitaires.

Le dépôt `ui` répertorie les modifications de la distribution dans `CHANGELOG.md`. Le [journal des modifications](/fr/guide/connection/change-lifecycle/#journal-des-modifications) indique celles qui nécessitent des adaptations du projet.
