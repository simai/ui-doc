---
title: "Formulaire de paramètres"
description: "Répartissez les paramètres par cartes, associez chaque champ à son libellé et proposez une action commune pour enregistrer les modifications."
---

# Formulaire de paramètres

Regroupez les paramètres d’un site, d’un projet ou d’un compte par sujet. Les champs, leurs libellés et leurs indications occupent une seule colonne. En bas de la page, une action commune enregistre les modifications.

## Exemple

Effacer le nom et sélectionner Enregistrer. Le champ explique ce qu’il faut corriger et recevoir la mise au point. Saisissez un nom et enregistrez pour voir la confirmation dans le coin. Annuler restaure les valeurs originales.

:::example {id="recipes/settings-form/overview" label="Paramètres du site" preview=sandbox log="change" log_console=true log_open=false}
:::

## Quand l’utiliser

- Plus de cinq ou six paramètres se retrouvent dans des sections significatives.
- L’utilisateur applique les modifications avec un bouton.

Pour un ou deux paramètres qui s’appliquent immédiatement, placez des commutateurs sur la page sans bouton Enregistrer. Utilisez le [Menu des paramètres](/fr/smart/navigation/settings/) pour les préférences de vue telles que la densité, les colonnes et l’ordre de tri. Mettez un formulaire court avec deux ou trois champs dans une boîte de dialogue. Pour les paramètres hérités de tous les sites, voir [Page des paramètres d’administration](/fr/recipes/edit/admin-settings/).

## États

Après Enregistrer, affichez une erreur dans chaque champ invalide avec des instructions pour le corriger. Pendant l’enregistrement, marquez le bouton comme occupé et ignorez les presses répétées. Confirmez le succès brièvement. Si l’enregistrement échoue, conservez les modifications dans le formulaire et offrez Reessayer dans la notification.

:::example {id="recipes/settings-form/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, empilez les sections verticalement. Les champs s’étendent sur toute la largeur avec les étiquettes au-dessus d’eux. Gardez Enregistrer et Annuler dans une rangée sous le formulaire. Ouvrez l’exemple plein écran et sélectionnez largeur du téléphone.

:::example {id="recipes/settings-form/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Utilisez la densité compacte pour les paramètres d’administration. Définissez `data-sf-density="compact"` sur la racine de l’écran pour réduire les champs, les cases à cocher et les boutons d’une seule étape.

:::example {id="recipes/settings-form/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| En-tête et fil d’Ariane | [En-tête de page](/fr/smart/composite/page-header/) | `heading` et un fil d’Ariane passant par l’enregistrement qui possède ces paramètres |
| Rubrique | [Carte](/fr/components/content/card/) | `section.sf-card` avec un `h2`. Utilisez `gap-3` entre les cartes et leur propre rembourrage à l’intérieur. Limitez la colonne de forme à `max-w-h0`. |
| Champs de texte | [Champ de texte](/fr/smart/forms/inputs/), [Zone de texte](/fr/smart/forms/textarea/) | Placez `label` au-dessus du champ. Fournissez des conseils avec `hint` et utilisez `required` et `error-message` sur les champs requis. |
| Un choix | [Boutons radio](/fr/smart/forms/radio/) | Grouper dans un `fieldset` avec un `legend`. Donner des options un `description`. |
| En marche ou en arrêt | [Case à cocher](/fr/smart/forms/checkbox/) | Utilisez `label` et `description`. Utilisez une case à cocher pour une valeur soumise avec Save. Un commutateur prend effet immédiatement. |
| Partie d’une réponse | [Champ de texte](/fr/smart/forms/inputs/) | Placez le code postal et la ville dans une ligne `flex flex-wrap gap-1`. Taillez les enveloppes de champ à la réponse: `w-e6` pour le code postal et `flex-auto w-f6` pour la ville. |
| Actions | [Bouton](/fr/smart/actions/buttons/) | Enregistrer utilise `native-type="submit"` avec l’apparence par défaut. Annuler utilise `native-type="reset"`, `appearance="ghost"` et `scheme="on-surface"`. |
| Résultat | [Notification temporaire](/fr/smart/feedback/toast/) | `status="success"` et `duration="5000"` dans un conteneur d’angle avec `role="status"` |

## Accessibilité

- Donnez à chaque champ une étiquette visible. Associez l’indice et l’erreur au champ, donc un lecteur d’écran les annonce ensemble.
- Après Enregistrer avec les erreurs, déplacer la mise au point dans le premier champ invalide.
- Utilisez un `fieldset` et `legend` pour le groupe radio « Qui peut voir le site? ».
- Annoncez le résultat de sauvegarde, par exemple « Paramètres sauvegardés ».
- L’ordre des claviers suit les champs de chaque section, puis Enregistrer et Annuler.

## Bonnes pratiques

:::example {id="recipes/settings-form/do-dont" label="Bonnes pratiques"}
:::

- « Annulation » est discrète. La couleur rouge indique « supprimer ou ne pas revenir »; « Annulation » ne perturbe rien, donc elle n’implique pas de modifications.
- L’erreur se situe dans le champ. Le message est affiché sous le champ et indique les actions à effectuer. La bannière générale « Formulaire incomplet ou incorrect » au-dessus du formulaire ne précise pas où se trouve l’erreur, et l’utilisateur doit la trouver lui-même.
- La légende est visible au-dessus du champ. La légende est toujours visible ; uniquement un exemple de format est présent dans le champ lui-même. La légende disparaît dès que l’utilisateur commence à taper.
- Une seule bouton « Enregistrer » pour le formulaire. Pas une bouton pour chaque élément : l’utilisateur ne comprend pas ce qui est enregistré et ce qui ne l’est pas.
- Les champs avec bordure, la vue ne change pas. Le remplissage est uniquement pour la recherche et les filtres au-dessus de la table. Il n’est pas mis sur la zone grise du champ : la première carte de la section doit être affichée. Pourquoi – dans le guide [Formulaires : fonds et regroupement des champs](/fr/guide/colour/forms/).

Lorsque les mêmes paramètres apparaissent dans un tiroir, séparer les groupes avec les rubriques et les diviseurs, comme dans [Filtres dans un panneau latéral](/fr/recipes/find/filter-drawer/). Omettre les cartes imbriquées. Sur téléphone, empiler les champs de code de ville et de code postal et garder les boutons à la fin du formulaire.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Formulaire de paramètres », version ui-1ed6b6c9a040.
Règles
1. Appliquez data-sf-density="compact" à la racine de l’écran d’administration. Utilisez sf-header-page avec un fil d’Ariane qui passe par l’enregistrement.
2. Disposez le formulaire sur une colonne avec max-w-h0. Utilisez section.sf-card pour chaque groupe et attribuez class="m-0 text-1 weight-medium" à son h2.
3. Placez un libellé au-dessus de chaque champ. Réservez placeholder aux exemples de format et hint aux indications. Gardez les champs à bordure par défaut sans appearance="filled". Regroupez les parties d’une même réponse sur une ligne avec flex flex-wrap gap-1. Adaptez chaque conteneur : div class="w-e6" pour le code postal et div class="flex-auto w-f6" pour la ville.
4. Sur les champs obligatoires, définissez required et error-message. En cas d’erreur, la page applique invalid et amène le focus sur le champ. N’ajoutez pas de bandeau d’erreur global.
5. Pour un choix unique, regroupez les sf-radio dans un fieldset avec legend. Pour une option binaire, utilisez sf-checkbox avec label et description. Réservez sf-switch aux changements immédiats.
6. Sous le dernier groupe, proposez sf-button native-type="submit" text="Enregistrer" avec son apparence par défaut et sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Annuler". Omettez status="danger".
7. Après l’enregistrement, affichez sf-toast status="success" icon="check_circle" duration="5000" dans un conteneur role="status" dans un coin de l’écran. -->
<div data-sf-density="compact">
  <sf-header-page heading="Paramètres du site">
    <sf-breadcrumbs slot="path" aria-label="Chemin de la page" items='[{"label":"Sites","href":"/sites/"},{"label":"Le magasin « Nord Vents »","href":"/sites/s1/"},{"label":"Réglages"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">Général</h2>
      <sf-input id="settings-name" name="name" label="Nom du site" required error-message="Saisissez le nom."></sf-input>
      <sf-input name="domain" label="Adresse" input-type="url" placeholder="https://example.org" hint="Ce site est accessible aux visiteurs via cette adresse."></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Accès</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Qui consulte le site ?</legend>
        <sf-radio name="access" value="all" label="Tous les visiteurs" checked></sf-radio>
        <sf-radio name="access" value="link" label="Uniquement via le lien." description="Le site ne figure pas dans les résultats de recherche."></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="Afficher dans les moteurs de recherche" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Adresse pour les lettres.</h2>
      <sf-input name="street" label="Rue, maison"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="Ville"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Indice" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Enregistrer"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Annuler"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Les paramètres ont été sauvegardés.');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## Voir aussi

- [Fiche détaillée](/fr/recipes/edit/record-card/) — où les utilisateurs ouvrent les paramètres
- [Suppression](/fr/recipes/remove/delete/) — paramètres destructeurs tels que la suppression d’un site ou la remise en état de ses données
