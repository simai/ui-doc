---
title: "Cycle des modifications"
description: "Découvrez comment le framework déprécie un nom public, programme sa suppression et consigne les adaptations à apporter au projet."
---

# Cycle des modifications

Lorsqu’un nom public change (attribut, valeur, événement, classe, token, utilitaire, option, propriété ou composant), le framework consigne son remplaçant et annonce la date de suppression. L’ancien nom fonctionne pendant une période de compatibilité. Pour appliquer ces changements, consultez [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).

Le dépôt `ui-source` définit les règles de ce cycle dans `contracts/lifecycle-policy.json` et la norme `simai.change-lifecycle`.

## Suppression programmée

Un nom déprécié reçoit une **date de suppression**. Elle est annoncée dès la dépréciation. Le projet connaît ainsi l’échéance pour adopter le nom canonique, quelle que soit la numérotation des versions.

## Deux étapes

1. **Compatibilité** (`compat`). L’ancien nom fonctionne grâce à un alias. Le journal précise le remplacement et la date de suppression. Les exemples de la documentation utilisent le nom canonique. La fiche de chaque composant répertorie ses anciens noms dans un tableau. Lorsqu’un composant lit un alias sur une page, il le consigne dans `SF.deprecations`. Les avertissements dans la console sont désactivés par défaut. Voir [Repérer les anciens noms sur une page](#repérer-les-anciens-noms-sur-une-page).
2. **Suppression** (`removed`). La distribution ne contient plus le code de l’ancien nom. Le composant cesse de le lire et de le consigner dans `SF.deprecations`. L’entrée du journal reste disponible pour permettre la mise à jour depuis une version antérieure.

## Calendrier des suppressions

**Les suppressions ont lieu le premier jour du mois.**

- Supprimez un nom lors du **premier nettoyage intervenant au moins 30 jours après sa dépréciation**.
- Chaque entrée peut recevoir **une seule prolongation de 30 jours au maximum**. Avant l’échéance, indiquez le produit encore dépendant de l’ancien nom et sa date de migration.
- **Sept jours avant le nettoyage**, les contrôles signalent les suppressions imminentes par un avertissement sans faire échouer la vérification.

Ainsi, le délai de 30 jours suivant le 9 octobre expire le 8 novembre. Le prochain nettoyage a lieu le **1ᵉʳ décembre**. Un nom déprécié le 30 septembre est supprimé le 1ᵉʳ novembre.

Une entrée de compatibilité en retard bloque la publication d’une version. La distribution respecte ainsi les dates annoncées.

## Journal des modifications

Le **journal des modifications** est le fichier lisible par machine `contracts/changes/journal.json` du [dépôt public `simai/ui-source`](https://github.com/simai/ui-source). Il suit le format `simai.change-journal`. Le journal et l’[outil `sf-upgrade`](/fr/guide/connection/updating/#l-outil-sf-upgrade) résident dans `ui-source`. La distribution `ui` omet le journal. Ce fichier, alimenté par ajout d’entrées, répertorie toutes les modifications qui nécessitent une intervention dans le projet.

L’objet JSON contient trois champs : le nom du format, la référence à la politique de gestion des changements et la liste des entrées :

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Les scripts lisent les entrées dans `records`. Chacune donne les informations suivantes :

| Champ | Signification |
|:---|:---|
| `id`, `summary`, `recorded_on` | Nature de la modification, motif et date d’enregistrement |
| `kind` | Partie de l’API concernée : `attribute`, `value`, `event`, `class`, `token`, `utility`, `option`, `property`, `component`, `behaviour`, `format` (nom de format de données) ou `global` (nom exposé sur `window.SF`) |
| `items` | Ancien nom (`from`), son remplaçant (`to`) et `component` concerné. Si `component` est omis, l’entrée s’applique à tous les composants. |
| `deprecated_on`, `remove_after` | Dates de dépréciation et de suppression. L’entrée s’applique aux versions dont le journal source la contient déjà. Le champ `build_inputs.source.commit` de la fiche de version identifie ce journal. |
| `stage` | `compat` ou `removed` |
| `rewrite` | Réécriture automatique telle que `rename-attribute`, `rename-value`, `rename-event`, `rename-class` ou `replace-component`. Utilisez `manual` pour une intervention manuelle et `none` si rien n’est à remplacer. |
| `examples`, `manual` | Exemple avant/après et instructions pour les modifications manuelles |
| `extended_to`, `extension_reason` | Nouvelle échéance et motif d’une éventuelle prolongation |
| `removed_on`, `removed_in_pair` | Date et version de suppression |

Cet extrait contient un composant dans `items` :

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

Consultez `rewrite` pour savoir si la modification est automatisable, `remove_after` pour l’échéance et `examples` pour le code attendu. Voir l’[exemple d’application d’une entrée du journal](/fr/guide/connection/updating/#exemple-d-application-d-une-entrée-du-journal).

Consultez le journal lui-même pour la liste à jour des entrées. Elle évolue chaque mois.

## Repérer les anciens noms sur une page

Les composants intelligents consignent les attributs et valeurs dépréciés qu’ils lisent via des alias. Dans le navigateur, consultez la liste :

```js
SF.deprecations.list();
```

Chaque ligne précise le composant, la nature du nom (attribut ou valeur), l’ancien nom, son remplaçant canonique et le nombre d’occurrences. Pour activer les avertissements de la console, ajoutez cet attribut à l’élément racine :

```html
<html data-sf-deprecations="warn">
```

Vous pouvez aussi définir `SF.deprecations.warn = true`.

La liste couvre les situations suivantes :

- `SF.deprecations` est disponible dès l’exécution de `core.js`, même sur une page sans composants intelligents. Les entrées apparaissent lorsque des composants lisent d’anciens noms.
- Elle couvre les attributs et leurs valeurs interprétés par les composants intelligents.
- Seuls les noms lus par un alias y figurent. Certains composants traitent directement les anciens noms, qui échappent alors au signalement, même avec `data-sf-deprecations="warn"`. C’est le cas d’une valeur d’état transmise par `scheme` sur `sf-badge`. La colonne d’état du tableau des anciens noms indique quels alias sont signalés. Pour un contrôle complet, exécutez `sf-upgrade` même si la liste est vide.
- Utilisez [`sf-upgrade`](/fr/guide/connection/updating/#l-outil-sf-upgrade) pour repérer dans les sources les anciennes classes, les anciens utilitaires, tokens et noms d’événements. Par exemple, l’entrée `token-heading-font-unused` supprime de Core les variables inutilisées `--sf-heading--font-family`, `--sf-heading--font-weight` et `--sf-heading--font-style` après le 1ᵉʳ décembre 2026. Pour les titres (`h1` à `h6` et `sf-h-1` à `sf-h-6`), utilisez `--sf-heading--family` et `--sf-heading--weight`. Pour les grands titres `sf-display-*`, utilisez `--sf-display--family` et `--sf-display--weight` ou appliquez une classe du projet au titre. Transférez les réglages vers ces variables, puis retirez les anciennes du thème du projet. Voir [Toutes les variables](/fr/guide/colour/all-tokens/).
