---
title: "Page d’information"
description: "Construisez un document minimal avec une page, une section, un titre et un paragraphe."
---

# Page d’information

Un document minimal contient une page avec une section qui contient un titre et un paragraphe. L'arbre est `layout.page → layout.section → content.heading, content.paragraph`. Il n'a pas besoin de données externes.

Utilisez cette structure pour une page À propos, les conditions de service ou une brève explication. Commencez par l'exemple, ajoutez une section à la fois et validez le document après chaque ajout.

## Essayez-le dans le navigateur

Choisissez la page d'information dans le sélecteur d'exemple. Après validation, l'inspecteur affiche l'empreinte du document et un aperçu HTML. Modifier le titre de l'entreprise dans le JSON au-dessus de l'aperçu, puis lancez la validation à nouveau pour voir votre changement. Expandez le HTML rendu au-dessous de l'aperçu pour inspecter le balisage.

:::internal_preview {size="tall" title="Inspecteur de mise en page en direct"}
[Ouvrez la démo](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.js" lang="javascript" title="index.js"}
:::
