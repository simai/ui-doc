---
title: "Versions et empreintes"
description: "La normalisation d’un même document produit un JSON et une empreinte identiques dans Node.js, dans le navigateur et en PHP."
---

# Versions et empreintes

- **Format.** Le nom `schema` (`simai.composition.document`, `simai.composition.recipe`, et autres) et la version principale identifient le format. Les ajouts compatibles préservent les deux. Changez la version principale uniquement lorsqu'un changement de format à la règle rompt la compatibilité. Voir [Noms et versions](/fr/guide/standards/map/#noms-et-versions).
- **Contenu.** L’empreinte SHA-256 identifie le contenu exact. Elle change dès que le contenu change.
- **Reproductibilité.** La liste des dépendances comprend les empreintes d'exécution pour le contrat, le registre de type et le render. Une version de paquet ne peut établir la reproductibilité à elle seule.

Normaliser le même Document produit des JSON identiques et la même empreinte dans Node.js, dans le navigateur et dans PHP. Le paquet de spécifications définit l'ordre canonique de la clé, la représentation du nombre et l'évasion.

La liste des personnes dépendantes stocke les empreintes d'exécution à côté de l'empreinte du document :

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:normalized-result",
  "executionContract": {
    "contractDigest": "sha256:contract",
    "registryDigest": "sha256:type-registry",
    "rendererDigest": "sha256:renderer"
  }
}
```

Stockez l'identificateur de format (`schema`) et la liste de dépendances avec le résultat. La version de format principale suit les changements de règle incompatibles, tandis que le digest suit les changements de contenu spécifique. Utilisez les contrats lisibles par machine pour une vérification exacte.

Ces règles s'appliquent lors de la modification d'un contrat :

- L'ajout d'une fonction optionnelle peut préserver la compatibilité.
- La suppression d'un type, d'un emplacement ou d'une valeur autorisée nécessite une nouvelle version du contrat et un plan de migration de données.
- [Pin la version du cadre](/fr/guide/connection/versions/) pour identifier la distribution exacte. Lors de la mise à niveau, lancez les accessoires de référence avant d'activer le nouveau résultat.
