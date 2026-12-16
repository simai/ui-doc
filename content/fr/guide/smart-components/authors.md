---
title: "Règles de création"
description: "Régénérez les fichiers après une modification du contrat, actualisez l’instantané du premier affichage après un changement visuel et incrémentez la version à chaque modification des fichiers du composant."
---

# Règles de création

Les contrôles de publication imposent trois exigences aux auteurs de composants Smart. Une paire de versions SIMAI Framework doit satisfaire aux trois.

| Ce qui a changé | Que faire | Ce que le chèque capture |
|:---|:---|:---|
| `component.json`, `examples.json`, ou `lang/` | Régénérer les fichiers des composants. | La compilation rejette le répertoire des composants si un fichier généré diffère de ce que ses sources produisent. |
| L'apparence du composant, y compris les modèles, styles, chaînes ou icônes | Capturez un nouveau snapshot de vue initiale. | Un instantané obsolète fait que le candidat à la version échoue la vérification de l'instantané. |
| Tout fichier composant | Bougez la version en `component.json`. | La vérification de la version rejette un hachage de contenu modifié avec une version inchangée. |

## Régénérer les fichiers après un changement de contrat

Sous la norme 1.4, l'auteur écrit cinq fichiers composants. La construction génère `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, les fichiers Studio et `probe.json`. Voir [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/#répertoire-des-composants). Après avoir édité les sources, régénérer les fichiers dans `simai/ui-source` :

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- Utilisez `--check` pour comparer sans écriture. Il échoue sur un défaut de concordance. Le test du contrat utilise cette option.
- Utilisez `--package <package directory>` pour exécuter la même opération sur des composants dans un paquet.
- Effectuez des modifications dans les fichiers source. Les modifications manuelles aux fichiers générés échouent la vérification du répertoire et sont remplacées la prochaine fois que les fichiers sont générés.

## Capturer un nouveau snapshot après un changement visuel

La compilation capture la vue initiale du composant dans un navigateur. Commettre l'instantané à côté des fichiers source. Voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/#snapshots-de-la-durée-de-construction). Après toute modification à ce que le composant rend, exécuter la commande suivante dans `simai/ui-source` contre la sortie construite :

```sh
node scripts/snapshot-first-paint.mjs <build directory> tree
```

- Le nom du répertoire des composants à la fin (`tree` pour `sf-tree`) limite la capture de ce composant. Omettez-le de capturer tous les composants.
- Le candidat de la version utilise `--check`, qui vérifie sans écrire et échoue sur un instantané obsolète ou manquant.
- Commettre de nouveaux fichiers `static/` modifiés avec le changement.
- Si le squelette généré est incorrect, par exemple parce qu'un paramètre détermine combien de lignes se répètent, écrivez `skeleton.html` et déclarez-le dans `presentation.skeleton.file`. C'est la manière prise en charge pour corriger le snapshot.

## Bump la version lorsque les fichiers changent

Chaque unité SIMAI Framework a un enregistrement `simai.linkage` 1.0.0 contenant son ID, sa version, un hachage de contenu couvrant tous ses fichiers, et ses dépendances. Pour un composant Smart, l'enregistrement est dérivé de `component.json`.

- **Version chaque changement de fichier.** Pour une correction qui préserve l'interface, bossez la version patch. Pour une addition vers l'arrière compatible, bossez la version mineure. Pour une modification qui nécessite l'action d'un consommateur, bossez la version principale.
- **Définir la version vous-même.** La commande recalcule les haches et les dépendances. Après avoir modifié les fichiers et heurté la version, lancez cette commande dans `simai/ui-source` :

  ```sh
  npm run linkage:write
  ```

  Pour vérifier les enregistrements sans les modifier, exécutez `npm run linkage:check`.
- Les versions ne doivent jamais diminuer. Une unité conserve son ID et les IDs ne peuvent pas être réutilisés. Un renom nécessite un nouvel ID et une entrée datée pour l'ancien nom dans le journal des changements.
- La vérification de la version échoue si un hash unit .s a changé et sa version est restée la même.

## Pourquoi cela compte

Chaque paire de versions comprend un inventaire des IDs des unités, des versions et des hashs. Le site de documentation, la bibliothèque Figma et les projets en aval enregistrent la version et le hash de chaque unité qu'ils ont utilisé. La commande de comparaison dans ui-builder vérifie ces enregistrements à l'égard du nouvel inventaire de versions. Pour chaque utilisation, elle indique si l'unité est actuelle, une mise à jour est disponible, une action est requise, un nom précédent fonctionne jusqu'à une date spécifiée, ou l'unité a été supprimée. Cette comparaison dépend des modifications de fichiers de suivi des versions et des instantanés correspondant à l'apparence rendue.

## Voir aussi

- [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/) couvre les instantanés, les squelettes et vérifie 24.
- [Vérifications](/fr/guide/smart-components/quality/) décrit la vérification 27a pour la version des modifications de fichier.
- [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) décrit `component.json` et sa version.
