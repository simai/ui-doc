---
title: "Diagnostic"
description: "Chaque erreur fournit un code, le chemin de la valeur concernée et un message. Les erreurs de construction d’une recette indiquent aussi la chaîne des références aux modèles."
---

# Diagnostic

Chaque erreur comprend un **code**, un **path** à la valeur affectée, et un message décrivant le problème. Les erreurs de compilation de recettes incluent également la chaîne de référence **** menant au modèle.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Les erreurs de validation de document ont le formulaire `{code, path, message}`. Le chemin commence à la racine du document :

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

Utilisez le code stable pour gérer l'erreur de manière programmatique. Utilisez le chemin pour mettre en évidence le champ dans un éditeur.

Lors du diagnostic:

- Afficher le diagnostic à côté de la source JSON.
- Bloquer la publication en cas d'erreur.
- Inclure le chemin et les détails afin qu'un développeur ou outil d'IA puisse localiser et corriger la valeur.

Les erreurs se divisent en trois groupes :

- **Construction de la recette :** JSON invalide, champ ou paramètre inconnu, entrée ou source manquante, cycle de référence, inadéquation de révision, inadéquation de provenance ou d'empreintes, refus d'accès, défaillance de la source ou dépassement de la limite.
- **Vérification du document :** type inconnu, fente ou variante, duplicate ID, lien dangereux, champ interdit ou dépassement de la limite.
- **Rendering:** aucun render n'est disponible pour le type (`renderer_unavailable`).

Ces erreurs ne produisent jamais un document partiellement construit. Par exemple, si un modèle d'article fait référence à lui-même, la compilation renvoie `reference_cycle` avec le chemin vers cette référence et la chaîne complète d'appels. Si le produit refuse l'accès au texte, la compilation renvoie `access_denied`.

Voir [Où trouver la spécification](/fr/guide/layouts/reference/specification/) pour la liste complète des codes.
