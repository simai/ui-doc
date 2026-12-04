---
title: "Code de vérification"
description: "Saisissez un code à usage unique dans un seul champ et affichez chaque caractère dans une case distincte."
profile: reference
---

# Code de vérification

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Le contrôle de code de vérification accepte un code unique à partir d'un message ou d'une application et affiche chaque caractère dans sa propre cellule. Une seule entrée native sous-tend les cellules, donc coller, SMS autofill, gestionnaires de mots de passe et lecteurs d'écran fonctionnent avec l'ensemble du code.

## Exemple

:::example {id="components/verification/overview" label="Code à six chiffres" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `div.sf-verification-form`, placez une étiquette `label.sf-verification-form-label`, `sf-verification` contenant `input.sf-verification-input` et une indication `sf-verification-form-hint`.

- Le wrapper `sf-verification-form` comporte la classe de taille et les paramètres. Définissez `data-length` au nombre de caractères (par défaut 6, maximum 12) et `data-mode` au jeu de caractères accepté. Le script trouve les contrôles en utilisant `.sf-verification-form`.
- `sf-verification` avec la même classe de taille encadre les cellules. Le script ajoute les cellules `sf-verification-cell` et les cache de la technologie d'assistance.
- Un `input.sf-verification-input` avec `type="text"` contient le code entier. Il est transparent et superpose les cellules. Le script définit `maxlength` à la longueur du code et ajoute `autocomplete="one-time-code"` et, pour un code numérique, `inputmode="numeric"`, si ces attributs sont manquants.
- Utilisez `label` avec `for` pointant vers l'entrée `id`. Mettez le conseil à côté de l'étiquette et l'associez à l'entrée en utilisant `aria-describedby`. Les lecteurs d'écran utilisent l'étiquette comme nom et lisez le conseil comme description.
- L'étiquette et le conseil sont optionnels. Si vous omettez l'étiquette, donnez à l'entrée un `aria-label`.
- `sf-verification-separator` est un court difenêtre entre les groupes de cellules. `sf-verification-form-wrap` appartient à l'ancien balisage avec une entrée par cellule. CSS supporte toujours, mais le nouveau balisage ne nécessite aucune partie.

## Variantes

### Apparence

`sf-verification--filled` • [Référence des classes](#classes)

Par défaut, chaque cellule a une bordure. Définissez `sf-verification--filled` sur `sf-verification` pour utiliser un remplissage tonal à la place. Alors que le champ a le focus, les cellules utilisent un fond de surface et une bordure. Dans les deux variantes, la cellule pour le caractère suivant utilise la couleur primaire.

:::example {id="components/verification/styles" label="Cellules bordées et remplies"}
:::

### Taille

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [Référence des classes](#classes)

Choisissez l’une des cinq tailles de `sf-verification--size-1/3` à `sf-verification--size-3` sur le cadre et appliquez la classe `sf-verification-form--size-*` correspondante au conteneur. La hauteur des cases correspond à celle des boutons et des champs de même taille : 28, 32, 40, 48 et 56 px, ou 24, 28, 36, 44 et 52 px sur téléphone. La taille ajuste à la fois les cases et leur texte. Reprenez celle des autres champs du formulaire.

:::example {id="components/verification/sizes" label="Tailles des codes de vérification"}
:::

### Caractères

`data-mode="numeric"` (par défaut) accepte uniquement des chiffres. `data-mode="alphanumeric"` accepte des lettres et des chiffres en latin. Toute autre valeur accepte tous les caractères sauf les espaces. Le script filtre les caractères pendant la saisie et le colage.

Le [entrée de code intelligent](/fr/smart/forms/code-input/) supporte un alphabet personnalisé qui exclut les caractères facilement confondus tels que 0, O, 1 et I, conversion en majuscules et le regroupement tel que 3 + 3. Utilisez ses attributs `charset`, `uppercase` et `groups`.

:::example {id="components/verification/modes" label="Caractères"}
:::

### Longueur

`data-length` définit le nombre de cellules et la limite d'entrée. Si elle est omise, le contrôle utilise la valeur d'entrée `maxlength`. Si les deux sont manquantes, la valeur par défaut est de six caractères.

:::example {id="components/verification/length" label="Codes à quatre et six caractères"}
:::

## États

L'entrée native contrôle le focus et l'état désactivé. Une classe d'enveloppement indique une erreur. Les poignées du composant se glissent automatiquement.

### Erreur

La classe de enveloppe `error` donne aux cellules et donne la couleur d'erreur. Connectez le message d'erreur à l'entrée en utilisant `aria-describedby`. L'entrée reçoit `aria-invalid="true"`. Dès que l'utilisateur commence à entrer le code, le script efface à la fois la classe et `aria-invalid`.

:::example {id="components/verification/state-error" label="Code non valide"}
:::

### Désactivé

L'attribut natif `disabled` dims les cellules. Le champ ne peut pas recevoir de focus et est omis des soumissions de formulaire.

:::example {id="components/verification/state-disabled" label="Champ de code désactivé"}
:::

### Focus

Le focus met en évidence la case qui recevra le prochain caractère. Un clic et la touche Tab produisent le même effet, comme dans les champs de texte. Une bordure intérieure de 2 px dans la couleur du focus apparaît sans modifier la taille de la case ni ajouter de contour extérieur. Cliquez sur le champ d’exemple ou utilisez Tab pour lui donner le focus.

:::example {id="components/verification/state-focus" label="Champ de code avec le focus"}
:::

## Accessibilité

- Une seule entrée contient le code, donc les lecteurs d'écran lisent la valeur entière. Les cellules individuelles sont cachées de la technologie d'assistance.
- `autocomplete="one-time-code"` permet à un téléphone de remplir automatiquement un code à partir d'un message. Le collage remplit également le code entier.
- Les chiffres de code sont toujours de gauche à droite, y compris dans les mises en page de droite à gauche.
- Utilisez le conseil pour indiquer à l'utilisateur combien de caractères saisir et où trouver le code. Décrivez les erreurs dans le texte.
- En mode couleurs forcées, les cellules et la bordure de focus utilisent les couleurs du système.

## JavaScript

En entrant le caractère final, l'événement `verification:complete` bouillonnant est envoyé sur l'emballage. `detail.value` contient le code. La demande décide de soumettre le formulaire.

:::example {id="components/verification/complete" label="Vérifier le code" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` expose trois fonctions. Passez l'enveloppe ou tout élément à l'intérieur comme `target`.

| Fonction | Comportement |
| :--- | :--- |
| `SF.Verification.getValue(target)` | Retourne le code entré filtré selon `data-mode`. |
| `SF.Verification.setValue(target, value)` | Définit le code, redessine les cellules et renvoie `true`. Explique `verification:complete` pour un code complet. |
| `SF.Verification.initAll(root)` | Initialise les champs de code dans `root`. Le script initialise automatiquement les nouveaux champs de code sur la page. |

## Classes

**`sf-verification`**

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-verification` |
| Éléments | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modificateurs | `sf-verification--filled` |
| Tailles | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-verification-form` |
| Éléments | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modificateurs | `sf-verification-form--filled` |
| Tailles | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-verification`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | Remplir les cellules au repos : un fond de surface pour les cellules bordées ou un remplissage tonal pour les cellules remplies. Les cellules remplies ciblées, les états d'erreur et les champs désactivés utilisent leurs propres remplissages. | `var(--sf-transparent)`, varie selon l'apparence |
| `--sf-verification-border-color` | Bordure de la cellule au repos. Les états de survol, de saisie en cours, d’erreur et de désactivation ont chacun leur propre bordure. Une cellule remplie n’a pas de bordure au repos. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Largeur de la bordure cellulaire. | `var(--sf-px)` |
| `--sf-verification-radius` | Le rayon des cellules et le cercle de focus autour d'eux. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Couleur du caractère. Les états d’erreur et de désactivation ont leurs propres couleurs. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Largeur et hauteur de la cellule. Si définie, cette valeur s'applique à toutes les tailles. | `var(--sf-ui-1--control-height)`, varie selon la taille |
| `--sf-verification-gap` | Epaissement entre les cellules. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Bornière cellulaire pour une erreur de code. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-verification`, `.sf-verification-form`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-verification--size-1/2` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-verification--size-1/2` : `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## Voir aussi

- [Champs de texte](/fr/components/forms/inputs/)
