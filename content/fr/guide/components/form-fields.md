---
title: "Champs de formulaire"
description: "Les champs de formulaire partagent une structure et des règles communes pour les libellés, les aides, les erreurs, le dimensionnement et le regroupement."
---

# Champs de formulaire

Les champs de formulaire constituent la plus grande famille de composants à structure commune. Cette page décrit les éléments d’un champ, ses liens avec son libellé et ses messages, ainsi que ses erreurs, son apparence, sa taille et les groupes de champs.

## Anatomie d’un champ

Un champ comprend le `<input>` natif et plusieurs parties environnantes:

| Partie | Catégorie ou élément | Objet |
|:---|:---|:---|
| Écrasement | `label.sf-input` | Associe l'étiquette au contrôle et montre l'état de l'ensemble du champ. |
| Étiquette | `sf-input-label` > `sf-input-text` | Affiche le nom du champ. |
| Marqueur requis | `sf-input-required` | Affiche un astérisque. Le nom accessible vient de `sf-input-text`, à l'exclusion de l'astérisque. L'attribut `required` communique que le champ est requis. |
| Zone d'entrée | `sf-input-field` | Fournit la bordure, le remplissage et l'anneau de focus. Contient l'icône, le contrôle et tout texte de suivi. |
| Contrôle | Natif `<input>` | Gestionne le nom, la valeur, le type, la mise au point, la validation, la soumission et la réinitialisation. |
| Message | `sf-input-hint-text-wrap` | Affiche un indice ou un message d'erreur. |

Les champs multiligne, listes déroulantes, champs de téléphone et compteurs utilisent ces mêmes éléments dans les mêmes rôles. Une case à cocher, un interrupteur ou un bouton radio réunit un indicateur, un libellé et, éventuellement, une description. La case à cocher utilise `sf-checkbox-box`, `sf-checkbox-label` et `sf-checkbox-description`. Les boutons radio et les interrupteurs nomment leurs parties d’après leur racine, comme `sf-radio-button-box`, `sf-radio-button-description` et `sf-switch-description`.

**Le contrôle natif porte la valeur.** Le navigateur gère sa saisie, sa validation, l’envoi du formulaire et sa réinitialisation. Le composant prend en charge la présentation.

## Nom, libellé et texte d’aide

Chaque élément joue un rôle distinct :

- `name` identifie le champ dans les données envoyées.
- Le libellé permet à toute personne utilisant le formulaire d’identifier le champ, y compris avec une technologie d’assistance.
- Le texte d’aide précise le format attendu ou les conséquences de la saisie.

Réservez le texte indicatif à un court exemple du format attendu. **Conservez le libellé** : le texte indicatif disparaît dès la saisie. Dans un panneau compact, vous pouvez masquer visuellement le libellé tout en le conservant dans l’arbre d’accessibilité.

Si le balisage est correct, le script du champ attribue un identifiant au contrôle et l’associe à son libellé via `aria-labelledby`, sauf si vous avez déjà fourni un nom accessible. Il relie le message à l’aide de `aria-describedby` et définit `aria-invalid` et `aria-errormessage` en cas d’erreur.

## Erreur

Ajoutez la classe `error` à l'enveloppe et au contrôle. Placez le message d'erreur dans la même partie qui contient le conseil et marquez-le comme une erreur. Le script de champ définit `aria-invalid`, `aria-describedby`, et `aria-errormessage` :

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Code du projet</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Utiliser des lettres latines sans espace</span>
</label>
```

Pour signaler une erreur depuis un script, appelez `SF.Input.setState(element, {invalid: true, errorMessage: '…'})`. Vous pouvez utiliser `error` à la place de `invalid`. La fonction met à jour les classes et les attributs d’accessibilité. Pour effacer l’erreur et rétablir l’aide, transmettez `{invalid: false, errorMessage: 'Hint text'}`. Si le champ ne possède aucun texte d’aide, passez une chaîne vide pour `errorMessage`. Transmettre uniquement `invalid: false` retire les classes d’erreur et `aria-invalid` mais laisse le message affiché.

## Apparence et taille d’un champ

Deux apparences sont proposées : `bordered` et `filled` (fond teinté). Lorsqu’un champ à fond teinté reçoit le focus, une bordure indique que la saisie est possible. Les champs en erreur, désactivés ou en lecture seule gardent leur apparence respective.

Tous les champs partagent les niveaux de taille (`1/2`, `1` et `2`) et la géométrie. Les champs de texte, zones multiligne, listes déroulantes et champs de téléphone de même taille s’alignent en colonne, bords à bords. La liste ouverte s’aligne sur son champ. Voir [Une échelle de tailles commune aux composants](/fr/guide/components/settings/#une-échelle-de-tailles-commune-aux-composants) et [Axes de contrôle et d'alignement partagé](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs). L’indicateur d’une case à cocher, d’un bouton radio ou d’un interrupteur est centré verticalement sur la première ligne du libellé.

## Groupes de champs et événement change

Rassemblez les cases à cocher ou boutons radio liés dans un `<fieldset>` portant un `<legend>` pour donner au groupe un nom accessible. Sur un contrôle standard, l’événement natif `change` remonte depuis `<input>` pour signaler un changement de valeur. Les composants intelligents utilisent également `change`. Pour les cases à cocher, boutons radio, interrupteurs et champs de saisie, il remonte depuis le contrôle natif. Les listes déroulantes, sélecteurs de date et groupes de boutons l’émettent sur le composant lui-même. Une modification par script ne déclenche pas `change`.

## Formulaire complet

Le formulaire d’inscription ci-dessous utilise la taille `1` pour ses trois champs, sa case à cocher et son bouton. Les champs et le bouton ont la même hauteur et leurs bords s’alignent. La case commence sur le même axe. Comme dans les autres formulaires, laissez `gap-1` (`--sf-space-1`) entre les champs, et `gap-3` (`--sf-space-3`) entre les champs et le bouton. La classe `measure` limite la colonne à environ 65 caractères pour préserver la lisibilité sur écran large. Voir [Longueur de ligne](/fr/utilities/typography/text-max-width/).

L’attribut `novalidate` désactive les bulles de validation du navigateur. Les contraintes `required`, `type`, `minlength` et `pattern` continuent de déterminer la validité de la valeur. Le script consulte `checkValidity()` et affiche les messages dans `sf-input-hint-text-wrap`, à l’emplacement du texte d’aide. Essayez d’envoyer le formulaire vide ou de quitter un champ obligatoire sans le remplir. Les onglets montrent le balisage et le script. Le résultat reste affiché localement.

:::example {id="guide/form-fields/signup" label="Formulaire d’inscription" preview=sandbox}
:::

Le formulaire gère la validation comme suit :

1. Les champs n’affichent aucune erreur au départ. La validation a lieu lorsque l’utilisateur quitte un champ (`blur`) ou envoie le formulaire.
2. À l’envoi, le formulaire vérifie tous les champs. En cas d’erreur, il annule l’envoi et place le focus sur le **premier champ invalide**. Un lecteur d’écran peut alors annoncer le libellé et le message ; l’utilisateur du clavier peut corriger la valeur immédiatement.
3. Lorsque l'utilisateur corrige un champ, restaurez son indice. Enregistrez le texte du indice avant la première erreur et passez-le dans `errorMessage`.
4. L’application prend en charge la validation côté serveur. Utilisez `SF.Input.setState` sur le champ concerné pour afficher la réponse du serveur. Si la page est rendue avec une erreur existante, `sf-input-hint-text-wrap` contient déjà le message d’erreur. Conservez le texte d’aide initial dans `data-hint` sur le conteneur `sf-input` : le script pourra le rétablir lorsque le champ redeviendra valide. Au chargement, le script du champ définit `aria-invalid` et `aria-errormessage`. Ajoutez `aria-invalid` dans le HTML produit par le serveur si la page doit aussi fonctionner sans JavaScript.
5. Masquer l'astérisque requis des lecteurs d'écran avec `aria-hidden`. L'attribut `required` transmet l'exigence. Expliquez l'astérisque aux utilisateurs vus avant le premier champ: `<p class="text-1/2 color-on-surface-variant">Fields marked with * are required.</p>`.
6. Placez `required` sur le `input` de la case de consentement. Ni `SF.Input` ni `SF.Checkbox.setState` ne définissent le message d’erreur de cette case. Le script du formulaire ajoute `error` à `sf-checkbox`, règle `aria-invalid="true"` sur `input` et écrit le message dans `sf-checkbox-description`, référencé par `aria-describedby`. Une fois la case cochée, il efface l’erreur. Voir [Erreurs de la case à cocher](/fr/components/forms/checkbox/#erreur).
7. À l'intérieur de `sf-modal`, les champs de formulaire sont des copies qu'un rendu ultérieur peut remplacer (voir [Fentes modulaires](/fr/smart/overlays/modal/#copies-du-contenu-des-emplacements)). Stockez des conseils par champ `name` et recherchez les éléments de champ courants chaque fois que vous validez.

**Voir aussi:** [Une échelle de tailles commune aux composants](/fr/guide/components/settings/#une-échelle-de-tailles-commune-aux-composants), [États](/fr/guide/components/states/), [Surfaces et accessibilité](/fr/guide/components/surfaces-and-accessibility/#accessibilité-des-composants), et [Axes de contrôle et d'alignement partagé](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs).
