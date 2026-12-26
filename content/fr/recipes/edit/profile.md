---
title: "Profil"
description: "Séparez les données personnelles à enregistrer, les préférences d’affichage appliquées immédiatement et la gestion du mot de passe et des sessions."
---

# Profil

La page de profil réunit les données personnelles, les préférences d’affichage et la sécurité du compte. L’utilisateur enregistre ses coordonnées, voit immédiatement l’effet de ses choix d’apparence et gère séparément son mot de passe et ses sessions.

## Exemple

Changez l’adresse e-mail et sélectionnez Enregistrer. Le bouton devient occupé, puis « Enregistré à 14:35 » apparaît en dessous. Changer le thème prend effet immédiatement. Se déconnecter d’autres sessions demande une confirmation dans la même ligne.

:::example {id="recipes/profile/overview" label="Profil" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## Quand l’utiliser

- Des renseignements personnels tels que un nom, un courriel d’inscription et un numéro de téléphone.
- Préférences personnelles d’apparence telles que le thème ou la densité de la table.

Les utilisateurs peuvent également modifier le thème, la langue et la taille du texte dans le menu utilisateur (l’avatar en bas du rail du menu). Les changements s’appliquent immédiatement. Le profil contient la liste complète et le menu fournit un accès rapide.

## Trois sections

- Données – `sf-form` à `guard` : les modifications sont enregistrées « Enregistrer », tant que l’enregistrement est en cours – `busy`, puis après la réponse – `saved()`. Messagerie – `propertyType: "email"` : vérification de l’adresse, clavier de messagerie et aide du navigateur `autocomplete="email"`.
- **Apparence.** Avec `sf-form apply="instant"`, chaque changement s’applique immédiatement. Aucun bouton n’est nécessaire ; la ligne sous le formulaire indique « Appliqué ».
- Entrée et sécurité – une ligne contenant un bouton à la fin : « Changer le mot de passe » ouvre sa section, « Se déconnecter » demande une confirmation (`sf-confirm appearance="inline" status="danger"`).

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Données | [Formulaire](/fr/smart/forms/form/) | `labels="start"`, `guard`, `string`, `email`, et `phone` champs |
| Style | [Formulaire](/fr/smart/forms/form/) | `apply="instant"`. Utilisez `choice` avec `template: "buttons"` pour le thème et `boolean` pour la densité. |
| Signature et sessions | [Bouton](/fr/smart/actions/buttons/), [Confirmation](/fr/smart/actions/confirm/) | `appearance="outline"`. Utilisez `status="danger"` et une question en ligne pour signer. |

## Bonnes pratiques

- Ne mélangez pas immédiatement et en une seule action. La personne ne comprendra pas qu’une action a déjà été appliquée, et ne comprendra pas ce que signifie « Enregistrer ».
- Le mot de passe n’est pas un champ de formulaire. Changer le mot de passe est une action distincte, conservant le mot de passe précédent ; le champ du mot de passe dans le formulaire sera maintenu avec le nom.
- Le courrier électronique (ou boîte de messagerie) est un type de courriel. Il s’agit d’une fonctionnalité qui permet de vérifier l’adresse, d’utiliser un clavier et de bénéficier des suggestions du navigateur.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Profil ».
Règles
1. Pour les données du profil, utilisez sf-form labels="start" guard. À réception de sf-form-submit, appelez preventDefault() et définissez form.busy = true. En cas de réussite, appelez form.saved().
2. Définissez propertyType sur "email" pour l’adresse électronique et sur "phone" pour le numéro de téléphone.
3. Pour les préférences d’affichage, utilisez un autre sf-form avec apply="instant". Appliquez les changements immédiatement, sans boutons d’action.
4. Présentez le mot de passe et les sessions dans des lignes avec boutons. Pour fermer les autres sessions, utilisez sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Données">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Nom", "propertyType": "string", "required": true},
       {"key": "mail", "label": "E-mail", "propertyType": "email", "required": true}],
     "value": {"name": "Anna Kotova", "mail": "anna@example.org"}}
  </script>
</sf-form>
```
