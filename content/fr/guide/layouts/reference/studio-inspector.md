---
title: "Inspecteur de mises en page"
description: "Modifiez le JSON d’une mise en page et examinez les résultats de validation, l’empreinte, le HTML produit et les diagnostics."
---

# Inspecteur de mises en page

Modifier JSON dans le **layout inspector** pour voir les résultats immédiatement. Il exécute la même distribution de Core épinglée que la documentation et utilise ses fonctions de validation, de normalisation et de rendu. L'inspecteur affiche l'empreinte du document, rendu HTML, et des diagnostics avec des chemins vers des champs invalides. Un iframe sandboxé affiche l'aperçu sans exécuter les scripts de la sortie. Ses styles de base rendent la structure lisible. Le projet fournit le style et le comportement de production.

Essayez de changer un type de noeud en `unknown.type`. L'inspecteur signale une erreur avec le chemin vers ce champ.

La documentation de mise en page comprend l'inspecteur avec des exemples faits. Utilisez le sélecteur d'exemple pour ouvrir un catalogue, une page d'information ou une interface composite.

:::internal_preview {size="tall" title="Inspecteur de mise en page en direct"}
[Ouvrez la démo](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.js" lang="javascript" title="index.js"}
:::

Utilisez l'inspecteur pour explorer un exemple, préparer un appareil d'essai, discuter d'une erreur ou fournir une tâche à un outil d'IA. Le projet contrôle les permissions d'accès et la publication.
