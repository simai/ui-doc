---
title: "Qu’est-ce qu’une norme ?"
description: "Découvrez ce que précise une norme, en quoi elle diffère de la documentation d’un composant et comment lire son contrat exploitable par machine."
---

# Qu’est-ce qu’une norme ?

Ce chapitre présente le rôle d’une norme du framework et le format commun utilisé pour la rédiger.

## Qu’est-ce qu’une norme ?

Une **norme** établit ce qui doit être vrai dans toutes les implémentations. Les composants, les applications et les tests peuvent utiliser les mêmes exigences pour déterminer si une implémentation est conforme.

### Ce qui appartient à une norme

Une norme contient des exigences indépendantes de la mise en oeuvre. Par exemple, deux cas sur une page doivent avoir des ID distincts, une mutation doit porter une révision, et un ancien nom doit être retiré selon le calendrier de suppression.

Noms des événements, classes CSS, largeurs de colonne et autres détails spécifiques à le composant dans la référence de le composant.

Chaque norme-cadre contient 15 à 20 exigences. Une vérification du cadre fait respecter cette gamme. D'autres exigences indiquent que les détails de mise en oeuvre ont entré dans la norme.

### La différence entre une norme et d'autres documents

1. **Une norme publiée est immuable.** Les corrections reçoivent une nouvelle version. Les octets exacts de la version précédente restent disponibles.
2. **Les consommateurs fixent une norme par son empreinte.** Indiquez sa version et l’empreinte SHA-256 de ses octets exacts. Une adresse seule ne suffit pas.
3. **Une norme possède deux représentations.** La page de documentation s’adresse aux lecteurs. Les programmes lisent une enveloppe JSON au format `standard-contract`. Le site publie les enveloppes à l’adresse `/ai/standards/<id>/<version>/standard.json`. En cas de divergence, les sources du framework dans `contracts/standards/` font autorité.

### Qui démontre sa conformité?

Chaque composant ou application démontre sa propre conformité par des tests ou un compte rendu explicite de la façon dont il satisfait à chaque exigence. La norme définit ce qu'il faut vérifier.

### Voir aussi

- [Format du contrat des normes](#format-du-contrat-des-normes) décrit le format partagé par toutes les normes.
- [Carte des normes](/fr/guide/standards/map/) énumère les normes-cadres.
- [Modifier le cycle de vie et la compatibilité](/fr/guide/connection/change-lifecycle/) explique comment le framework retire les anciens noms.

## Format du contrat des normes

**Contrat standard** (`standard-contract`) est le format de chaque standard de framework. Un validateur unique peut lire n'importe quelle norme et vérifier de manière cohérente ses champs, exigences et dépendances.

Le projet AI First maintient ce format. SIMAI Framework conserve une copie épinglée de son schéma (`contracts/standards/standard-contract-1.0.schema.json`) et enregistre la révision de la source et le hachage. Son validateur peut donc fonctionner indépendamment du dépôt externe. Le site de documentation publie le [même schéma](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Enveloppe

Une norme est stockée dans un fichier d'enveloppe avec les champs requis suivants :

| Champ | Contenu |
|:---|:---|
| `format`, `formatVersion` | Le nom de format, toujours `standard-contract`, et sa version |
| `id` | Identificateur, tel que `simai.composite-component` |
| `version` | Version standard complète dans le formulaire `<major>.<minor>.<patch>` |
| `title` | Titre standard |
| `appliesTo` | Types applicables, tels que `simai.framework.component` ou `simai.framework.composite-component` |
| `requirements` | Liste des prescriptions |

Les champs optionnels sont les suivants :

- `extends`, `uses`, et `references` pour [les relations entre les normes](#relation-entre-les-normes).
- `specification` pour une référence au schéma de format.
- `extensions` pour les détails de propriété et de publication.

Le chemin doit correspondre à l'identifiant et à la version: `contracts/standards/<id>/<version>/standard.json`.

### Besoins et niveaux

Chaque exigence comporte un identifiant, un niveau, un texte et une méthode de vérification.

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Chaque modification indique la dernière révision connue du client…",
  "verification": "manual"
}
```

Niveaux d'exigences:

| Niveau | Signification | Effet |
|:---|:---|:---|
| `must` | Obligatoire | Un élément qui viole cette exigence ne se conforme pas. |
| `should` | Recommandation | Un élément peut s'écarter si sa documentation enregistre la raison. |
| `may` | Facultatif | Une mise en œuvre est libre de fournir les capacités. |

Méthodes de vérification:

- `manual` exige de l'auteur qu'il détermine comment la mise en œuvre satisfait à l'exigence.
- `equals` est une vérification automatique : le `property` nommé doit être égal à `value`. Cette méthode s'applique uniquement aux exigences obligatoires.

Le champ `guidance` pointe vers le code qui fait respecter l'exigence, par exemple, .

### Relation entre les normes

| Relations | Signification | Obligations |
|:---|:---|:---|
| `extends` | Hérédité | Toutes les exigences parentales s'appliquent. Un enfant ne peut ni les remplacer ni les répéter. |
| `uses` | La dépendance à un contrat, comme un schéma, une politique ou une grammaire | Ses octets sont fixés par leur empreinte. Ses exigences ne sont pas héritées. |
| `references` | Matière de référence | Aucun |

Règles de référence:

- Une référence `extends` doit inclure un chemin et un hachage SHA-256.
- Les chemins sont optionnels dans `uses` et `references`. Si un chemin local est présent, son hachage est requis.

### Fixer une version par son empreinte

**Un consommateur broche une copie locale de la norme par chemin et le hachage SHA-256.** Une URL seule laisse la référence normative incomplète parce que les octets servis à cette adresse peuvent changer.

SIMAI Framework ajoute trois règles :

1. **Les normes actuelles brochent des copies gelées.** Les dépendances résident dans `contracts/standards/pinned/`. Le fait d'épingler un schéma de travail permettrait à la prochaine édition d'invalider une norme publiée.
2. **La version pinnée doit correspondre au fichier déclaré.** Schemas déclare `x-simai-version`, et lockfiles déclarent `version`. Validation rejette un pin qui associerait un numéro de version à deux fichiers différents.
3. **L'archive conserve les bytes publiés.** Une édition remplacée reste à `contracts/standards/history/<id>/<version>/standard.json` pour que les consommateurs existants puissent continuer à utiliser leurs broches.

La modification des octets épinglés d'une dépendance nécessite une nouvelle version standard, même si les exigences elles-mêmes sont inchangées.

### Comment le format est validé

`tests/standards.contract.test.mjs` fonctionne dans le framework de la [porte du propriétaire](/fr/guide/standards/framework-checks/#porte-du-propriétaire). Pour chaque enveloppe, il vérifie que :

- L'enveloppe correspond au schéma épinglé et ne contient pas de champs supplémentaires.
- Son chemin correspond à son identifiant et à sa version.
- Les ID des exigences sont uniques et les niveaux sont valides.
- La norme contient 15 à 20 exigences.
- Chaque fichier épinglé correspond à ses octets réels.
- Un enfant ne s'applique qu'aux types couverts par son parent et ne répète pas les exigences héréditaires.
- Les fichiers pin standards actuels ne proviennent que de `pinned/` et l'archive conserve les versions publiées.
- L'origine de la copie du schéma est enregistrée.

### Voir aussi

- [Qu’est-ce qu’une norme ?](#qu-est-ce-qu-une-norme) définit un standard de framework.
- [Carte des normes](/fr/guide/standards/map/) énumère les normes écrites dans ce format.
- [Porte du propriétaire](/fr/guide/standards/framework-checks/#porte-du-propriétaire) décrit les vérifications qui comprennent la validation du format.
