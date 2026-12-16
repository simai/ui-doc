---
title: "Sélection de lignes et actions groupées"
description: "Regroupez les actions applicables aux lignes sélectionnées et indiquez leur nombre dans une barre qui remplace les outils habituels du tableau."
---

# Sélection de lignes et actions groupées

La sélection de plusieurs lignes remplace les outils habituels du tableau par un compteur et des actions groupées. L’utilisateur peut ainsi agir sur sa sélection sans changer de page.

## Exemple

Sélectionnez deux ou trois nouvelles. La barre « N sélectionnée » apparaît au-dessus du tableau. La publication est réversible et prend effet immédiatement. Supprimer demande confirmation, puis offre Annuler.

:::example {id="recipes/bulk-actions/overview" label="Actualités" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

La table utilise [Vue en tableau](/fr/sets/view/table/) du jeu Pro. La page construit la barre « N sélectionnée » lorsqu’elle reçoit un événement de sélection.

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Une action s’applique à plusieurs documents, comme la publication, le déménagement ou la suppression. | Cochez les cases de ligne et une barre « N sélectionnée » |
| Nombreux documents, avec recherche ou filtres pour restreindre la sélection | Utilisez le même motif plus Sélectionnez tout dans l’en-tête de la table. |
| Une rangée a une à trois actions communes. | Afficher ces icônes comme des icônes de rangée. Mettre d’autres actions dans «  - ». |
| Une action s’applique toujours à tous les éléments, comme les déchets vides. | Placez un bouton au-dessus de la liste. Aucune sélection n’est nécessaire. |
| La sélection fournit une valeur de formulaire, comme un destinataire. | Utilisez un champ de sélection. |
| Éléments personnels réversibles tels qu’une vue ou un filtre sauvegardés | Offrez-vous sans question. Voir [Suppression](/fr/recipes/remove/delete/). |

## États

:::example {id="recipes/bulk-actions/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, affichez la vue de la liste uniquement. Sélectionnez avec une case à cocher ou une longue pression. La barre « N sélectionnée » est située au-dessus de la liste avec des actions au-dessous. Utilisez une boîte de dialogue pour confirmer. Ouvrez l’exemple en plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/bulk-actions/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Pour une table d’administration, définissez `data-sf-density="compact"` sur la racine de l’écran pour réduire les cases à cocher, les icônes et la barre de sélection par une étape de taille.

:::example {id="recipes/bulk-actions/density" label="Densité" preview=sandbox}
:::

## Libellés

| Position | Présentation conseillée | Éviter |
|:---|:---|:---|
| Barre de sélection | « 3 sélectionné » · « Célébration » | « 3 éléments marqués » |
| Question | « Supprimer 3 articles de nouvelles ? » | -- Tu es sûr? |
| Conséquences | « Ils disparaîtront du site et les résultats de recherche. Vous pouvez les restaurer de la poubelle pendant 30 jours. » | « Cette action est irréversible ! » |
| Bouton | « Supprimer 3 articles de nouvelles » / « Annuler » | « Oui » / « Non » |
| Après | « 3 nouvelles supprimées » · « Désormais » | « Opération effectuée avec succès » |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Cochez les cases et sélectionnez tout dans l’en-tête | [Vue en tableau](/fr/sets/view/table/) | La sélection est intégrée. Écoutez `sf-view-table-select` avec `ids`. |
| La barre « N sélectionnée » remplace la barre d’outils | Page | Sur `sf-view-table-select`, montrez le nombre, la sélection claire et les actions espacées de 8 px. |
| Boutons d’action en vrac, avec l’action destructrice en dernier | [Bouton](/fr/smart/actions/buttons/) | `appearance="outline"` et `scheme="on-surface"`. Utilisez `status="danger"` pour supprimer. |
| Jusqu’à trois icônes de rangée, avec d’autres actions dans «  - » | [Vue en tableau](/fr/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Confirmation avec rempli Supprimer et assoupli Annuler, avec mise au point initiale sur Annuler | [Boîte de dialogue](/fr/smart/overlays/modal/) et [Confirmation](/fr/smart/actions/confirm/) | Utiliser `sf-modal size="question" initial-focus="safe"` contenant `sf-confirm status="danger" destructive appearance="window"`. |
| Après cela, affichez « N supprimé » avec Annuler. | [`SF.notify`](/fr/guide/functions/actions/notify/) | `action: {label: 'Annuler'}` |

## Accessibilité

- Utilisez ↑ et ↓ pour déplacer entre les lignes, espacez pour sélectionner une ligne, et Maj + F10 ou la touche Menu pour ouvrir le menu de la ligne.
- Inclure le titre de la ligne dans le nom de la case à cocher, par exemple « Choisir la vente d’automne ».
- Annoncez le nombre sélectionné, par exemple « 3 sélectionné ».
- Dans la boîte de dialogue de confirmation, focus Annuler ainsi Entrée et Espace ne suppriment pas. L’Esc s’annule. Après la réponse, replacez focus sur le bouton action.

## Bonnes pratiques

- **Utilisez des boutons à contour pour la sélection.** Réservez le bouton plein à l’action principale de la page. Placez « Supprimer » en dernier, avec un contour de couleur danger.
- **Nommez les éléments concernés.** Posez la question « Supprimer 3 actualités ? » et nommez le bouton « Supprimer 3 actualités ». Les deux libellés précisent la portée de l’action.
- **Effacez la sélection après l’action.** Masquez le compteur de sélection et rétablissez la barre d’outils.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Sélection de lignes et actions groupées », version ui-1ed6b6c9a040.
Règles
1. Utilisez le tableau Pro sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". Omettez bulkActions : la page construit la barre de sélection.
2. À réception de sf-view-table-select, lisez detail.ids. Si ids.length > 0, remplacez la barre d’outils par « N éléments sélectionnés », « Effacer la sélection » (ghost on-surface) et les actions espacées de 8 px. Utilisez outline on-surface pour les actions ordinaires. Placez « Supprimer » en dernier avec outline et status="danger".
3. Une action réversible, comme le retrait de publication, s’applique immédiatement. Proposez « Rétablir » avec SF.notify.
4. Pour supprimer, placez sf-confirm status="danger" destructive appearance="window" dans sf-modal size="question" initial-focus="safe". Utilisez question="Supprimer N actualités ?", précisez dans consequence ce qui disparaîtra et si la restauration est possible, puis définissez accept-text="Supprimer N actualités".
5. Après suppression, appelez SF.notify({status: 'neutral', icon: 'delete', title: 'N actualités supprimées', action: {label: 'Rétablir'}}). Effacez ensuite la sélection avec clearSelection. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Effacer la sélection"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Publier"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Supprimer"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `Sélection ${ids.length}`;
  });
</script>
```

## Cas d’utilisation

- Enregistrez les listes dans Larena admin pour les nouvelles, les produits et les pages.
- Tableaux SIMAI Pro.
- Les actions de la boîte aux lettres telles que l’archive, la marque comme lue et la suppression.

## Points à retenir

Construisez la barre « N sélectionnée » sur la page comme dans l’exemple. Évitez les actions de la table en vrac ici : elle les rend comme trois boutons remplis.

## Voir aussi

- [Barre d’outils d’une liste](/fr/recipes/find/list-toolbar/)
- [Suppression](/fr/recipes/remove/delete/)
- [Choisir le type de message](/fr/recipes/notify/which-message/)
- [Vue en tableau](/fr/sets/view/table/), [Confirmation](/fr/smart/actions/confirm/)
