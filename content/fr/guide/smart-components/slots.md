---
title: "Emplacements"
description: "Fournissez du contenu par un emplacement simple, remplacez la valeur d’un réglage par le contenu d’un emplacement ou déclarez des exigences d’interface et des emplacements par enregistrement."
---

# Emplacements

Un emplacement permet à la page d’insérer du texte, des boutons, un bloc entier ou une partie répondant à une interface précise. Les parties comme les assemblages peuvent déclarer des emplacements. La page conserve la maîtrise du contenu qu’elle y insère.

## Déclaration

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Edit record">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Annuler</button>
  </div>
</sf-modal>
```

| Zone | Signification |
|:---|:---|
| `default` | Reçoit du contenu sans attribut `slot`. |
| `replaces` | Donne la priorité du contenu de l’emplacement sur le texte de la configuration nommée. |
| `accepts` | Spécifie l'interface qu'une partie doit implémenter pour remplir le emplacement. |
| `each` | Répéte l’emplacement pour chaque enregistrement. |
| `bind` | Déclare des liens pour la partie insérée, tout comme pour un rôle. |

## Emplacements simples

- Le composant ** déplace les nœuds existants** en place. Il ne les copie ni ne les reconstruit à partir d'une chaîne HTML. Cela préserve l'identité des nœuds, l'état et les gestionnaires d'événements attachés à la page.
- Les événements du contenu de l’emplacement appartiennent à la page. Ils ne déclenchent pas les règles du composant.
- Pour demander quelque chose à un assemblage, le contenu de l’emplacement simple invoque une action publique avec `data-sf-action="<host ID>.<action>"`. Les règles de l'assemblage sont internes.

## Les emplacements qui acceptent une partie

> ** Support de l'exécution.** La norme définit ces emplacements. L'exécution de l'assemblage ne lie pas encore les pièces dans les emplacements avec `accepts` ou `each`, ou émettre les refus `needs-template` et `unknown-slot`.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Interface requise.** Définir `accepts` sur `<name>@<major version>`. Ceci peut identifier un trait partagé ou un répertoire d'interface avec la même structure.
- **Contenu de correspondance.** Le manifeste de contenu doit lister l'interface et la version principale correspondante dans `"implements"`. Il doit également déclarer chaque réglage, événement, et le champ de charge utile d'événement requis par l'interface, avec les types correspondants.
- **Noms d'événement.** L'interface détermine le nom, `sf-<interface>-<verb>`, indépendamment de la balise d'élément inséré.
- **Lorsque la validation est en cours.** L'assemblage attend que l'élément personnalisé inséré soit défini avant de le vérifier. Le délai par défaut est de 1,5 secondes.
- **Bindings.** Un slot avec `accepts` utilise `bind` comme un rôle. La partie insérée prend le rôle `<slot>`, et les règles écoutent pour `<slot>.<event>`.
- **Utilisation de l'interface sur un rôle.** Un rôle d'assemblage peut déclarer la même exigence avec `"accepts": "<name>@<major version>"`. Un composant de paquet partenaire peut rejoindre un ensemble SIMAI par un emplacement ou un rôle qui accepte son interface. Voir [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/).

## Contenu refusé

La norme définit les raisons de refus suivantes pour les emplacements `accepts` et `each`. Le temps d'exécution ne les émet pas actuellement.

Selon la norme, le contenu qui échoue à la vérification de l'interface ou qui cible un créneau non déclaré est refusé:

- L'assemblage saute le placement et la fixation.
- Le contenu reste caché dans l'hôte avec l'attribut `data-sf-refused="<reason>"`.
- Le journal enregistre l’emplacement, l'étiquette et la raison.

| Motif | Signification |
|:---|:---|
| `no-interface` | Le manifeste n'a pas de déclaration `implements`. |
| `other-interface` | La pièce implémente une interface différente. |
| `major-mismatch` | La version principale de l'interface diffère. |
| `missing-setting` | Il manque un réglage d'interface requis. |
| `missing-event` | Un événement d'interface requis manque. |
| `carries-mismatch` | Un champ de charge utile d'un événement a le mauvais type. |
| `not-defined` | L'élément n'était pas défini avant le délai. |
| `needs-template` | Un slot par enregistrement a reçu autre chose qu'un `<template>`. |
| `unknown-slot` | Le composant ne déclare pas de créneau avec ce nom. |

## Emplacements par enregistrement

> ** Support de l'exécution.** La norme définit les emplacements par enregistrement. L'exécution de l'assemblage ne lie pas encore les pièces dans les emplacements avec `accepts` ou `each`, ou émettre les refus `needs-template` et `unknown-slot`.

Un noeud DOM ne peut occuper qu'une ligne à la fois. Un emplacement par enregistrement crée donc une instance d'un modèle pour chaque enregistrement.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

L'exemple suivant utilise `sf-record-list` et `sf-row-tools` comme balises illustratives. Ni dans la distribution.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- Un emplacement avec `"each": "<list key>"` accepte un seul `<template>`. La norme spécifie `needs-template` pour d'autres contenus.
- L’assemblage crée une instance du modèle par enregistrement et lui applique la correspondance `bind` de l’emplacement, par exemple `"settings.record-id": "entry.id"`.
- Les cas sont claqués par l'identification de l'enregistrement et survivent aux rerenders.
- Seule l'interface déclarée est liée. Les instances n'héritent pas des gestionnaires d'événements joints à la page.
- La partie dans chaque instance prend le rôle `<slot>[<record ID>]`.
- Un emplacement avec `each` et aucun `accepts` ne fait que répéter le contenu fourni.

## Voir aussi

- [Assemblages](/fr/guide/smart-components/assemblies/) décrit les rôles et les liaisons que les liaisons de emplacements suivent.
- [Studio](/fr/guide/smart-components/studio/) montre les emplacements dans l'arbre des pièces.
- [Vérifications](/fr/guide/smart-components/quality/) couvre la validation des emplacements.
