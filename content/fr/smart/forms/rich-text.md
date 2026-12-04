---
title: "Texte enrichi"
description: "Permet de composer du texte avec des titres, des listes, des liens et des citations. La valeur renvoyée est du HTML limité aux balises autorisées."
---

# Texte enrichi

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Ce champ de formulaire permet de mettre en forme du texte : paragraphes, titres de niveaux 2 à 4, gras, italique, liens, listes et citations. Sa barre d’outils permet aussi d’annuler ou de rétablir une modification. La valeur du champ est du HTML limité aux balises autorisées. Pour du texte sans mise en forme, utilisez un [champ multiligne](/fr/smart/forms/textarea/).

La mise en forme nécessite le composant Smart. Il n’existe pas de version reposant uniquement sur les classes CSS.

## Exemple

:::example {id="smart-components/rich-text/overview" label="Texte de la page"}
:::

## Balisage

Donnez au champ un libellé et un nom pour le formulaire.

```html
<sf-input-rich label="Texte de la page" name="body"></sf-input-rich>
```

`label` affiche un libellé. À défaut, nommez le champ avec `aria-label`. `hint` ajoute une aide sous le champ et `placeholder` reste visible tant que le champ est vide. `value` accepte du HTML limité aux balises autorisées.

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute au libellé un bouton « ? » qui ouvre une explication complémentaire sans augmenter la hauteur de ligne. Son nom reprend le libellé, par exemple « En savoir plus : description du produit ». `hint` affiche une aide permanente sous le champ.

:::example {id="smart-components/rich-text/help" label="Bouton « ? » à côté du libellé"}
:::

## Variantes

### Style

`appearance` règle la présentation : `bordered` pour un cadre ou `filled` pour un fond plein, comme sur un [champ multiligne](/fr/smart/forms/textarea/).

:::example {id="smart-components/rich-text/appearance" label="Styles"}
:::

### Taille

`size` règle la taille du champ : `1/2`, `1` ou `2`. La barre d’outils suit cette échelle. Ses boutons et icônes mesurent une taille de moins que le champ : ils sont donc plus grands avec `2` qu’avec `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Tailles"}
:::

### Hauteur

`rows` fixe le nombre minimal de lignes visibles (6 par défaut). Le champ grandit avec le texte jusqu’à la limite fixée par `max-rows`, puis le contenu défile à l’intérieur.

:::example {id="smart-components/rich-text/rows" label="Hauteur"}
:::

### Longueur du texte

`maxlength`, `counter` • [référence](#attributs)

Comme pour un [champ multiligne](/fr/smart/forms/textarea/#longueur-du-texte), le compteur apparaît à 80 % de la longueur maximale. Au-delà, la bordure et le compteur prennent la couleur d’erreur et l’envoi du formulaire est bloqué. Le texte reste intact. Le balisage ne compte pas dans la longueur. `counter` affiche le compteur en permanence.

:::example {id="smart-components/rich-text/counter" label="Résumé avec compteur"}
:::

## États

### Erreur

`required` impose un texte non vide. `invalid` et `error-message` affichent une erreur sous le champ.

:::example {id="smart-components/rich-text/state-error" label="Erreur"}
:::

### Lecture seule

Avec `readonly`, le texte reste lisible et sélectionnable. La barre d’outils est désactivée et la valeur est envoyée avec le formulaire.

:::example {id="smart-components/rich-text/state-readonly" label="Lecture seule"}
:::

### Désactivé

`disabled` désactive tout le champ et l’exclut des données envoyées.

:::example {id="smart-components/rich-text/state-disabled" label="Champ désactivé"}
:::

## Comportement

### Valeur

La valeur est une chaîne HTML composée des balises `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote` et `br`.

- Sur les liens, seul `href` est conservé. Les valeurs acceptées sont les adresses commençant par `https:`, `mailto:` ou `tel:` et les chemins internes au site (`/fr/guide/`). Une autre adresse transforme le lien en texte ordinaire.
- Les balises non autorisées sont retirées en conservant leur texte. `script`, `style` et les éléments similaires sont supprimés avec leur contenu. `b` et `i` sont convertis en `strong` et `em`.
- Le texte hors d’un bloc est placé dans `p`. Un champ vide renvoie une chaîne vide plutôt que `<p></p>`.
- Le champ filtre également la valeur initiale, y compris lorsqu’elle provient du serveur, et affiche uniquement le balisage autorisé.

Validez aussi la valeur côté serveur avant de l’enregistrer. Le filtrage effectué par le navigateur protège la personne qui consulte le champ.

:::example {id="smart-components/rich-text/cleaning" label="Filtrage du HTML"}
:::

### Barre d’outils et raccourcis clavier

La barre d’outils occupe une rangée au-dessus du texte. Elle propose les paragraphes, les titres de niveaux 2 à 4, le gras, l’italique, les liens, les listes à puces ou numérotées, les citations, ainsi que les commandes Annuler et Rétablir. Les boutons d’un groupe sont rapprochés ; un trait fin sépare les groupes. Les boutons mesurent une taille de moins que le champ.

Lorsque le texte défile, la barre d’outils reste en haut de la partie visible du champ. Si la page a un en-tête fixe, réglez le décalage supérieur avec `--sf-rich-text-sticky-top`. Faites défiler le texte dans l’exemple.

:::example {id="smart-components/rich-text/toolbar" label="Barre d’outils fixe pendant le défilement"}
:::

| Action | Sur Mac | Sur les autres systèmes |
|:---|:---|:---|
| Gras | ⌘ B | Ctrl B |
| Italique | ⌘ I | Ctrl I |
| Lien | ⌘ K | Ctrl K |
| Annuler | ⌘ Z | Ctrl Z |
| Rétablir | ⇧ ⌘ Z | Ctrl Maj Z ou Ctrl Y |

Les liens se modifient dans une petite fenêtre contenant le champ d’adresse, puis deux boutons alignés à gauche : « Appliquer » et « Supprimer le lien ». Entrée applique l’adresse et Échap ferme la fenêtre.

Le champ filtre aussi le texte collé ou déposé. Depuis Word ou une page web, seule la mise en forme autorisée est conservée. Dans du texte brut, les lignes vides séparent les paragraphes. Copiez un paragraphe de cette page dans le champ de [exemple](#exemple) : les liens subsistent, tandis que les couleurs et les polices disparaissent.

### Barre d’outils étroite

`overflow` • valeur par défaut : `more` • [référence](#attributs)

Si les outils ne tiennent pas sur une rangée, `more` déplace des groupes entiers avec leur séparateur dans le menu « Plus » en fin de ligne. Les commandes Annuler et Rétablir sont déplacées en premier, puis les listes et la citation. Les styles de texte, le gras, l’italique et les liens restent visibles. `overflow="wrap"` répartit les groupes sur plusieurs lignes.

:::example {id="smart-components/rich-text/overflow" label="Champ étroit : menu « Plus » ou retour à la ligne"}
:::

### Valeur du formulaire et événements

Le formulaire envoie la valeur sous le nom `name`. `form.reset()` rétablit la valeur initiale.

- `input` est émis une fois après chaque modification (saisie, collage, bouton de la barre, annulation ou rétablissement), une fois le HTML filtré ;
- `change` est émis si la valeur a changé lorsque le focus quitte le composant. Passer de la barre d’outils au champ de lien ou au texte reste à l’intérieur du composant ;
- Une valeur définie par script, une réinitialisation du formulaire et une restauration par le navigateur ne déclenchent aucun événement.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Utilisation

### Actualité

L’exemple d’actualité comporte un titre dans un champ de texte et un corps de texte enrichi. Modifiez le texte et cliquez sur « Publier » : le journal affiche le HTML que le formulaire enverrait.

:::example {id="smart-components/rich-text/news" label="Actualité" preview=sandbox log_console=true log_open=false}
:::

## Accessibilité

- Fournissez un libellé visible dans `label`. À défaut, nommez le champ avec `aria-label`.
- `Tab` place le focus sur la barre d’outils en un seul arrêt. Les flèches, `Home` et `End` parcourent ses boutons. `Tab` passe ensuite au texte. Dans le texte, `Tab` quitte le champ sans insérer de tabulation.
- Les boutons de mise en forme indiquent leur état avec `aria-pressed`. Un bouton temporairement inapplicable, par exemple un titre dans une liste, reste accessible au clavier et porte `aria-disabled`.
- Le contraste du texte et des boutons atteint au moins le niveau AA dans les thèmes clair et sombre.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du champ, sur la même échelle que sf-input (1/3, 1/2, 1, 2, 3). Le cadre, les espacements et le texte suivent cette taille. Les boutons de la barre mesurent une taille de moins, avec un minimum de 1/3. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled` | Présentation avec un cadre ou un fond plein, comme pour le champ multiligne. |
| `overflow` | chaîne de caractères | `more` | `more`, `wrap` | Comportement lorsque les outils ne tiennent plus sur une ligne (C155). `more` (par défaut) conserve une seule ligne et déplace des groupes avec leur séparateur dans le menu ⋯ « Plus » : d’abord Annuler et Rétablir, puis les listes et la citation. Les styles de texte, le gras, l’italique et les liens restent visibles. `wrap` permet aux groupes de passer à la ligne. |
| `label` | chaîne de caractères | vide | — | Libellé visible qui nomme la zone de saisie. En son absence, aria-label sur l’élément fournit ce nom. |
| `required` | oui/non | non | — | Empêche l’envoi du formulaire si la valeur est vide (value-missing). |
| `placeholder` | chaîne de caractères | vide | — | Texte affiché tant que le champ est vide et annoncé comme aria-placeholder. |
| `hint` | chaîne de caractères | vide | — | Texte sous le champ qui décrit la zone de saisie. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `name` | chaîne de caractères | vide | — | Nom sous lequel le formulaire envoie la valeur. |
| `rows` | nombre | `6` | — | Nombre minimal de lignes dans la zone de texte, qui s’agrandit avec le contenu. |
| `max-rows` | nombre | — | — | Nombre maximal de lignes avant que le texte défile à l’intérieur. Sans valeur, aucune limite. Une valeur inférieure à rows est ramenée à rows. |
| `maxlength` | nombre | — | — | Nombre maximal de caractères hors balisage (règle de sf-input-textarea). Le compteur apparaît à 80 % de la limite. Au-delà, le champ devient invalide (too-long), le compteur et la bordure prennent la couleur d’erreur et l’envoi est bloqué. Le texte reste entier. Sans valeur, aucune limite et aucun compteur. |
| `counter` | oui/non | non | — | Avec maxlength, le compteur est toujours visible, même en dessous de 80 % de la limite. |
| `disabled` | oui/non | non | — | Désactive la modification et le focus, et exclut la valeur des données envoyées. Un fieldset désactivé produit le même effet. |
| `readonly` | oui/non | non | — | Le texte reste lisible et sélectionnable, la barre d’outils est désactivée et le formulaire envoie la valeur. |
| `invalid` | oui/non | non | — | La page signale l’erreur au moyen du style d’erreur, d’aria-invalid et du texte error-message sous le champ. |
| `error-message` | chaîne de caractères | vide | — | Remplace l’aide tant que le champ est en erreur. |
| `value` | chaîne de caractères | vide | — | HTML limité à p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote et br. href accepte https:, mailto:, tel: ou un chemin du site. Le HTML est filtré à l’affectation comme à la modification. Un champ vide renvoie une chaîne vide. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible de la zone de saisie en l’absence de libellé visible. Le libellé visible est prioritaire. |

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
| `runCommand(command: string)` | oui/non | Exécute une commande sur la sélection : paragraph, heading-2, heading-3, heading-4, bold, italic, link (ouvre le champ de lien), bulleted-list, numbered-list, quote, undo ou redo. Le résultat est filtré, ajouté à l’historique et signalé par input. Renvoie true si la commande a été exécutée, false si le champ est désactivé ou en lecture seule. |
| `undo()` | oui/non | Revient à l’état filtré précédent et émet input. Renvoie false si l’historique ne contient rien à annuler. |
| `redo()` | oui/non | Rétablit l’état filtré suivant et émet input. Renvoie false si aucune modification ne peut être rétablie. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `input` | `null` | Le texte a changé après une saisie, un collage, un dépôt, une commande de la barre, une annulation ou un rétablissement. Émis une fois par modification. |
| `change` | `null` | L’utilisateur a quitté le champ après avoir modifié le texte. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-rich>`, contrat `smart.input-rich`, version `1.11.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un champ de texte. Fournissez un libellé ou `aria-label`. `Tab` passe de la barre d’outils au texte, puis quitte le composant. `←`, `→`, `Home` et `End` parcourent les boutons. `Ctrl/Cmd+B` et `Ctrl/Cmd+I` activent ou désactivent le gras et l’italique. `Ctrl/Cmd+K` ouvre le champ de lien. `Ctrl/Cmd+Z` annule ; `Ctrl/Cmd+Shift+Z` et `Ctrl/Cmd+Y` rétablissent. Dans le champ de lien, `Enter` applique l’adresse et `Esc` ferme la fenêtre. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-rich` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-rich` |

## Voir aussi

- [Zone de texte](/fr/smart/forms/textarea/) convient au texte sans mise en forme.
