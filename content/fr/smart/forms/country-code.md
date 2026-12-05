---
title: "Indicatif téléphonique"
description: "Permet de sélectionner un pays et de saisir un numéro de téléphone avec son indicatif et son masque. Le numéro est envoyé avec le formulaire."
---

# Indicatif téléphonique

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Ce champ téléphonique place un bouton avec un drapeau et un indicatif devant le numéro. Le masque de saisie s’adapte au pays choisi. Si la sélection d’un pays est inutile, utilisez un [champ de saisie](/fr/smart/forms/inputs/) avec un masque.

Pour obtenir le même rendu avec des classes CSS, consultez [Indicatif téléphonique](/fr/components/forms/country-code/). Le composant `<sf-input-country>` construit ce balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/country-code/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Donnez au champ un libellé, un nom pour le formulaire et un pays initial.

```html
<sf-input-country label="Téléphone" name="phone" iso2="FR"></sf-input-country>
```

`label` affiche le libellé du champ. Si `label` est omis, la ligne du libellé disparaît. Lorsque la page affiche déjà le libellé, par exemple dans un panneau où il figure à côté du champ, fournissez `aria-label`. Ce nom est transmis au champ natif sans afficher le libellé deux fois. Avec un libellé visible, `aria-label` est sans effet. `hint` affiche une aide sous le champ et `placeholder` montre un exemple de numéro lorsque le champ est vide. `required` rend le numéro obligatoire.

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute au libellé un bouton « ? » qui ouvre une explication complémentaire sans augmenter la hauteur de ligne. Son nom reprend le libellé, par exemple « En savoir plus : téléphone pour le coursier ». `hint` affiche une aide permanente sous le champ.

:::example {id="smart-components/country-code/help" label="Bouton « ? » à côté du libellé"}
:::

## Variantes

### Sélection du pays

`iso2`, `dial-code`, `fixed-country` • [référence](#attributs)

`iso2` définit le pays initial par son code à deux lettres et `dial-code` par son indicatif téléphonique. Par défaut, le bouton du drapeau permet de changer de pays. La flèche située après le drapeau indique qu’il ouvre la liste. `fixed-country` fixe le pays : la flèche et la liste disparaissent, mais l’indicatif reste devant le numéro.

:::example {id="components/country-code/smart-modes" label="Sélection du pays"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille : `1/2`, `1` ou `2`. Le libellé, le champ et l’aide conservent la même disposition à chaque taille.

:::example {id="components/country-code/smart-sizes" label="Tailles 1/2, 1 et 2"}
:::

### Masque de saisie

`use-mask`, `fixed-mask`, `mask-pattern` • [référence](#attributs)

`use-mask="true"` active le masque du numéro. Il provient des données du pays sélectionné et change avec lui. `fixed-mask` désactive les masques par pays et utilise le modèle commun de `mask-pattern`. Le masque facilite la saisie. Il appartient à l’application et au serveur de vérifier que le numéro existe.

:::example {id="smart-components/country-code/masks" label="Masque de saisie"}
:::

### Pays fréquemment choisis

`preferred` • [référence](#attributs)

`preferred` crée un groupe « Fréquemment choisis » en tête de liste. Indiquez les codes ISO séparés par des virgules, par exemple `FR,BE,CH`. Les deux derniers pays choisis au plus apparaissent en premier. Le groupe contient au maximum six lignes. Sans `preferred`, les pays apparaissent par ordre alphabétique et la langue de la page n’ajoute aucun groupe. Une valeur vide de `preferred=""` affiche uniquement les choix récents.

:::example {id="smart-components/country-code/preferred" label="Groupe « Fréquemment choisis»" preview=sandbox}
:::

### Liste de pays personnalisée

`iso2`, `label`, `max-items` • [référence](#attributs)

La propriété `countries` accepte un tableau d’objets avec les champs `iso2`, `code` ou `dialCode`, `label` et, éventuellement, `maskPattern`. Le répertoire intégré complète les champs manquants pour les codes ISO connus. `max-items` limite le nombre de pays. Affectez la propriété après l’enregistrement de l’élément, avec `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Liste de deux pays"}
:::

### Présentation

`root-class` ajoute des classes utilitaires de SIMAI Framework à la racine pour modifier le fond, les espacements et le rayon du conteneur. Le champ conserve son rayon standard.

:::example {id="components/country-code/smart-customization" label="Présentation"}
:::

## États

### Liste ouverte

`open` • [référence](#attributs)

`open` affiche la liste ouverte. Pour l’ouvrir par script, utilisez `setState({open: true})`.

:::example {id="smart-components/country-code/state-open" label="Liste de pays ouverte" preview=sandbox}
:::

### Désactivé

`disabled` • [référence](#attributs)

`disabled` désactive le champ et empêche l’ouverture de la liste.

:::example {id="smart-components/country-code/state-disabled" label="Champ désactivé"}
:::

## Comportement

### Valeur du formulaire

Un `<input type="tel">` natif portant `name`, `form` et `required` conserve le numéro. Il figure dans `FormData` et bénéficie de la vérification native du caractère obligatoire. Réinitialiser le formulaire rétablit le numéro et le pays initiaux.

:::example {id="components/country-code/smart-form" label="Valeur du formulaire"}
:::

### Drapeaux et langue

Par défaut, le drapeau est l’émoji du pays. `flag-base` indique un dossier d’images dans lequel le composant charge `<iso2>.svg`.

Les noms des pays et les libellés du champ suivent la langue de la page. Par exemple, une page portant `lang="fr"` affiche les libellés français. Les noms de pays peuvent provenir de la configuration, du dictionnaire ou d’Intl.DisplayNames, avec repli sur le nom anglais. Pour imposer une langue, définissez locale, par exemple `locale="fr"` ou `locale="en"`.

### Modification par script et événement

Après validation du numéro ou du pays, le champ natif émet `change`. Cet événement remonte via `<sf-input-country>` sans `detail`. Lisez le numéro dans `event.target.value`. La propriété `state` donne le pays et l’indicatif avec `value`, `iso2`, `dialCode`, `open` et `disabled`.

`setState()` accepte les mêmes champs. `iso2` change le pays et conserve la partie locale du numéro. `value` remplace le numéro et `open` ouvre la liste. Modifier le numéro ou le pays via `setState()` émet également `change`.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Numéro et pays par script" preview=sandbox log="change" log_open=false}
:::

## Accessibilité

- Fournissez dans `label` un libellé visible que le composant associe au champ du numéro. Si la page affiche déjà le libellé, utilisez `aria-label`.
- Le bouton du drapeau ouvre une liste à sélection unique. Les flèches, `Home`, `End` et les premières lettres d’un pays déplacent le focus sans modifier le numéro. `Enter` ou `Space` confirme le choix et `Escape` ferme la liste sans sélection. Dans les deux cas, le focus revient sur le bouton.
- `Tab` quitte le composant : la liste ne retient pas le focus. Un champ désactivé n’ouvre pas la liste.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du champ, sur la même échelle que sf-input (1/3, 1/2, 1, 2, 3). Le cadre, le drapeau et le numéro s’adaptent ensemble. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `label` | chaîne de caractères | vide | — | — |
| `required` | oui/non | non | — | Numéro obligatoire. L’indicatif du pays seul ne suffit pas. |
| `name` | chaîne de caractères | vide | — | Nom utilisé par le formulaire pour envoyer le numéro. |
| `hint` | chaîne de caractères | vide | — | — |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `invalid` | oui/non | non | — | État d’erreur. La bordure et le trait sous le champ prennent la couleur d’erreur. Le champ du numéro reçoit aria-invalid. |
| `error-message` | chaîne de caractères | vide | — | Message qui remplace l’aide sous le champ tant que la valeur est invalide. |
| `placeholder` | chaîne de caractères | — | — | — |
| `disabled` | oui/non | non | — | — |
| `locale` | chaîne de caractères | vide | — | Langue utilisée pour les noms de pays et les libellés du champ, par exemple `fr` ou `en`. Sans valeur explicite, le composant suit la langue de la page. Il prend notamment en charge le français. |
| `use-mask` | oui/non | non | — | — |
| `fixed-mask` | oui/non | non | — | Avec `use-mask`, le masque `mask-pattern` s’applique à tous les pays à la place des masques nationaux. |
| `hide-code` | oui/non | non | — | Masque l’indicatif devant le numéro. |
| `mask-style` | chaîne de caractères | `native` | — | — |
| `fixed-country` | oui/non | non | — | Fixe le pays indiqué par `iso2` ou `dial-code`. Le drapeau et l’indicatif restent visibles sans ouvrir de liste. |
| `iso2` | chaîne de caractères | vide | — | — |
| `dial-code` | chaîne de caractères | vide | — | — |
| `mask-pattern` | chaîne de caractères | vide | — | — |
| `flag-base` | chaîne de caractères | vide | — | — |
| `eager-flags` | oui/non | non | — | Charge tous les drapeaux à la création de la liste, sans attendre que leurs lignes deviennent visibles. |
| `show-mask-placeholder` | oui/non | non | — | — |
| `mask-placeholder-char` | chaîne de caractères | `_` | — | — |
| `max-items` | nombre | `0` | — | — |
| `preferred` | chaîne de caractères | vide | — | Facultatif. Liste de codes ISO séparés par des virgules (par exemple FR,BE,CH) pour le groupe « Fréquemment choisis ». Les deux derniers choix au plus apparaissent en tête et le groupe compte au maximum six lignes. En l’absence de cet attribut, le composant ne crée pas le groupe, quelle que soit la langue. Une valeur vide affiche uniquement les choix récents. |
| `value` | chaîne de caractères | vide | — | — |
| `open` | oui/non | non | — | — |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du champ téléphonique sans libellé visible. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `setState(nextState?: object)` | oui/non | Définit `disabled`, `open` (ou `active`), `value`, `iso2` et `dialCode`. Un nouveau `value` émet `input` et `change`. Renvoie `true` ou `false` si le champ n’a pas encore été rendu. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | Le numéro ou le pays a été validé. Écoutez cet événement, qui ne comporte pas de `detail`. |
| `input` | `null` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-country>`, contrat `smart.input-country`, version `1.11.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un champ de texte. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `Enter`, `Espace`, `Esc`, `↓`, `↑`, `Home` et `End`. La recherche accepte les premières lettres du nom. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## Voir aussi

- [Champ de texte](/fr/smart/forms/inputs/) convient aux numéros avec masque qui ne nécessitent pas de sélection de pays.
- [Indicatif de pays avec des classes CSS](/fr/components/forms/country-code/) présente le même champ en HTML statique.
- Recettes : [« Passer une commande »](/fr/recipes/edit/checkout/)
