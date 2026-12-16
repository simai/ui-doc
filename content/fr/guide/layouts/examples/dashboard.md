---
title: "Tableau de bord"
description: "Représentez un tableau de bord par un arbre de sections, de colonnes, de composants standard et de composants Smart."
---

# Tableau de bord

Pour un tableau de bord, un portail de compte ou un espace de travail d'opérateur, identifiez d'abord les régions visibles et les données qui circulent entre elles. Organisez l'interface comme un arbre de sections, colonnes, composants et composants Smart, puis ajoutez des types avec des contrats vérifiés.

Divisez le tableau de bord en une section de résumé et une section de table. Le projet fournit les cartes métriques dans le résumé. Le tableau est un composant Smart avec un [contrat déclaratif](/fr/guide/layouts/building/smart-component/#contrat-déclaratif). Pour utiliser la sélection dans une table comme contexte pour une autre, connectez-les par [`layout.scope`](/fr/guide/layouts/building/composite-smart-component/). Utilisez [régions de page](/fr/guide/layouts/building/slots/#régions-de-la-page) pour l'en-tête persistant, la navigation et le contenu principal.

Cette structure empêche le rendu, la récupération de données et le contrôle d'accès d'accumuler dans un seul composant.

## Essayez-le dans le navigateur

Choisissez l'interface composite dans le sélecteur d'exemple. Ses deux sections montrent des valeurs statiques pour le résumé et l'activité récente. Enregistrez des types séparés lors de l'ajout d'une table en direct ou de cartes métriques. Jusqu'à ce moment, le Document fournit une mise en page que vous pouvez valider, et le projet peut connecter des données aux nœuds dont les contrats ont été vérifiés.

:::internal_preview {size="tall" title="Inspecteur de mise en page en direct"}
[Ouvrez la démo](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.js" lang="javascript" title="index.js"}
:::
