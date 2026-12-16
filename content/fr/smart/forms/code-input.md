---
title: "Code de vérification"
description: "Permet de saisir, de coller ou de remplir automatiquement un code à usage unique reçu par message, par e-mail ou dans une application."
---

# Code de vérification

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Ce champ affiche chaque caractère du code à usage unique dans une case et envoie une seule valeur avec le formulaire. Utilisez-le lorsque l’utilisateur saisit ou colle un code reçu par message, par e-mail ou depuis une application d’authentification. Pour un mot de passe ou un code PIN que l’utilisateur choisit lui-même, utilisez un [champ de texte](/fr/smart/forms/inputs/) avec `input-type="password"`.

Pour obtenir le même rendu avec des classes CSS, consultez [Code de vérification](/fr/components/forms/verification/). Le composant `<sf-input-code>` construit ce balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/code-input/overview" label="Six chiffres reçus par message" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Balisage

Le balisage minimal comprend l’élément avec `label` et `name`.

```html
<sf-input-code label="Code reçu par message" name="code"></sf-input-code>
```

- Un seul champ natif portant le nom `name` et l’attribut `autocomplete="one-time-code"` fournit la valeur au formulaire. Le remplissage automatique du navigateur et WebOTP peuvent ainsi insérer le code entier.
- En l’absence de libellé visible, `aria-label` nomme le groupe et le champ.
- `hint` indique le nombre de caractères et la provenance du code.

## Variantes

### Style

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

`appearance="bordered"` (par défaut) délimite les cases par une bordure. `appearance="filled"` applique une couleur de fond aux cases et ajoute une bordure lorsque le champ a le focus.

:::example {id="smart-components/code-input/appearance" label="Styles bordered et filled"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille du champ : `1/2`, `1` ou `2`.

:::example {id="smart-components/code-input/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Caractères

`mode` • valeur par défaut : `numeric` • [référence](#attributs)

`mode="numeric"` (par défaut) accepte les chiffres et affiche le clavier numérique. `mode="alphanumeric"` accepte les lettres latines et les chiffres. Les autres caractères sont ignorés, y compris lors d’un collage.

:::example {id="smart-components/code-input/mode" label="Codes numériques et alphanumériques"}
:::

### Jeu de caractères et groupes personnalisés

`charset`, `uppercase`, `groups` • [référence](#attributs)

`charset` remplace `mode` par votre propre jeu de caractères. Vous pouvez ainsi exclure les signes qui se ressemblent, comme 0, O, 1 et I. `uppercase` convertit les lettres en majuscules pendant la saisie et le collage : coller `ab12cd` produit `AB12CD`. `groups` répartit les cases en groupes, par exemple 3 + 3 ou 4 + 4. Le séparateur est purement visuel : il ne fait partie ni de la valeur ni du texte copié ou annoncé par le lecteur d’écran.

:::example {id="smart-components/code-input/charset" label="Groupes et jeu de caractères personnalisé"}
:::

### Longueur

`length` • valeur par défaut : `6` • [référence](#attributs)

`length` définit la longueur du code, de 1 à 12 caractères. Chaque caractère occupe une case.

Les cases se rétrécissent pour tenir dans la colonne, avec une largeur minimale de 28 px. Huit cases tiennent ainsi dans une colonne de 328 px sur téléphone.

:::example {id="smart-components/code-input/length" label="Codes de 4, 6 et 8 caractères"}
:::

### Code masqué

`mask` • [référence](#attributs)

`mask` remplace chaque caractère par un point. Le champ devient un champ de mot de passe et le lecteur d’écran ne prononce pas le code.

:::example {id="smart-components/code-input/mask" label="Code affiché sous forme de points"}
:::

## États

### Erreur

`invalid`, `error-message` • [référence](#attributs)

Si l’application refuse le code, définissez `invalid` et `error-message`. Les cases et le message prennent la couleur d’erreur et le champ reçoit `aria-invalid`. Il appartient également à l’application de lever l’erreur.

:::example {id="smart-components/code-input/state-error" label="Code refusé"}
:::

### Désactivé

`disabled` • [référence](#attributs)

`disabled` empêche la saisie et exclut la valeur de l’envoi du formulaire.

:::example {id="smart-components/code-input/state-disabled" label="Champ désactivé"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

`readonly` affiche le code sans permettre sa modification.

:::example {id="smart-components/code-input/state-readonly" label="Champ en lecture seule"}
:::

## Comportement

### Saisie et collage

Les cases représentent visuellement un seul champ natif. Seule la case active affiche le curseur et la bordure de focus. Chaque caractère saisi remplit la case suivante. `Backspace` revient en arrière et efface un caractère. Coller un code remplit toutes les cases : les caractères non autorisés ou en trop sont ignorés. Le code peut être sélectionné et copié comme du texte ordinaire. Le navigateur et le remplissage à partir d’un SMS sur téléphone insèrent eux aussi le code entier.

Dans l’exemple ci-dessous, collez `246 810`. L’espace est ignorée et le code remplit les cases.

### Validation du code et événements

Lorsque toutes les cases sont remplies, le composant émet `sf-input-code-completed` avec `value`, une seule fois pour chaque code complet. L’application vérifie le code et décide quand envoyer le formulaire. Les événements natifs `input` et `change` remontent depuis le champ interne sans `detail`.

L’exemple accepte le code `246810`. Si l’utilisateur en saisit un autre, l’application le refuse et le champ affiche une erreur. Une nouvelle saisie lève l’erreur. Le journal sous l’exemple affiche les événements.

:::example {id="smart-components/code-input/verify" label="Vérifier le code" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'Code incorrect');
});
```

## Accessibilité

- `label` (ou `aria-label`) donne son nom au groupe de cases et au champ.
- Lorsqu’on change de case, une zone d’annonce discrète indique la position, par exemple « chiffre 3 sur 6 ». Pour un code alphanumérique, elle annonce « caractère ».
- `←` et `→` déplacent le curseur d’une case. `Home` et `End` atteignent respectivement la première et la dernière case. `Backspace` et `Delete` effacent un caractère.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `length` | nombre | `6` | — | Longueur du code, de 1 à 12 caractères. Chaque caractère occupe une case. |
| `default-value` | chaîne de caractères | vide | — | Code rétabli à la réinitialisation du formulaire. Sert de valeur initiale en l’absence de value. |
| `name` | chaîne de caractères | vide | — | Nom du champ utilisé pour envoyer la valeur avec le formulaire. |
| `mode` | chaîne de caractères | `numeric` | `numeric`, `alphanumeric` | numeric accepte les chiffres et ouvre le clavier numérique. alphanumeric accepte les lettres latines et les chiffres. charset remplace ce réglage. Tout autre caractère est ignoré à la saisie et au collage. Le champ interne n’a pas de pattern : pour un code incomplet, le composant signale too-short dans la langue de la page. |
| `charset` | chaîne de caractères | vide | — | Jeu de caractères autorisés. Indiquez chaque caractère une seule fois, par exemple 23456789BCDFGHJKMNPQRTVWXY pour exclure 0, O, 1 et I. Cet attribut remplace mode. Si le jeu ne contient que des chiffres, le champ ouvre le clavier numérique et chaque case est annoncée comme un chiffre. |
| `uppercase` | oui/non | non | — | Convertit les lettres en majuscules avant de les valider. Par exemple, coller ab12cd produit AB12CD. Le clavier propose des majuscules (autocapitalize characters). Utilisez cette option avec un alphabet en majuscules pour accepter aussi les lettres minuscules. |
| `groups` | nombre | `0` | — | Nombre de cases par groupe : 3 produit 3 + 3 et 4 produit 4 + 4. Accepte une valeur de 2 à 6, inférieure à la longueur du code. La valeur par défaut, 0, supprime le séparateur. Celui-ci est purement visuel : il est absent de la valeur, du presse-papiers et des annonces du lecteur d’écran. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille des cases et de leur texte, sur la même échelle que sf-input (1/3, 1/2, 1, 2, 3). |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled` | bordered sépare les cases par des bordures. filled leur donne une couleur de fond et affiche une bordure tant que le code a le focus. |
| `label` | chaîne de caractères | vide | — | Libellé visible qui nomme le groupe et le champ. |
| `hint` | chaîne de caractères | vide | — | Texte sous les cases indiquant la longueur du code et sa provenance. |
| `help` | chaîne de caractères | vide | — | Explication accessible avec le bouton « ? » (sf-help-mark, style C133), à la suite du libellé (C153 (8)), comme `help` sur sf-input. Le bouton utilise la même taille que le libellé, une taille en dessous de la valeur, sans modifier la hauteur de la ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans explication ou sans libellé, le bouton n’apparaît pas. |
| `required` | oui/non | non | — | Le formulaire requiert un code complet. |
| `disabled` | oui/non | non | — | — |
| `readonly` | oui/non | non | — | — |
| `invalid` | oui/non | non | — | Code refusé. Les cases et l’explication prennent la couleur d’erreur et le champ reçoit aria-invalid. L’application active et désactive cet état. |
| `error-message` | chaîne de caractères | vide | — | Remplace l’explication tant que le champ est en erreur et sert de message aria-errormessage. |
| `mask` | oui/non | non | — | Remplace chaque caractère par un point. Le champ devient un champ de mot de passe pour éviter que le lecteur d’écran ne prononce le code. |
| `value` | chaîne de caractères | vide | — | Code saisi. Si l’attribut définit sa valeur, il reflète ensuite les modifications de l’utilisateur. La valeur est normalisée selon le mode et la longueur. |
| `aria-label` | chaîne de caractères | vide | — | Nom du groupe et du champ en l’absence de libellé visible. |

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
| `getInputElement()` | objet ou valeur vide | Renvoie le champ interne ou `null` tant qu’il n’a pas été rendu. |
| `focus(options?: object)` | vide | Place le focus dans le champ. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `input` | `null` | Le code a changé après une saisie, un collage ou un remplissage automatique. La valeur est déjà filtrée et limitée à la longueur prévue. L’événement ne comporte pas de `detail`. |
| `change` | `null` | Le champ a perdu le focus et le code diffère de celui qu’il contenait à la prise de focus. Le champ natif émet l’événement une seule fois, sans detail. |
| `sf-input-code-completed` | `{ value: string }` | Toutes les cases sont remplies après une modification de l’utilisateur. Le composant émet l’événement une fois par code complet, après input. Il n’envoie pas lui-même le formulaire. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-code>`, contrat `smart.input-code`, version `1.9.5` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home` et `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-code` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-code` |

## Voir aussi

- [Champ de texte](/fr/smart/forms/inputs/) convient aux mots de passe et codes PIN choisis par l’utilisateur.
- [Champ de code avec des classes CSS](/fr/components/forms/verification/) présente le même champ en HTML statique.
