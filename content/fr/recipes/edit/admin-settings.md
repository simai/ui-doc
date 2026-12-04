---
title: "Page des paramètres d’administration"
description: "Organisez les paramètres d’un site dans un formulaire sf-form avec une barre d’actions fixe. Indiquez la provenance des valeurs et demandez confirmation avant d’abandonner des changements."
---

# Page des paramètres d’administration

Dans Larena et Pro, chaque rubrique de paramètres a sa propre page et une entrée dans la colonne « Site ». La page contient un formulaire `sf-form` et une seule barre « Enregistrer / Annuler » en bas. Le formulaire indique d’où vient chaque valeur, signale l’enregistrement en cours et confirme sa réussite avec l’heure. Si l’utilisateur tente de quitter la page avec des modifications en attente, il lui demande s’il souhaite les abandonner.

## Exemple

Changez le fuseau horaire. Une ligne sous le champ distingue votre valeur de celle héritée de « Tous les sites » et propose de rétablir cette dernière. Le champ de langue explique pourquoi il est verrouillé. Activez la maintenance, puis choisissez « Enregistrer » pour voir la demande de confirmation. Dans la barre du haut, « Aperçu » montre ce que verront les visiteurs et « Publier » applique les modifications.

:::example {id="recipes/admin-settings/overview" label="Rubrique « Général »" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## Quand l’utiliser

- Les paramètres sont hérités : le site conserve la valeur de « Tous les sites » jusqu’à ce qu’une valeur propre lui soit attribuée.
- Un seul bouton enregistre les modifications. Certaines valeurs ont des conséquences qui justifient une confirmation.

Pour les préférences d’écran telles que la densité et les colonnes, utilisez le [Menu des paramètres](/fr/smart/navigation/settings/). Pour les paramètres personnels d’un utilisateur, voir [Profil](/fr/recipes/edit/profile/).

## Provenance des valeurs

Afficher une ligne sous un champ dans deux cas :

- La valeur propre du site – « La valeur spécifique pour simai.example · pour tous les sites : Moscou, UTC+3 » et le bouton discret « Revenir à la valeur générale » : il rétablit la valeur générale et envoie `sf-form-reset-field` (la page peut annuler).
- La zone est uniquement en lecture seule. En dessous, la raison : « Fermé au niveau « Tous les sites » : peut être modifié par l’administrateur de l’installation ».

Une seule ligne au-dessus du formulaire indique la portée, par exemple « Les modifications s’appliquent à simai.example ». Le paramètre `origin` du formulaire fournit le libellé. Le `origin` du champ spécifie la valeur héréditaire (`{value}`) ou un verrou (`{locked, reason}`).

## Enregistrement

- Placez une seule action de sauvegarde dans un pied de page collant au bas de la forme (`footer="sticky"`).
- La page appelle `preventDefault()` sur `sf-form-submit` pour gérer l’enregistrement, puis définit `busy`. Enregistrer affiche un indicateur de chargement, Annuler est indisponible, et les champs deviennent en lecture seule. L’événement contient `value` et `inherited`, les clés des champs utilisant une valeur de niveau supérieur.
- En cas de succès, appelez `saved()` pour afficher « Enregistré à 14:35 » dans la ligne d’état jusqu’à la prochaine édition. Passez les erreurs de champ à `setErrors({errors})`. Lors d’une défaillance de connexion, définissez `busy = false` et affichez une notification avec Retry. Gardez les modifications dans le formulaire.
- Confirmez un paramètre corrélatif, comme activer le mode de maintenance ou désactiver un code de connexion, avant de sauvegarder. Utilisez une boîte de dialogue de questions (`sf-modal size="question"`) avec `sf-confirm status="danger"`. Expliquez la conséquence et offrez Enregistrer et Annuler.

## Édition

Les changements qui affectent les visiteurs sont initialement visibles uniquement pour les administrateurs. Jusqu’à publication, afficher un élément [Bandeau système](/fr/smart/feedback/alert-bar/) avec une explication, Aperçu (un dialogue avec [Confirmation du changement](/fr/smart/actions/confirm-change/) montrant avant et après), et Publier.

## Partir sans épargner

Avec `guard`, cliquer sur un lien de menu ou de paintcrumb pendant que les éditions sont non enregistrées demande « Laissez sans enregistrer? » L’action rouge Disard quitte et restaure les valeurs enregistrées. L’accentuation faible, initialement focalisé Continuer l’action d’édition reste sur la page. Le navigateur gère la fermeture d’un onglet. Un routeur personnalisé peut appeler `confirmLeave()`.

## Accès en lecture seule

Afficher « Read only: ... » dans la barre d’alerte et définir `readonly` avec un `readonly-reason` sur le formulaire. Afficher les valeurs en texte et omettre Édition et Enregistrer.

:::example {id="recipes/admin-settings/read-only" label="Lecture seule" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Mise en page de l’administration | `sf-admin-shell` (paquet SIMAI Admin) | `width="read"`. Les sections de paramètres sont des lignes dans la colonne Site de `sf-admin-menu`. |
| En-tête et fil d’Ariane | [En-tête de page](/fr/smart/composite/page-header/) | Définissez `heading` au nom de la section. Le fil d’Ariane mène du site à ses paramètres. |
| Formulaire | [Formulaire](/fr/smart/forms/form/) | `labels="start"`, `footer="sticky"` et `guard`. Le `origin` du formulaire fournit le libellé. Utilisez `origin: {value}` ou `{locked, reason}` sur un champ. Utilisez `propertyType: "email"` pour une adresse e-mail. |
| Cadre de risque | [Boîte de dialogue](/fr/smart/overlays/modal/), [Confirmation](/fr/smart/actions/confirm/) | `size="question"`; `sf-confirm appearance="window" status="danger"` |
| Édition | [Bandeau système](/fr/smart/feedback/alert-bar/), [Confirmation d’une modification](/fr/smart/actions/confirm-change/) | Article avec `level: "info"`, Aperçu comme `action`, et Publier comme `acknowledge` |
| Pas de connexion | [Notification temporaire](/fr/smart/feedback/toast/) | `status="error"` et une action de réessayer |

## Accessibilité

- Donnez la ligne de source de valeur `role="status"`, il est annoncé quand une modification le fait apparaître.
- Pendant l’enregistrement, le formulaire a `aria-busy="true"` et Save annonce qu’il est en cours de chargement.
- Focus Continuer à éditer dans la boîte de dialogue « Laisser sans enregistrer ? » afin qu’un Enter accidentel préserve les modifications.
- Expliquez l’accès en lecture seule dans le texte afin que les utilisateurs puissent dire pourquoi l’édition n’est pas disponible.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Page des paramètres d’administration ».
Règles
1. Consacrez une page sf-admin-shell width="read" à chaque rubrique. Ajoutez une entrée par rubrique dans la colonne « Site » de sf-admin-menu.
2. Utilisez un seul sf-form par page avec labels="start", footer="sticky" et guard. Fournissez les libellés des niveaux de configuration dans origin {own, above}.
3. Pour une valeur héritée du niveau supérieur, utilisez origin {value: <valeur héritée>}. Pour un champ verrouillé à ce niveau, utilisez origin {locked: true, reason}.
4. À réception de sf-form-submit, appelez preventDefault(). Pour un changement sensible, demandez confirmation avec sf-modal size="question" et sf-confirm status="danger". Définissez ensuite form.busy = true. En cas de réussite, appelez form.saved(). Pour des erreurs de validation, appelez form.setErrors({errors}). Si la requête échoue, repassez form.busy à false et proposez « Réessayer » dans une notification.
5. Signalez les changements non publiés dans sf-alert-bar. L’action « Aperçu » ouvre sf-confirm-change dans une boîte de dialogue ; acknowledge correspond à « Publier ».
6. Sans autorisation de modification, ajoutez une entrée au bandeau et appliquez readonly et readonly-reason="…" à sf-form. -->
<sf-form labels="start" footer="sticky" guard label="Général">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Valeur propre à simai.example", "above": "pour tous les sites"},
     "fields": [
       {"key": "name", "label": "Nom du site", "propertyType": "string", "required": true},
       {"key": "from", "label": "Adresse de l’expéditeur", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Fuseau horaire", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "msk", "label": "Moscou, UTC+3"}, {"value": "ekb", "label": "Ekaterinbourg, UTC+5"}],
        "origin": {"value": "msk"}},
       {"key": "lang", "label": "Langue du site", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ru", "label": "Français"}, {"value": "en", "label": "English"}],
        "origin": {"locked": true, "reason": "Verrouillé au niveau « Tous les sites »."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.example", "tz": "ekb", "lang": "ru"}}
  </script>
</sf-form>
```
