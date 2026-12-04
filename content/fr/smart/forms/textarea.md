---
title: "Zone de texte"
description: "Permet de saisir un commentaire, une description ou un avis sur plusieurs lignes, avec un libellé, une aide et un message d’erreur."
---

# Zone de texte

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

Ce champ accepte du texte libre sur plusieurs lignes : commentaire, description d’une tâche, avis ou message. Le libellé, l’aide et le message d’erreur fonctionnent comme pour un [champ de texte](/fr/smart/forms/inputs/).

Équivalent CSS pour un balisage statique sans JavaScript : [Zone de texte](/fr/components/forms/textarea/).

## Exemple

Remplissez la demande et cliquez sur « Envoyer ». Si la description est trop courte, une erreur apparaît. Complétez le texte puis quittez le champ pour la lever. Le journal sous l’exemple affiche les événements et les valeurs envoyées.

:::example {id="smart-components/textarea/overview" label="Demande" preview=sandbox log_console=true log_open=false}
:::

Donnez au champ un libellé et un nom pour le formulaire.

```html
<sf-input-textarea label="Que s’est-il passé ?" name="details" rows="4"></sf-input-textarea>
```

## Quand l’utiliser

- **Texte libre sur plusieurs lignes** : commentaire, description, avis ou lettre de motivation.
- Pour une **barre de saisie de message** qui s’agrandit avec le texte, utilisez le style `flush` dans votre propre conteneur. Consultez [Barre de saisie d’un message](#barre-de-saisie-d-un-message).

## Quand choisir un autre composant

- **Valeur sur une seule ligne**, comme un nom, une adresse e-mail ou un objet : utilisez [Champ de texte](/fr/smart/forms/inputs/).
- **Texte avec titres, listes et liens** : utilisez [Texte enrichi](/fr/smart/forms/rich-text/).

## Usages courants

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute après le libellé un bouton « ? » qui ouvre une explication complémentaire sans augmenter la hauteur de la ligne. Son nom accessible reprend le libellé (« En savoir plus : instructions pour le coursier »). `hint` affiche en permanence une aide sous le champ.

:::example {id="smart-components/textarea/help" label="Bouton « ? » à côté du libellé"}
:::

### Longueur du texte

`maxlength`, `counter`, `minlength` • [référence](#attributs)

Avec `maxlength`, le compteur apparaît sous le champ à partir de 80 % de la limite. Au-delà, le compteur et la bordure prennent la couleur d’erreur et l’envoi est bloqué. Le texte est conservé : l’utilisateur choisit ce qu’il veut supprimer. `counter` affiche le compteur en permanence. Une valeur plus courte que `minlength` bloque elle aussi l’envoi. Comme dans [exemple](#exemple), annoncez la limite dans l’aide avant que l’erreur survienne.

:::example {id="smart-components/textarea/counter" label="Compteur de caractères"}
:::

### Hauteur adaptée au contenu

`auto-grow`, `min-rows`, `max-rows` • de `3` à `10` lignes par défaut • [référence](#attributs)

Le champ s’agrandit de trois à dix lignes à mesure de la saisie, puis son contenu défile à l’intérieur. Il rétrécit lorsqu’on supprime du texte. Réglez les limites avec `min-rows` et `max-rows`. Essayez de saisir plusieurs lignes dans le premier champ.

:::example {id="smart-components/textarea/auto-grow" label="Hauteur adaptée au contenu" preview=inline}
:::

Une ligne a la même hauteur qu’un champ de texte ou un bouton de même taille. `Enter` insère un saut de ligne. C’est à la fenêtre de discussion de gérer l’envoi avec `Enter`.

### Code et fichiers techniques

`spell-check`, `wrap` • [référence](#attributs)

Désactivez le correcteur orthographique pour le code, les adresses et les fichiers techniques avec `spell-check="false"`. `wrap="hard"` inclut dans les données envoyées les sauts de ligne ajoutés à l’affichage pour tenir dans la largeur du champ.

:::example {id="smart-components/textarea/code" label="Fichier technique sans correction orthographique"}
:::

### Barre de saisie d’un message

`appearance="flush"` • [référence](#attributs)

Intégrez le champ sans bordure à un conteneur avec un bouton d’envoi. Le conteneur dessine le fond, la bordure et l’indicateur de focus. Le champ occupe la largeur disponible et grandit avec le texte.

:::example {id="smart-components/textarea/flush" label="Barre de message"}
:::

Dans l’exemple, une enveloppe occupe l’espace disponible autour du champ et le bouton se trouve à côté. Le conteneur affiche le focus lorsqu’un de ses éléments le reçoit. Le champ ne dessine pas sa propre bordure de focus. Donnez-lui un nom avec `label` ou `aria-label`, comme dans l’exemple.

### Valeur héritée

`inherited-value`, `inherited-text`, `reset-label` • [référence](#attributs)

Le texte hérité s’applique tant que le champ n’a pas de valeur propre : par exemple, la signature du site ou le texte de la rubrique parente. Le champ vide l’affiche dans la couleur de l’aide avec une mention d’héritage. Le formulaire n’envoie pas ce texte. Saisissez une signature puis cliquez sur le bouton de réinitialisation pour retrouver la signature héritée.

:::example {id="smart-components/textarea/inherited" label="Libellé" preview=sandbox log_console=true log_open=false}
:::

## Apparence

### Style

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

Utilisez le cadre par défaut. Réservez le fond plein à la recherche et aux filtres au-dessus d’un tableau. Consultez [Formulaires : fond et regroupement des champs](/fr/guide/colour/forms/#choisissez-une-apparence-de-champ) pour choisir une présentation.

:::example {id="smart-components/textarea/appearance" label="Styles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `bordered` | présentation par défaut, adaptée à tous les formulaires |
| `filled` | pour la recherche et les filtres au-dessus d’un tableau ou d’une liste sur fond blanc ; utilisez une présentation cohérente dans tout le formulaire |
| `flush` | champ intégré à un conteneur personnalisé, par exemple une [barre de saisie de message](#barre-de-saisie-d-un-message) |

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Choisissez la même taille que pour les autres champs du formulaire. Le texte et les marges internes correspondent à ceux d’un champ sur une ligne de même taille.

:::example {id="smart-components/textarea/sizes" label="Tailles" preview=inline}
:::

### Hauteur

`rows` • valeur par défaut : `3` • [référence](#attributs)

Sans `auto-grow`, `rows` fixe la hauteur : deux lignes pour une réponse courte, six pour une réponse détaillée. Le texte long défile dans le champ. `resize` ajoute une poignée de redimensionnement vertical, masquée sur écran tactile.

:::example {id="smart-components/textarea/rows" label="Deux et six lignes" preview=inline}
:::

## États

### Désactivé

`disabled` • [référence](#attributs)

Un champ désactivé ne peut pas être modifié et sa valeur est exclue des données envoyées.

:::example {id="smart-components/textarea/state-disabled" label="Champ désactivé"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

Le texte en lecture seule reste sélectionnable et peut être copié. Il est envoyé avec le formulaire.

:::example {id="smart-components/textarea/state-readonly" label="Lecture seule"}
:::

### Erreur

`invalid`, `error-message` • [référence](#attributs)

En cas d’erreur, un message associé au champ remplace l’aide et indique que le texte doit être corrigé. La page définit et efface l’erreur, comme dans [exemple](#exemple).

:::example {id="smart-components/textarea/state-error" label="Champ en erreur"}
:::

## Utilisation en JavaScript

### Valeur et événements

`value` • [référence](#événements)

`<sf-input-textarea>` contient un `<textarea>` natif portant le `name` fourni. Le texte figure donc dans `FormData` et dans les données envoyées. Le navigateur vérifie `required` et la longueur avant l’envoi. La propriété `value` permet de lire et de définir le texte actuel.

| Événement | Déclenchement |
|:---|:---|
| `input` | à chaque modification du texte |
| `change` | l’utilisateur quitte le champ après avoir modifié le texte |
| `sf-field-reset` | l’utilisateur demande de rétablir le texte hérité |

Le champ interne émet `input` et `change`. Ces événements remontent via `<sf-input-textarea>` sans `detail`. Lisez le texte dans `event.target.value`. Le journal sous [exemple](#exemple) affiche les événements.

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

Appelez `focus()` directement sur `<sf-input-textarea>` pour placer le focus dans le champ sans rechercher le `<textarea>` interne.

## Accessibilité

- Fournissez un libellé visible dans `label`. Il est associé au champ et lui donne son nom. `placeholder` seul ne nomme pas le champ. En l’absence de libellé visible, utilisez `aria-label`.
- `aria-describedby` associe l’aide et le message d’erreur au champ. Avec `invalid`, le champ reçoit `aria-invalid` et `aria-errormessage`.
- `Tab` place le focus dans le champ. `Enter` insère un saut de ligne et laisse le formulaire ouvert.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du champ, sur la même échelle que sf-input (1/3, 1/2, 1, 2, 3). Texte, marges latérales et hauteur d’une ligne correspondent à sf-input de même taille. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled`, `flush` | Présentation du champ : avec un cadre, avec un fond ou `flush` pour l’intégrer à un composant qui dessine lui-même le fond et le focus. |
| `label` | chaîne de caractères | vide | — | Libellé visible au-dessus du champ, qui lui donne aussi son nom. À défaut, fournissez `aria-label`. |
| `required` | oui/non | non | — | Rend le champ obligatoire : affiche un indicateur à côté du libellé et applique la contrainte `required`. |
| `placeholder` | chaîne de caractères | vide | — | Exemple affiché en couleur atténuée dans le champ vide. Il disparaît à la première saisie et ne remplace pas le libellé. |
| `autocomplete` | chaîne de caractères | vide | — | Indication de remplissage automatique du navigateur, équivalente à `autocomplete` (email, tel, current-password, off). Si la valeur est vide, l’attribut est omis. |
| `inputmode` | chaîne de caractères | vide | vide, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Type de clavier proposé sur téléphone, équivalent à `inputmode` du navigateur (numeric, decimal, tel, email, url, search). Si la valeur est vide, le type de champ détermine le clavier. |
| `minlength` | nombre | — | — | Nombre minimal de caractères, comme `minlength` dans le navigateur. Un texte plus court est invalide. Sans valeur, aucune longueur minimale. |
| `maxlength` | nombre | — | — | Nombre maximal de caractères. Le compteur apparaît à 80 % de la limite. Au-delà, la bordure et le compteur prennent la couleur d’erreur, le champ devient invalide (too-long) et le formulaire ne peut pas être envoyé. Le texte reste entier, contrairement au comportement natif de maxlength. Sans valeur, aucune limite et aucun compteur. |
| `counter` | oui/non | non | — | Avec maxlength, le compteur est toujours visible, même en dessous de 80 % de la limite. |
| `spell-check` | oui/non | oui | — | Active le correcteur orthographique du navigateur, comme `spellcheck`. Actif par défaut. Désactivez-le pour du code ou des identifiants. |
| `wrap` | chaîne de caractères | `soft` | `soft`, `hard` | Mode d’envoi du texte : `soft` envoie le texte tel qu’il a été saisi et `hard` y ajoute les sauts de ligne visuels, comme `wrap` dans le navigateur. |
| `text` | chaîne de caractères | `plain` | `plain`, `code` | Type de contenu. plain convient au texte ordinaire. code affiche un extrait de code ou de configuration (script, robots.txt, JSON) dans la police monospace du système, sans correction orthographique ni remplacement automatique. Le champ conserve les lignes saisies et défile horizontalement. Il ne propose ni coloration syntaxique ni suggestions. |
| `hint` | chaîne de caractères | vide | — | Texte d’aide sous le champ. En cas d’erreur, le message d’erreur le remplace. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `name` | chaîne de caractères | vide | — | Nom sous lequel le formulaire envoie la valeur, comme `name` dans le navigateur. |
| `rows` | nombre | `3` | — | Nombre de lignes visibles à hauteur fixe. Le texte supplémentaire défile dans le champ. Sans auto-grow, cette valeur fixe la hauteur. Avec auto-grow, elle donne le nombre minimal de lignes si min-rows est absent. |
| `auto-grow` | oui/non | oui | — | Ajuste la hauteur entre min-rows et max-rows, puis active le défilement interne (de 3 à 10 lignes dans un formulaire). Ce comportement est actif par défaut, sauf si auto-grow vaut false, si rows est fourni sans auto-grow ou si le champ est intégré sans bordure. Dans ce dernier cas, le composant parent détermine la taille : avec auto-grow, le champ part d’une ligne sans limite supérieure, sauf indication de min-rows ou max-rows. Utilise la propriété CSS field-sizing si disponible, sinon un script. |
| `min-rows` | nombre | `3` | — | Nombre minimal de lignes du champ extensible. Par défaut : rows s’il est défini, sinon 3 (1 pour le champ intégré sans bordure). Une ligne a la même hauteur qu’un champ sur une ligne de même taille. |
| `max-rows` | nombre | `10` | — | Nombre maximal de lignes avant le défilement interne. Par défaut : 10 (sans limite pour un champ intégré sans bordure). Une valeur inférieure à min-rows est ramenée à min-rows. |
| `resize` | oui/non | non | — | Affiche la poignée native de redimensionnement vertical sur un champ à hauteur fixe (rows ou auto-grow désactivé). Masquée par défaut, elle reste absente sur écran tactile et dans les champs à hauteur automatique. |
| `disabled` | oui/non | non | — | Le champ désactivé ne reçoit ni saisie ni focus. Il est exclu des données envoyées et apparaît grisé. |
| `readonly` | oui/non | non | — | Le texte peut être lu, sélectionné et copié et sa valeur est envoyée avec le formulaire. Il ne peut pas être modifié. Un trait remplace le cadre du champ. |
| `invalid` | oui/non | non | — | Signale une valeur invalide : bordure d’erreur, `aria-invalid` sur le champ et `error-message` en dessous. |
| `error-message` | chaîne de caractères | vide | — | Message affiché dans la couleur d’erreur à la place de l’aide tant que la valeur est invalide. Les technologies d’assistance l’associent au champ. |
| `mask` | oui/non | non | — | Active le masque de saisie. Le texte saisi suit `mask-pattern` (ou `mask-options`) et le masque affiche les caractères fixes. |
| `mask-pattern` | chaîne de caractères | vide | — | Masque utilisé avec `mask`. `0` représente un chiffre, `a` une lettre, `*` un caractère quelconque, `{...}` une partie fixe conservée dans la valeur, `[ ]` un suffixe facultatif et `\` un échappement pour le caractère suivant. Les autres caractères sont uniquement affichés. Exemple : `+{7} (000) 000-00-00`. |
| `mask-options` | chaîne de caractères | vide | — | Configuration complète du masque en JSON pour les réglages que `mask-pattern` ne peut pas exprimer. Elle a priorité sur `mask-pattern`. Un JSON invalide est ignoré. |
| `value` | chaîne de caractères | vide | — | Texte actuel. Si la page le définit, elle contrôle la valeur du champ. La propriété `value` permet de lire la saisie. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible en l’absence de libellé visible. Il est transmis au champ natif. Le libellé visible a priorité. |
| `aria-labelledby` | chaîne de caractères | vide | — | `id` des éléments qui nomment le champ. Transmis au champ natif. |
| `inherited-value` | chaîne de caractères | vide | — | Texte hérité en l’absence de valeur propre. Il s’affiche dans la couleur de l’aide avec une mention d’héritage, tandis que la valeur du formulaire reste vide. Après une saisie, le bouton de réinitialisation permet de revenir à cet état. |
| `inherited-text` | chaîne de caractères | vide | — | Texte de l’indicateur affiché lorsque la valeur est héritée. Par défaut, le composant utilise le libellé de la langue de la page. |
| `reset-label` | chaîne de caractères | vide | — | Nom accessible du bouton qui rétablit la valeur héritée. Par défaut, le composant utilise le libellé de la langue de la page. |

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
| `setState(nextState: object)` | oui/non | Applique disabled, error ou invalid, errorMessage et value au textarea interne et synchronise ses attributs sémantiques. Définir value émet input. Renvoie false si le textarea n’a pas encore été rendu. |
| `resetToInherited()` | oui/non | Rétablit la valeur héritée, comme le bouton de réinitialisation. Émet l’événement annulable `sf-field-reset`, efface la valeur propre et rend le focus au champ. Renvoie `false` si le champ n’a aucune valeur à effacer, s’il est désactivé ou en lecture seule, ou si l’événement a été annulé. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | L’utilisateur a validé la valeur en quittant le champ. |
| `input` | `null` | La valeur change pendant la saisie. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande de rétablir la valeur héritée. Le formulaire peut écouter cet événement commun à tous les champs concernés et les distinguer par `detail.tag`. L’événement précède la suppression de la valeur : `preventDefault()` la conserve. Sinon, le champ efface sa valeur, émet l’événement habituel `change`, affiche de nouveau la valeur héritée et reprend le focus. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-textarea>`, contrat `smart.input-textarea`, version `1.14.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un champ de texte. Fournissez un libellé ou `aria-label`. `Tab` place le focus dans le champ ; les commandes habituelles d’édition multiligne s’appliquent. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-textarea` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-textarea` |

## Voir aussi

- [Champ de texte](/fr/smart/forms/inputs/) convient aux valeurs courtes sur une seule ligne.
- [Texte enrichi](/fr/smart/forms/rich-text/) convient aux textes avec titres, listes et liens.
- [Champ multiligne avec des classes CSS](/fr/components/forms/textarea/) présente le même champ en HTML statique.
- Recettes : [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
