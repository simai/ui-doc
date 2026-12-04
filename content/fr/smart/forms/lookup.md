---
title: "Sélection par recherche"
description: "Permet de rechercher des personnes ou des objets par nom auprès du site et d’afficher les éléments sélectionnés sous forme de pastilles."
---

# Sélection par recherche

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

Ce champ recherche des personnes ou des objets par nom. Chaque résultat affiche un avatar, un nom et une description. L’utilisateur choisit une ou plusieurs valeurs et peut retirer chaque sélection. Comme le site répond aux recherches, la liste n’a pas besoin de tenir en mémoire sur la page.

## Exemple

Ajoutez des membres au groupe : saisissez une lettre, choisissez une personne puis retirez une pastille. Vous pouvez sélectionner jusqu’à trois personnes. Le journal sous l’exemple affiche les événements.

:::example {id="smart-components/lookup/overview" label="Membres" preview=sandbox log_console=true log_open=false}
:::

Donnez au champ un libellé et un nom pour le formulaire. Le site fournit les options.

```html
<sf-input-lookup label="Membres" name="members" multiple></sf-input-lookup>
```

## Quand l’utiliser

- **Longue liste de personnes ou d’objets** : membres, responsable, clients ou produits que l’on retrouve plus vite par leur nom que par défilement.
- **Options disponibles sur le site** : la page interroge le serveur au lieu de charger toute la liste.

## Quand choisir un autre composant

- **Sept options connues au maximum** : affichez-les directement avec [Boutons radio](/fr/smart/forms/radio/) ou [Liste déroulante](/fr/smart/navigation/dropdown/).
- **Texte libre** : utilisez [Champ de texte](/fr/smart/forms/inputs/).
- **Options indépendantes** : utilisez [Case à cocher](/fr/smart/forms/checkbox/).

## Usages courants

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute au libellé un bouton « ? » qui ouvre une explication complémentaire sans augmenter la hauteur de ligne. Son nom reprend le libellé, par exemple « En savoir plus : observateurs ». `hint` fournit une aide permanente sous le champ.

:::example {id="smart-components/lookup/help" label="Bouton « ? » à côté du libellé"}
:::

### Choix unique ou multiple

`multiple`, `max-items` • [référence](#attributs)

Sans `multiple`, le choix devient immédiatement la valeur et ferme la liste. Le champ affiche le nom sélectionné et un bouton pour l’effacer. Choisissez un responsable dans l’exemple.

:::example {id="smart-components/lookup/single" label="Responsable"}
:::

Avec `multiple`, les sélections forment des pastilles dans l’ordre des choix et la liste reste ouverte après chaque sélection, comme dans [exemple](#exemple). `max-items` limite leur nombre. Tout choix supplémentaire est refusé avec un message sous la liste, par exemple « 3 au maximum ».

### Recherche côté site

`provider`, `min-length`, `max-results`, `exclude` • valeur par défaut : `min-length="2"` • [référence](#attributs)

Le site répond via `provider`. L’exemple simule le délai du serveur. Saisissez « an » pour obtenir plus de cinq personnes et voir « Afficher plus », « zz » pour aucun résultat, « panne » pour une erreur avec nouvelle tentative et « hors ligne » pour une recherche indisponible. Impossible de s’inviter soi-même : Anna Petrova est exclue par `exclude`.

:::example {id="smart-components/lookup/provider" label="Recherche sur le site" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} ou {status: 'unavailable'}
};
```

| Réponse de `provider` | Affichage |
|:---|:---|
| `{items}` | résultats, ou « Aucun résultat » pour une liste vide |
| `{items, nextCursor}` | résultats et « Afficher plus » ; l’appel suivant reçoit `cursor` |
| `{status: 'unavailable'}` | message neutre signalant que la recherche est indisponible |
| erreur | message d’erreur avec bouton « Réessayer » |

- Si la saisie n’atteint pas `min-length` caractères, la liste indique combien il faut en saisir et n’interroge pas le fournisseur.
- Après le délai `debounce` (120 ms), le composant appelle `provider`. `signal` annule l’appel précédent et toute réponse arrivée trop tard est ignorée.
- `max-results` limite le nombre de résultats par appel. Une réponse de cette taille ne suffit pas à indiquer une suite : `nextCursor` le précise.
- `exclude` exclut des valeurs de chaque réponse, par exemple la personne connectée ou les membres actuels. Le composant applique le filtre.

Pour une courte liste fixe, fournissez toutes les options dans `options`. Le composant cherche alors localement sans `provider`, comme dans les autres exemples de la page. `options` et `exclude` sont disponibles comme propriétés ou en JSON dans un enfant `<script type="application/json" data-sf-settings>`. `provider` est disponible uniquement comme propriété.

### Éléments récents à la prise de focus

`suggest` • [référence](#attributs)

Avec `suggest`, placer le focus sur le champ vide lance une recherche vide et affiche les éléments récents ou fréquents renvoyés par le site. Sans `suggest`, le champ vide indique le nombre de caractères à saisir.

Pendant la recherche, les résultats précédents restent visibles mais atténués. Au-delà d’une seconde, un indicateur de recherche apparaît sous la liste. La partie correspondante du nom ou de la description apparaît en graisse moyenne.

:::example {id="smart-components/lookup/suggest" label="Éléments récents à la prise de focus" preview=sandbox log_console=true log_open=false}
:::

### Créer un élément

`create` • [référence](#attributs)

Avec `create`, une dernière ligne propose de créer le texte saisi si aucun résultat ni élément sélectionné ne correspond exactement. La sélection de cette ligne émet `sf-input-lookup-create` avec le texte. L’application crée l’élément et répond avec `detail.respond()`. Une nouvelle entrée est sélectionnée comme un résultat ordinaire ; une erreur apparaît sous la liste. `create="email"` propose d’ajouter une adresse uniquement lorsqu’il s’agit d’une adresse e-mail.

Dans l’exemple, saisissez « urgent » et choisissez de créer ce libellé. Avec « u », l’application refuse le nom car il comporte moins de deux lettres.

:::example {id="smart-components/lookup/create" label="Libellés avec création" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} ou {error}
});
```

### Sur téléphone

Sous le point de rupture `lg`, la liste s’ouvre dans un panneau au-dessus de la page. Le champ de recherche est en haut, puis viennent les résultats. « Terminé » ferme le panneau. Dans [exemple](#exemple), changez la largeur de l’aperçu pour essayer le format téléphone.

## Apparence

### Style

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

La présentation adapte le champ au fond, comme pour un [champ de texte](/fr/smart/forms/inputs/#style).

:::example {id="smart-components/lookup/appearance" label="Styles"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Choisissez la même taille que pour les autres champs du formulaire. La hauteur est celle des boutons et champs de texte correspondants.

:::example {id="smart-components/lookup/sizes" label="Tailles"}
:::

## États

### Erreur

`required`, `invalid`, `error-message` • [référence](#attributs)

`required` bloque l’envoi sans sélection. Le message sous le champ indique quel choix est attendu.

:::example {id="smart-components/lookup/state-error" label="Champ en erreur"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

La sélection est visible et envoyée avec le formulaire, sans recherche ni boutons de retrait.

:::example {id="smart-components/lookup/state-readonly" label="Lecture seule"}
:::

### Désactivé

`disabled` • [référence](#attributs)

Un champ désactivé n’autorise ni recherche ni modification. Sa valeur est exclue du formulaire.

:::example {id="smart-components/lookup/state-disabled" label="Champ désactivé"}
:::

## Utilisation en JavaScript

### Valeur et événements

`value` • [référence](#événements)

- Choix unique : `{value, label}` ou `null`.
- Choix multiple (`multiple`) : liste de `{value, label}` dans l’ordre des choix ou liste vide si rien n’est sélectionné.
- Une entrée peut contenir `caption` (description) et `avatar` (`{src}` ou `{initials}`). La sélection conserve ces informations pour afficher sa pastille sans nouvelle requête.
- Le formulaire envoie uniquement les valeurs, une entrée par valeur sélectionnée. Les libellés restent sur la page.

Le champ de référence dans la [fiche des propriétés](/fr/sets/view/properties/) utilise la même représentation.

| Événement | Déclenchement |
|:---|:---|
| `input` puis `change` | modification par l’utilisateur : sélection, retrait d’une pastille ou `Backspace` dans le champ de recherche vide |
| `sf-input-lookup-create` | l’utilisateur choisit la création d’un élément ; répondre via `detail.respond()` |

`detail` contient `{value, item, action}`, où `action` vaut `added`, `removed` ou `replaced`. Saisir une recherche ne modifie pas la valeur. Les affectations par script, la réinitialisation du formulaire et sa restauration par le navigateur n’émettent aucun événement. Le journal sous [exemple](#exemple) les affiche.

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Accessibilité

- Le champ de recherche a le rôle `combobox` avec `aria-expanded`, `aria-controls` et `aria-activedescendant`. La liste a le rôle `listbox` et ses lignes le rôle `option` avec `aria-selected`.
- Les flèches parcourent les lignes. `Home` et `End` vont au premier et au dernier résultat. `Enter` choisit la ligne. Un premier `Escape` ferme la liste, un second efface la recherche. `Backspace` dans un champ vide retire la dernière pastille.
- Le champ constitue un seul arrêt de `Tab`. `←` et `→` parcourent les pastilles. `Delete` et `Backspace` retirent la pastille active. Le lecteur d’écran annonce le nom, sa position et la touche de retrait, par exemple « Anna Petrova, 1 sur 3 ».
- Les états de recherche, d’absence de résultat, d’erreur et de limite sont annoncés sans interruption (`role="status"`).
- Cadre, hauteur et texte correspondent au [champ de texte](/fr/smart/forms/inputs/) de même taille.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille sur l’échelle de sf-input (1/3, 1/2, 1, 2, 3). Le cadre, les marges et le texte suivent cette taille. Les pastilles sont alignées sur le texte et les images de résultat mesurent une taille de moins. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled` | Présentation avec un cadre ou un fond plein, comme pour sf-input. |
| `label` | chaîne de caractères | vide | — | Libellé visible qui nomme le champ de recherche et la liste. À défaut, aria-label sur l’élément fournit le nom. |
| `placeholder` | chaîne de caractères | vide | — | Texte affiché dans le champ de recherche vide. |
| `hint` | chaîne de caractères | vide | — | Texte d’aide sous le champ qui décrit la zone de recherche. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `name` | chaîne de caractères | vide | — | Nom utilisé pour envoyer la valeur ou, en mode multiple, une entrée par valeur. Les libellés ne sont jamais envoyés. |
| `multiple` | oui/non | non | — | Choix multiple. Les pastilles suivent l’ordre des sélections et la liste reste ouverte. Sans cet attribut, le choix unique devient la valeur et ferme la liste. |
| `chips` | chaîne de caractères | `wrap` | `wrap`, `row` | Choix multiple uniquement. `wrap` affiche toutes les pastilles sur autant de lignes que nécessaire, pour les formulaires. `row` conserve une ligne et une pastille « +N » pour les autres (filtres, tableaux et fiches, C58). Cliquer sur « +N » ou placer le focus dans le champ affiche tous les choix. Quitter le champ les replie. |
| `max-items` | nombre | `0` | — | Avec `multiple` uniquement, nombre maximal de sélections. Tout choix supplémentaire est refusé avec un message visible. 0 signifie sans limite. |
| `min-length` | nombre | `2` | — | Nombre minimal de caractères avant d’interroger provider. En dessous, la liste indique le minimum sans lancer de requête. Pour les options locales dans options, toute longueur de requête est acceptée. |
| `suggest` | oui/non | non | — | Interroge le fournisseur avec une chaîne vide dès que le champ vide reçoit le focus pour afficher les sélections récentes ou fréquentes. min-length à 0 produit le même effet. Sans ces réglages, le champ vide affiche le nombre minimal de caractères avant d’interroger provider. |
| `max-results` | nombre | `20` | — | Limite demandée au fournisseur et nombre maximal de lignes d’une réponse. |
| `debounce` | nombre | `120` | — | Délai en millisecondes entre la dernière frappe et l’appel au fournisseur. |
| `maxlength` | nombre | `0` | — | Nombre maximal de caractères acceptés dans le champ de recherche. 0 signifie sans limite. |
| `create` | chaîne de caractères | vide | — | Création des valeurs. Un attribut vide ou item propose de créer le texte quand aucun résultat ni choix ne lui correspond exactement. email propose d’ajouter uniquement une adresse e-mail. Choisir la ligne émet sf-input-lookup-create avec le texte. L’application répond via detail.respond() avec une nouvelle entrée à sélectionner ou une erreur affichée et annoncée. Sans l’attribut ou avec false, la ligne est absente. |
| `required` | oui/non | non | — | Empêche l’envoi tant qu’aucune option n’est sélectionnée (value-missing). |
| `disabled` | oui/non | non | — | Désactive recherche, modification et focus et exclut la valeur du formulaire. Un fieldset désactivé produit le même effet. |
| `readonly` | oui/non | non | — | Affiche et envoie la sélection sans autoriser de modification : recherche et boutons de retrait sont masqués. |
| `invalid` | oui/non | non | — | La page signale l’erreur au moyen du style d’erreur, d’aria-invalid et du texte error-message sous le champ. |
| `error-message` | chaîne de caractères | vide | — | Remplace l’aide tant que le champ est en erreur. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du champ de recherche et de la liste en l’absence de libellé visible. |
| `options` | liste | `[]` | — | Liste fixe complète au format `[{value, label, caption?, avatar?, icon?}]`. La recherche est locale et n’appelle pas provider. Fournissez la propriété ou un bloc JSON dans la page (data-sf-settings). Le composant met en évidence la correspondance dans le nom ou la description. |
| `exclude` | liste | `[]` | — | Valeurs exclues des réponses et de `options`, par exemple l’utilisateur connecté ou les membres actuels. Propriété ou bloc JSON dans la page. |
| `provider` | Objet | `null` | — | Fonction asynchrone (query, {cursor, limit, signal}) renvoyant {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} ou {status: ’unavailable’}. notice affiche un message après les résultats (par exemple : les 20 premiers sont affichés, affinez la recherche). Une exception ou une promesse rejetée signale un échec. signal interrompt la requête précédente et sa réponse tardive est ignorée. Propriété uniquement. Les plages de match mettent en évidence le texte trouvé dans le nom et la description. Pour options, le composant les calcule lui-même. |
| `value` | Objet | `null` | — | Choix unique : {value, label} ou null. Choix multiple : liste de {value, label} dans l’ordre de sélection, vide sans sélection. L’entrée conserve la description et l’avatar. Définir la valeur par script ou via un attribut JSON n’émet aucun événement. Une valeur simple est recherchée dans options. |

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
| `search(query: string)` | oui/non | Définit la requête et ouvre la liste comme à la saisie, en lançant immédiatement la recherche. Renvoie false si le champ est désactivé ou en lecture seule. |
| `retry()` | oui/non | Relance le dernier appel à provider avec la même requête et le même curseur, comme le bouton « Réessayer ». Renvoie false si aucun appel ne peut être relancé. |
| `close()` | oui/non | Ferme la liste et annule la recherche en cours sans effacer la requête. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | Modification par sélection, retrait ou Retour arrière dans un champ vide. Précède change avec le même detail ; l’événement input natif du champ de recherche reste interne. |
| `change` | `{ value: object, item: object, action: string }` | L’utilisateur a sélectionné ou retiré une option. Émis une fois par action. detail.value est la nouvelle valeur, detail.item le choix ajouté ou retiré et detail.action vaut added, removed ou replaced. Les affectations par script, la réinitialisation et la restauration du formulaire n’émettent rien. Pour un élément créé, created vaut true. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | L’utilisateur a choisi la création. detail.text contient le texte sans espaces de début ou de fin et detail.kind vaut item ou email. Répondez immédiatement ou plus tard via detail.respond(answer) avec une entrée {value, label, caption?, avatar?, icon?} ou une promesse. Elle sera sélectionnée avec input et change, action added ou replaced et created à true. {error: message}, Error ou un message seul affiche une erreur annoncée sans interruption. Sans message, un texte par défaut indique l’échec. La ligne évite une seconde création tant qu’elle attend la réponse. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-lookup>`, contrat `smart.input-lookup`, version `1.19.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une zone de liste modifiable. Fournissez un libellé ou `aria-label`. La saisie effectue une recherche. `↓` ouvre la liste et descend, `↑` remonte, `Home` et `End` atteignent ses extrémités. `Enter` sélectionne et ferme la liste en choix unique. `Esc` ferme la liste, puis `Esc` efface la requête. `Backspace` dans le champ vide retire la dernière pastille. `Tab` parcourt les boutons de retrait et quitte le champ. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## Voir aussi

- [Liste déroulante](/fr/smart/navigation/dropdown/) convient à une liste courte et fixe sans recherche.
- [Champ de texte](/fr/smart/forms/inputs/) présente un champ de même taille et de même apparence.
