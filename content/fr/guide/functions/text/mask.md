---
title: "Masques de saisie"
description: "Appliquez un masque de téléphone, de code ou de nombre à un champ avec SF.Mask, ou formatez une valeur sans créer de champ."
---

# Masques de saisie

Un masque d'entrée guide la saisie en ajoutant la ponctuation du numéro de téléphone, les séparateurs de code ou le regroupement de chiffres à une quantité. Framework ingresse les masques supportant l'attribut `data-mask-pattern`. Utilisez `SF.Mask` pour en appliquer un d'un script à un champ personnalisé ou créé dynamiquement, ou pour formater une valeur sans entrée.

## Utilisation

```js
const phone = await SF.Mask.create(input, {mask: '+{7} (000) 000-00-00', lazy: false});
phone.unmaskedValue;   // '79161234567'
phone.destroy();

await SF.Mask.pipe('9161234567', '+{7} (000) 000-00-00');       // '+7 (916) 123-45-67'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: ',', radix: '.', scale: 2, padFractionalZeros: true}); // '1,234.50'
```

| Membre | Comportement |
|:---|:---|
| `create(target, options)` | Applique un masque à un champ spécifié par un élément ou un sélecteur. Renvoie l'instance du masque du champ, ou `null` si le champ ou les options sont manquants. |
| `pipe(value, mask)` | Renvoie la chaîne formatée sans créer de champ. Passez une chaîne de motif ou un objet d'options comme `mask`. |
| `destroy(instance)` | Enlève le masque, équivalent à `instance.destroy()`. |
| `load()` | Renvoie la fonction qui crée un masque. `create` l'appelle automatiquement. |

Dans un motif, `0` correspond à un chiffre, `a` correspond à une lettre et `*` correspond à n'importe quel caractère. Braces enferme une partie fixe incluse dans la valeur, comme dans `+{7}`. Un backslash ( `\`) traite littéralement le caractère suivant. D'autres caractères littéraux apparaissent dans le champ mais sont exclus de la valeur démasquée.

| Option | Comportement |
|:---|:---|
| `mask` | Une chaîne de motifs, `Number` pour un masque numérique, une expression régulière ou une fonction. |
| `lazy` | Définir `false` pour afficher immédiatement le motif complet avec les placeholders. Par défaut, les placeholders apparaissent comme les types d'utilisateurs. |
| `placeholderChar` | Caractère du marqueur. Par défaut, `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Options numériques pour le séparateur décimale (comma par défaut), séparateur de groupement, décimale (deux par défaut), espacement intérieur zéro, limites inférieures et supérieures, et si permettre un signe moins. |

Dans une instance de masque, `value` est la chaîne affichée, `unmaskedValue` contient uniquement des caractères entrés et des parties fixes, et `typedValue` est un numéro pour un masque numérique. Les trois propriétés sont enregistrables. Appelez `updateValue()` pour relire le champ ou `destroy()` pour supprimer le masque.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Le script applique un masque de téléphone et un masque de quantité à deux champs. Le journal montre la valeur démasquée après chaque entrée.

:::example {id="guide/functions/mask" label="Masques de saisie" preview=sandbox log_console=true}
:::

## Cas particuliers

- La validation numérique applique `min`, `max`, et `scale` lorsque l'utilisateur quitte le champ. Entrée partielle comme `12,` ou `-` reste visible pendant que l'utilisateur tape.
- Un caractère qui ne correspond pas à la position du motif actuel passe à la position suivante qui l'accepte.

## Voir aussi

- [Entrées textuelles](/fr/components/forms/inputs/) décrit l'attribut `data-mask-pattern`.
- [Dates, nombres et tailles](/fr/guide/functions/text/format/) montre comment afficher un numéro dans la langue de la page.
