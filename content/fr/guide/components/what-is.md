---
title: "Qu’est-ce qu’un composant ?"
description: "Un composant est un élément d’interface réutilisable dont la structure HTML reste stable et dont le style suit le thème."
---

# Qu’est-ce qu’un composant ?

Cette page explique ce qu'est un composant, comment il charge, comment identifier ses parties dans le balisage, et comment ses styles fonctionnent.

## Qu’est-ce qu’un composant ?

Un composant vous donne un élément d'interface utilisateur prêt à utiliser qui suit le thème. Vous pouvez le réutiliser sur toutes les pages. Cette section décrit où les composants s'intègrent parmi les couches Framework.

Un **component** est un élément d'interface utilisateur réutilisable avec une structure HTML cohérente et un style intégré. Les boutons, entrées de texte, cases à cocher, alertes et onglets sont tous des exemples. Le composant définit à quoi ressemble l'élément et quelles parties il contient.

Les composants utilisent les éléments de base présentés plus haut dans le guide :

- **Tokens** fournir des couleurs, tailles, rayons d'angle, ombres et durées. Voir [Variables, couleurs et thèmes](/fr/guide/colour/) et [Dimensions, espacement, typographie et formes](/fr/guide/size-and-type/).
- **Utilités** arranger les pièces. Voir [Aménager les éléments dans le balisage](/fr/guide/utilities/layout/#disposer-les-éléments-d-un-composant-dans-le-balisage).
- **Component CSS** cartographie les variables des pièces et définit les variantes et les états.
- **JavaScript** gère des tâches qui nécessitent un script, telles que l'association d'une étiquette avec un champ, l'application d'un masque d'entrée ou la restauration de l'apparence initiale après une réinitialisation du formulaire.

Les composants lisent les mêmes jetons que le reste de la page, de sorte qu'ils s'adaptent lorsque le thème ou la langue change.

| Calque | Ce qu'il fournit | Exemple |
|:---|:---|:---|
| Utilité | Une seule propriété | `gap-2`, `flex`, `shadow-raised` |
| Composant | Structure et style pour un élément entier | `.sf-button`, `.sf-input` |
| Composant intelligente | Comportement, état et événements construits sur les mêmes classes | `<sf-button>` |

Les données et les décisions d'application restent avec leurs propriétaires respectifs. Le `<input>` natif détient la valeur de champ, le navigateur soumet le formulaire, et le projet traite les demandes de serveur.

**Voir aussi:** [Aménager les éléments dans le balisage](/fr/guide/utilities/layout/#disposer-les-éléments-d-un-composant-dans-le-balisage) pour la mise en page et [Composants intelligents](/fr/guide/smart-components/) pour le comportement construit sur les mêmes classes.

## Chargement d’un composant

Ajoutez la **classe racine au balisage**. [Loader](/fr/guide/connection/loader/) parcourt la page et charge automatiquement le CSS et le JavaScript correspondants. Chaque composant dispose d’une règle. Par exemple, `sf-button` dans un attribut `class` charge le bouton, et `sf-input` le champ de saisie.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Enregistrer les modifications</span>
</button>
```

Loader traite également le balisage ajouté ultérieurement, y compris le balisage reçu du serveur.

Un composant standard Javascript trouve ses propres éléments, y compris ceux nouvellement insérés, et initialise chaque élément une fois. Par exemple, un champ de formulaire attribue au contrôle un ID et associe son label et son conseil avec lui. Voir [Champs de formulaire](/fr/guide/components/form-fields/).

**Voir aussi :** [Comment fonctionne Loader](/fr/guide/connection/loader/) et [Comment charger les utilitaires](/fr/guide/utilities/loading/).

## Anatomie : racine, éléments internes, modificateurs et états

Chaque composant suit le même motif de nom. Un nom de classe vous indique s'il identifie la racine, une partie, une variante ou un état.

| Rôle | Modèle | Exemple |
|:---|:---|:---|
| Racine | `sf-<component>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Partie | `sf-<component>-<part>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modifier | `sf-<component>--<value>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Modificateur de taille | `sf-<component>--size-<step>` | `sf-button--size-1`, `sf-input--size-1/2` |
| État | Courte classe non préfixée ou état natif | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Catégorie partagée | Pas de préfixe spécifique à un composant | `sf-icon`, `radius-rounded` |

Loader reconnaît la classe racine. Les noms des éléments internes y ajoutent un seul trait d’union, comme dans `sf-input-label`, `sf-input-text`, `sf-input-field` et `sf-input-hint-text-wrap`. Les modificateurs utilisent deux traits d’union et sélectionnent une variante. Les classes d’état sont des mots courts séparés : un état comme l’erreur ou l’appui a la même signification d’un composant à l’autre.

Voici un champ complet:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">E-mail de travail</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">courrier</i>
    <input type="email" name="email" autocomplete="email" placeholder="Nom@exemple.com">
  </span>
  <span class="sf-input-hint-text-wrap">Utilisé uniquement pour les notifications</span>
</label>
```

La racine `sf-input` a deux modificateurs, l'un pour la taille et l'autre pour l'apparence. Ses pièces sont `sf-input-label`, `sf-input-text`, `sf-input-field`, et `sf-input-hint-text-wrap`. Le markup comprend également un partage `sf-icon` et les utilitaires `flex`, `flex-col`, `items-cross-center`, et `transition`.

**Les Utilitaires dans le balisage des composants font partie de sa structure.** Les Utilitaires définissent la direction et l'alignement des pièces. Gardez ces classes lors de la copie d'un exemple de référence afin que la mise en page se déplace.

Pour la liste complète des pièces et des modificateurs, voir **classes publiques** sur la page de référence du composant ( `/en/components/…`).

**Voir aussi :** [Définition de l'utilité](/fr/guide/utilities/what-is/#définition), [Paramètres des composants](/fr/guide/components/settings/#réglages-communs-aux-composants), et [États](/fr/guide/components/states/).

## Construction d’un composant

Les variables et les états changent l'apparence du composant par des variables. Les sections suivantes décrivent ces variables, les calques de cascade qui les appliquent et le répertoire source du composant.

### Variables du composant

Chaque partie lit **sa propre variable** pour des propriétés telles que la couleur et l’espacement intérieur. Les variables et les états changent la valeur de la variable :

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

Le nom de la variable indique l’élément concerné, comme dans `--sf-button--background-color`, `--sf-input-field--border-color` ou `--sf-checkbox-box--border-color`. Sa valeur provient d’une variable du système : rôle de couleur (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), niveau d’opacité ou niveau de taille. Les variantes, les états et les thèmes peuvent ainsi agir sur une même variable sans multiplier les déclarations concurrentes pour une propriété CSS.

Il existe deux types de variables de composants :

- Les **variables publiques** permettent de régler les couleurs, bordures, rayons et espacements exposés par le composant. Un seul trait d’union suit le nom du bloc, comme dans `--sf-badge-color` et `--sf-button-radius`. Les noms sont stables : leur renommage ou leur suppression doit être annoncé dans le journal des modifications. Le framework laisse ces variables sans valeur définie ; vous pouvez les fixer sur le composant ou un ancêtre. Elles modifient son apparence au repos, tandis que les styles de survol, de focus, de désactivation et d’erreur continuent de s’appliquer.
- **Les variables internes** ont deux traits après le nom du bloc, comme dans `--sf-button--background-color`. Les modificateurs définissent leurs valeurs et les parties composantes les lisent. Leurs noms et leur structure peuvent changer dans n'importe quelle version. Utilisez les variables publiques dans le CSS du projet.

```css
/* Boutons dans les cartes de tarification — avec un rayon de coin plus grand */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

Sur la fiche de chaque composant, **Variables → Configuration** énumère les variables publiques disponibles. Les variables internes figurent dans **Internals**. Pour revoir l’apparence de tout le projet, utilisez les variables communes. Pour une modification plus profonde d’un composant intelligent, utilisez son modèle. Voir [Modifier l’apparence](/fr/guide/colour/themes/#modification-de-la-conception).

### Couches de cascade

Le framework déclare ses couches dans cet ordre : `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`. Les fonds, les bordures et les couleurs appartiennent à `sf.paint`, placée avant les utilitaires : un utilitaire de couleur peut donc recolorer le composant. La géométrie appartient à `sf.components`, après les utilitaires. Les styles de survol, de focus, d’appui et de désactivation figurent dans `sf.states`. Cette dernière couche préserve la visibilité de l’état même si la variante utilise un sélecteur plus spécifique. Voir [Couches de cascade](/fr/guide/colour/cascade-layers/).

### Répertoire source du composant

Si vous lisez le code source Framework ou écrivez un composant pour cela, regardez dans `src/component/<name>/` :

| Fichier ou répertoire | Objet |
|:---|:---|
| `index.js` | Le point d'entrée qui importe les styles et le script du composant. |
| `rule.js` | Loader règle qui identifie la classe utilisée pour charger le composant. |
| `scss/` | Styles. `index.scss` importe les fichiers `_css__…` et tous les fichiers `_var__…`. |
| `js/` | Scénario du composant, si nécessaire. |
| `json/<root>.utility.json` | Liste facultative des utilitaires de mise en page appliqués aux pièces. Un exemple est `buttons/json/button.utility.json`. |
| `docs/docs.md` | Notes optionnelles du développeur couvrant le balisage, les options de configuration publique et les états. |

La distribution `ui` publiée est construite à partir de ces sources. Effectuer des modifications dans les fichiers sources. Voir [Source et fichiers construits](/fr/guide/connection/delivery/#sources-et-fichiers-compilés).

**Voir aussi :** [Couches de cascade](/fr/guide/colour/cascade-layers/) et [Source et fichiers construits](/fr/guide/connection/delivery/#sources-et-fichiers-compilés).
