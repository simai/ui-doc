---
title: "Modification"
description: "Affiche l’ancienne et la nouvelle valeur d’un champ dans une phrase, dans une liste ou, pour un texte long, dans deux blocs dépliables."
---

# Modification

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

Affichez un changement tel que « Préparée → Remise au transporteur ». L’ancienne valeur apparaît dans une couleur atténuée et la nouvelle en gras. Cette présentation conserve la lisibilité d’une phrase et évite qu’un texte barré ne suggère une erreur ou une suppression. Le mot « vide » signale une valeur absente. Utilisez le composant dans une chronologie, la colonne « Modification » d’un journal, une notification ou un historique de versions.

## Exemple

:::example {id="smart-components/change/overview" label="Dans une phrase ou une liste" preview=sandbox}
:::

## Balisage

Pour un seul champ, renseignez les valeurs dans `before` et `after` et le nom du champ dans `label`.

```html
<p>Anna Kotova a modifié le statut
  <sf-change label="Statut" before="Préparée" after="Remise au transporteur"></sf-change></p>
```

Pour plusieurs champs modifiés ensemble, passez une liste de `{label, before, after}` dans `changes`. Utilisez un attribut JSON en HTML ou la propriété en JavaScript. Les nombres s’affichent sous forme de texte. `null` et les chaînes vides s’affichent comme « vide ».

```html
<sf-change layout="list"
  changes='[{"label":"Poids","before":"4,2 kg","after":"4,6 kg"},
            {"label":"Entrepôt","before":"Moscou-Nord","after":"Moscou-Sud"}]'></sf-change>
```

En l’absence de changement à afficher, l’élément reste vide et reçoit l’attribut `data-empty`.

## Variantes

### Dans une phrase

`layout` • valeur par défaut : `inline` • [référence](#attributs)

`inline` insère les deux valeurs directement dans la phrase. La flèche reste attachée au premier mot de la nouvelle valeur. Une valeur courte, par exemple « 4,6 kg », un numéro de téléphone ou un nom, reste sur la même ligne. Un texte plus long revient à la ligne. `show-label` affiche aussi le nom du champ (« Responsable : … »), utile dans une cellule ou une notification. Dans une phrase qui nomme déjà le champ, omettez-le.

:::example {id="smart-components/change/inline" label="Dans une phrase et avec le nom du champ" preview=sandbox}
:::

### Sous forme de liste

`layout` • valeur par défaut : `inline` • [référence](#attributs)

`list` présente ensemble les champs d’une mise à jour. Les noms occupent une colonne aussi large que le plus long et les valeurs figurent en regard. Sous 24rem, chaque nom passe au-dessus de ses valeurs.

:::example {id="smart-components/change/list" label="Quatre champs modifiés ensemble" preview=sandbox}
:::

### Texte long

`reveal` • valeur par défaut : `auto` • [référence](#attributs)

Au-delà de 80 caractères, le bouton « Afficher les modifications » ouvre deux blocs, « Avant » et « Après ». Le bouton « Masquer les modifications » les replie. `reveal="none"` conserve toujours les deux valeurs dans la phrase.

:::example {id="smart-components/change/long" label="Affichage dépliable ou dans la phrase" preview=sandbox}
:::

## Utilisation

### Confirmation d’une modification

[Confirmation d’une modification](/fr/smart/actions/confirm-change/) utilise ce même composant pour présenter les valeurs actuelles et proposées. Le lecteur retrouve ainsi la même présentation dans une demande de confirmation et dans l’historique.

:::example {id="smart-components/change-confirm/overview" label="Modification en attente de confirmation" preview=sandbox}
:::

## Accessibilité

- La flèche est décorative (`aria-hidden`). Un mot de liaison masqué entre les valeurs permet au lecteur d’écran d’annoncer le passage de « Préparée » à « Remise au transporteur ».
- La liste est une liste de descriptions (`dl`). Le terme est le nom du champ et la description contient les deux valeurs.
- Le bouton indique si les blocs sont dépliés (`aria-expanded`) et les désigne avec `aria-controls`. Chaque bloc porte un libellé, « Avant » ou « Après ».
- Une valeur absente est annoncée comme « vide ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `before` | chaîne de caractères | vide | — | Ancienne valeur sous forme de texte, ou « vide » si elle manque. Disponible uniquement comme attribut (C279) : `element.before` est une méthode native de `ChildNode`. En JavaScript ou dans l’îlot `data-sf-settings` fourni par le serveur, passez la liste `changes`, même pour une seule modification. L’îlot ignore `before` et avertit dans la console. |
| `after` | chaîne de caractères | vide | — | Nouvelle valeur sous forme de texte, ou « vide » si elle manque. Disponible uniquement comme attribut (C279) : `element.after` est une méthode native de `ChildNode`. En JavaScript ou dans l’îlot `data-sf-settings` fourni par le serveur, passez la liste `changes`, même pour une seule modification. L’îlot ignore `after` et avertit dans la console. |
| `label` | chaîne de caractères | vide | — | Nom du champ, par exemple « Statut ». `show-label` l’affiche devant les valeurs. Dans `layout="list"`, le nom de chaque champ constitue le terme de la liste. |
| `show-label` | oui/non | non | — | Affiche le nom, par exemple « Statut : », avant les valeurs dans une cellule ou une notification. Omettez-le si la phrase nomme déjà le champ. |
| `layout` | chaîne de caractères | `inline` | `inline`, `list` | `inline` insère « Préparée → Remise au transporteur » dans une phrase en gardant la flèche avec la nouvelle valeur. `list` affiche une liste de descriptions avec une colonne pour les noms. Sous 24rem, le nom passe au-dessus des valeurs. |
| `reveal` | chaîne de caractères | `auto` | `auto`, `none` | `auto` : en mode `layout="inline"`, les valeurs de plus de 80 caractères sont accessibles par le bouton « Afficher les modifications », qui ouvre les blocs « Avant » et « Après ». `none` conserve les deux valeurs dans la ligne. |
| `changes` | liste | `[]` | — | Modifications d’une même mise à jour, sous forme d’objets `{label, before, after}` pour `layout="list"`. Fournissez-les par propriété, dans un bloc JSON produit par le serveur ou dans l’attribut JSON `changes`. Les nombres s’affichent en texte ; `null` et la chaîne vide donnent « vide ». En mode `layout="inline"`, sans `before` ni `after`, le composant affiche le premier changement. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase, par exemple `icon-start` et `iconStart`. `template` a pour propriété `templateName`. `before` et `after` s’emploient uniquement comme attributs. En JavaScript, utilisez `changes`.

### Méthodes

Aucune méthode publique.

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-change>`, contrat `smart.change`, version `1.2.5` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Aucun rôle spécifique. Un libellé ou `aria-label` est recommandé. `Tab` atteint le bouton « Afficher les modifications » pour un texte long replié. `Enter` ou `Espace` déplie ou replie les valeurs. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/change` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-change` |

## Voir aussi

- [Heure](/fr/smart/content/time/) — date de la modification.
- [Chronologie](/fr/smart/content/list-timeline/) — événements d’une chronologie contenant des modifications.
- [Confirmation d’une modification](/fr/smart/actions/confirm-change/) — modification à confirmer.
