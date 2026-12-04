---
title: "Suppression"
description: "Adaptez la suppression à ses conséquences et aux possibilités de restauration. Choisissez entre annulation immédiate et confirmation explicite."
---

# Suppression

Avant de choisir une confirmation, posez-vous deux questions : d’autres personnes perdront-elles l’élément, et pourra-t-on le restaurer ? Si l’élément appartient à l’utilisateur et si la suppression est réversible, supprimez-le immédiatement et proposez « Rétablir » dans une notification. Pour un élément partagé, demandez confirmation dans sa ligne. Pour une suppression irréversible qui touche plusieurs personnes, ouvrez une boîte de dialogue, expliquez les conséquences, puis demandez à l’utilisateur de saisir le nom de l’élément.

## Exemple

### Élément personnel : suppression immédiate

Supprimer le filtre du menu «  - » . Il disparaît immédiatement, et un toast dans le coin offre Undo.

:::example {id="recipes/delete/own" label="Votre filtre" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Élément partagé : demander dans la ligne

Activer l’icône de la corbeille. La ligne devient une question. Annuler restaure la ligne et retourne le focus au bouton de la corbeille.

:::example {id="recipes/delete/shared" label="Fichier de projet" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Suppression irréversible : ouvrir une boîte de dialogue

Activer Supprimer le site, puis le bouton rouge sans entrer le nom du site. Focus se déplace vers le champ, et une explication apparaît sous celui-ci.

:::example {id="recipes/delete/final" label="Suppression du site." preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## Quand l’utiliser

| Élément à supprimer | Modèle de confirmation |
|:---|:---|
| Personnel et récupérable : le filtre, le brouillon ou la vue de table sauvegardée de l’utilisateur | Supprimer immédiatement et offrir Undo dans un toast. |
| Partage : fichier de projet, commentaire ou membre | Demandez dans la ligne où l’utilisateur a activé Supprimer. |
| Irréversible ou affecte beaucoup de personnes : site, base de données ou toutes les données | Ouvrez un dialogue. Décrivez les conséquences, dites « Ceci ne peut pas être annulé » et demandez le nom de l’élément. |

Appliquer les deux mêmes questions à d’autres actions destructrices, comme l’arrêt d’un site ou les paramètres de remise en état.

## États

Supprimez immédiatement un article personnel récupérable et offrez Annuler dans un toast. Pendant que la suppression est en cours, affichez le bouton comme occupé. Si la suppression échoue, expliquez pourquoi dans une alerte et offrez Reessayer. L’état vide après suppression explique où trouver l’article supprimé.

:::example {id="recipes/delete/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, ouvrez la boîte de dialogue de confirmation en plein écran. Empilez les boutons de largeur complète avec l’action destructrice en premier. Ouvrez l’exemple en plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/delete/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Pour la confirmation de l’administration, définissez `data-sf-density="compact"` pour réduire le texte, le champ et les boutons d’une seule étape de taille.

:::example {id="recipes/delete/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Supprimer dans le menu de la ligne | [Liste](/fr/smart/content/list/) | Une action `{id: 'delete', destructive: true}` au `actions` |
| Annuler | [Notification temporaire](/fr/smart/feedback/toast/) | `title` nomme l’élément supprimé, avec `action-text="Rétablir"` et `duration="8000"` |
| Bouton de la corbeille dans la rangée | [Bouton à icône](/fr/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"`, `scheme="on-surface-variant"`, et un `aria-label` nommant l’élément |
| Confirmation en ligne | [Confirmation](/fr/smart/actions/confirm/) | `question` indique ce qui sera supprimé et pour qui ; `status="danger"`, `accept-text="Supprimer"` |
| Déclencheur de la boîte de dialogue | [Bouton](/fr/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| Fenêtre | [Boîte de dialogue](/fr/smart/overlays/modal/) | Utilisez une question qui nomme l’élément pour `heading`. Mettre le formulaire dans `slot="content"` et définir `show-footer="false"`. |
| Conséquences | Appel | Utilisez `bg-surface-container radius-surface p-1`. Mettre l’avertissement final sur sa propre ligne avec `weight-5`. |
| Champ de nom | [Champ de texte](/fr/smart/forms/inputs/) | Étiquetez le champ « Pour confirmer, entrer ... » et utilisez `error-message` pour expliquer ce qu’il faut faire si l’utilisateur active Supprimer trop tôt. |
| Actions de dialogue | [Bouton](/fr/smart/actions/buttons/) | Mettre un bouton rouge rempli `status="danger"` d’abord, puis Annuler avec `appearance="ghost"` et `scheme="on-surface"`. |

## Accessibilité

- Utilisez `role="alertdialog"` avec une question comme le titre. Mettre l’accent initial sur Annuler.
- `Escape` ferme la boîte de dialogue et retourne la mise au point au bouton qui l’a ouverte.
- Associer le champ nom avec les instructions précisant ce qu’il faut saisir.
- Donnez le bouton Annuler dans le toast un nom clair et accessible. Gardez le toast visible pendant qu’il contient de la mise au point.

## Bonnes pratiques

:::example {id="recipes/delete/do-dont" label="Bonnes pratiques"}
:::

- **Nommez le fichier à supprimer dans la question.** Avec « Supprimer le fichier Devis de décembre.xlsx ? », l’utilisateur sait ce qu’il confirme. Une question générique accompagnée de « Confirmer » se valide facilement sans être lue.
- **Distinguez action destructive et erreur.** Les deux utilisent le rouge. Pour un bouton ou une entrée de menu, utilisez `status="danger"`. Pour un champ, un message ou une notification en erreur, utilisez `error`.
- **Permettez de rétablir un élément personnel.** En demandant confirmation pour chaque suppression réversible, on habitue l’utilisateur à valider sans lire, y compris lorsqu’une confirmation est importante.
- **Gardez le bouton rouge plein et actif.** Si l’utilisateur le presse avant d’avoir saisi le nom, placez le focus dans le champ et indiquez ce qu’il doit saisir.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Suppression », version ui-1ed6b6c9a040.
Règles
1. Choisissez le niveau de confirmation selon les personnes concernées et la possibilité de restaurer l’élément.
2. Pour une suppression personnelle et réversible, supprimez immédiatement. Affichez sf-toast avec un titre tel que « Élément supprimé », action-text="Rétablir" et duration="8000". Restaurez l’élément à réception de sf-toast-action.
3. Pour un élément partagé, remplacez la ligne par sf-confirm. Dans question, nommez l’élément et les personnes concernées. Utilisez status="danger" et accept-text="Supprimer". « Annuler » rétablit la ligne et rend le focus à son bouton de suppression.
4. Pour une suppression définitive, utilisez sf-modal avec une question qui nomme l’élément dans heading. Placez un formulaire dans slot="content" avec show-footer="false". Décrivez les conséquences dans un bloc bg-surface-container radius-surface p-1. Indiquez « Restauration impossible » sur une ligne weight-5 et demandez de saisir le nom de l’élément.
5. Gardez le bouton destructif plein et actif. Si le nom est absent ou incorrect à la soumission, appliquez invalid au champ et placez-y le focus.
6. La boîte de dialogue affiche une copie du formulaire. Attachez les écouteurs submit et input à document.
7. Utilisez status="danger" pour les boutons et les menus et error pour les champs et les messages. Évitez « Voulez-vous vraiment continuer ? ». -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Supprimer le site" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="Supprimer le site shop-example?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">La suppression du site., 3 bases de données, 1,2 Go de fichiers et 14 Sauvegardes.</p>
        <p class="m-0 weight-medium">Il est impossible de retourner..</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="Pour confirmer, veuillez saisir shop-example" autocomplete="off" error-message="Saisissez shop-example — Vous confirmez ainsi la suppression."></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Supprimer le site"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Annuler" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

Définissez la largeur de dialogue avec `width`. La page construit l’appel expliquant les conséquences.

## Voir aussi

- [Liste des enregistrements](/fr/recipes/find/resource-list/)
- [Fiche détaillée](/fr/recipes/edit/record-card/) avec Supprimer dans le menu ’
