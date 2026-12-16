---
title: "Avatars"
description: "Présente des avatars selon plusieurs modèles : personne avec source, groupe d’avatars, avatar avec libellé ou profil."
---

# Avatars

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Choisissez une composition pour afficher une personne et sa source, un groupe et le nombre de membres restants, une légende sur deux lignes ou un profil. Pour un avatar individuel, un avatar avec libellé ou une carte, utilisez [Avatar](/fr/smart/content/avatar/) : ce composant dispose d’un nom accessible et de toute l’échelle de tailles.

Pour les avatars, les groupes, les légendes et les cartes en HTML statique sans JavaScript, consultez [Avatars](/fr/components/content/avatars/).

## Exemple

:::example {id="smart-components/avatars/overview" label="Personne et source"}
:::

## Balisage

`template` choisit le modèle. Les autres attributs renseignent son contenu.

```html
<sf-avatar-group template="user" name="Anna Belova" source="simai.ru"></sf-avatar-group>
```

- `user` affiche l’image `image-url`, le nom `name` et la source `source` avec une icône de lien.
- `group` affiche les avatars fournis dans `avatars` et le nombre de membres supplémentaires donné par `avatars-more`.
- `label` affiche l’avatar `avatar-url` et deux lignes de texte : `label-text` et `label-second-text`.
- `profile` affiche l’image de profil avec une marque de vérification.
- `default` affiche un avatar fourni par `image-url`. `active` ajoute un indicateur de présence et `check` une marque de vérification.

Les modèles `default`, `group`, `label` et `profile` produisent les classes `sf-avatar-round`, `sf-avatar--image`, `sf-avatar-cir`, `sf-avatar-check` et `sf-avatar-profile`, absentes des feuilles de style de cette version. Leurs avatars apparaissent donc sans forme ni taille prédéfinies. Le modèle `user` affiche l’image et le texte en HTML standard. Pour un avatar seul ou accompagné d’un libellé, utilisez `<sf-avatar>`.

## Comportement

### Fournir les données dans un attribut

Renseignez les attributs séparément ou fournissez-les ensemble. `fields` accepte un objet JSON dont les clés sont en camelCase ou snake_case (`imageUrl`, `label_text`, `avatars`). `property` reçoit les tailles au format JSON (`roundSize`, `labelSize`, `profileSize`). Un attribut explicite prime sur la valeur du JSON. Les tailles acceptent les paliers `1/4`, `1/3`, `1/2`, `2` et `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg"}, {"imageUrl": "/team/ivan.jpg"}]'
  avatars-more="5"></sf-avatar-group>
```

## Accessibilité

- Les images sont décoratives dans tous les modèles (`alt=""`). Le texte visible identifie la personne : `name` dans le modèle `user` et `label-text` dans le modèle `label`.
- Les avatars des modèles `default`, `group` et `label` sont des boutons dépourvus de nom accessible, sans attribut pour en fournir un. Si l’avatar ouvre un profil, utilisez `<sf-avatar>` avec `aria-label`.
- Dans le modèle `group`, le nombre de membres restants constitue le texte du bouton. Indiquez aussi le nombre total de participants à côté du groupe.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `fields` | chaîne de caractères | vide | — | Objet JSON correspondant aux attributs suivants : imageUrl, avatarUrl, avatarSize, active, check, name, source, labelText, labelSecondText, avatars et avatarsMore. Un attribut explicite prime sur la valeur correspondante dans le JSON. |
| `property` | chaîne de caractères | vide | — | Objet JSON pour les tailles également disponibles via `round-size`, `label-size` et `profile-size`. |
| `image-url` | chaîne de caractères | vide | — | Image des modèles default, user et profile. |
| `avatar-url` | chaîne de caractères | vide | — | Image du modèle label. |
| `avatar-size` | chaîne de caractères | vide | — | Taille de l’avatar dans les modèles default et user, de 1/4 à 3. Les anciennes valeurs tiny, small, big et extra_big sont toujours acceptées. |
| `check` | oui/non | non | — | Ajoute la marque de vérification à l’avatar du modèle par défaut. |
| `name` | chaîne de caractères | vide | — | Nom de la personne dans le modèle user. |
| `source` | chaîne de caractères | vide | — | Source affichée sous le nom avec une icône de lien dans le modèle user. |
| `label-text` | chaîne de caractères | vide | — | Titre du modèle label. |
| `label-second-text` | chaîne de caractères | vide | — | Ligne sous le titre du modèle label. |
| `avatars-more` | chaîne de caractères | vide | — | Nombre de personnes du groupe absentes de la liste. Il s’ajoute au compteur « +N » et au nombre de participants dans le nom accessible du groupe. Sans liste de membres à ouvrir, « +N » reste du texte. Une courte chaîne fournie à la place du nombre s’affiche telle quelle. |
| `round-size` | chaîne de caractères | vide | — | Taille des avatars pour `group` et, si elle est fournie, pour le modèle par défaut. Les avatars se chevauchent de 4 px jusqu’à `1` et de 8 px pour `2` et `3`. Le liseré de séparation reprend celui de l’indicateur de présence, soit 2 px à partir de `1/2` (C132). |
| `label-size` | chaîne de caractères | vide | — | Taille de l’avatar du modèle label. |
| `profile-size` | chaîne de caractères | vide | — | Taille de l’avatar du modèle profile : 2 ou 3. Les anciennes valeurs small et big sont toujours acceptées. |
| `active` | oui/non | non | — | Ajoute l’indicateur de présence à l’avatar du modèle par défaut. Si check est également défini, la marque de vérification est prioritaire. |
| `avatars` | liste | `[]` | — | Membres du groupe (C152 (6)). Chaque membre peut fournir une image, prioritaire sur les initiales (`text`), un nom, un état de présence (`online`, `away`) et une teinte nommée. Le nom sert de nom accessible et d’infobulle, et permet de déterminer les initiales et la teinte. Jusqu’à quatre avatars sont affichés. Au-delà, la cinquième position accueille un bouton « +N » qui ouvre la liste complète. L’attribut accepte également un tableau au format JSON. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-avatar-group>`, contrat `smart.avatar-group`, version `1.5.3` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe, avec un nom fourni par le composant. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/avatar-group` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-avatar-group` |

## Voir aussi

- [Avatar](/fr/smart/content/avatar/) — avatar individuel avec nom, état et libellé.
- [Avatars](/fr/components/content/avatars/) — avatars avec les classes CSS.
