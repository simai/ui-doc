---
title: "Fiche détaillée"
description: "Présentez un enregistrement sur une page avec un lien de retour à la liste, un titre accompagné de ses actions, des paires libellé-valeur et un historique."
---

# Fiche détaillée

Une ligne de liste ouvre la fiche d’un site, d’une commande ou d’un utilisateur. En haut, proposez un retour à la liste et les actions propres à cet enregistrement. Présentez ensuite ses propriétés par paires libellé-valeur, puis son historique.

## Exemple

Placez les actions secondaires dans le menu --. Placez l’action destructrice en dernier, sous un diviseur. Sur des écrans étroits, l’histoire se déplace sous les détails.

:::example {id="recipes/record-card/overview" label="Site" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## Quand l’utiliser

- L’utilisateur veut inspecter un seul enregistrement et peut avoir besoin de l’éditer.
- Ses détails sont des valeurs courtes telles qu’une adresse, un type, un délai, un propriétaire ou un montant.

Si les utilisateurs changent fréquemment un champ à la fois, utilisez [Propriétés de l’enregistrement](/fr/sets/view/properties/) pour l’édition en ligne. Utilisez [Revêtements de plafond en carreaux.](/fr/recipes/notify/dashboard/) pour un résumé de deux à quatre chiffres sans colonne d’étiquettes.

## États

Pendant le chargement, affichez un détenteur de place à la hauteur de la section. Affichez les valeurs manquantes comme « Non spécifié ». Marquez un problème avec un statut de ligne et une courte explication. Si l’enregistrement est manquant ou l’accès est refusé, affichez un état vide qui explique ce qu’il faut faire.

:::example {id="recipes/record-card/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, les sections empilent dans une colonne avec l’historique sous les détails. Gardez - - dans le titre et affichez Édition comme une icône à côté de la section. Ouvrez l’exemple plein écran et sélectionnez la largeur du téléphone.

:::example {id="recipes/record-card/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Pour la densité compacte dans l’interface d’administration, définissez `data-sf-density="compact"` sur la racine de l’écran. Détails lignes et boutons deviennent une taille plus petite.

:::example {id="recipes/record-card/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Fil d’Ariane et titre | [En-tête de page](/fr/smart/composite/page-header/) | Utilisez le nom de l’enregistrement pour `heading`. Mettez [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) dans la fente `path`. L’élément final n’a pas de lien. |
| Ouvrir le site | [Bouton](/fr/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| Actions supplémentaires | [Bouton à icône](/fr/smart/actions/icon-buttons/) et [Menu contextuel](/fr/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label`, `aria-haspopup="menu"`. Mettre l’élément destructeur en dernier avec `danger: true`. |
| Rubrique | [Carte](/fr/components/content/card/) | `section.sf-card` avec un `h2` et un bouton Édition utilisant `appearance="ghost"` et `scheme="on-surface"` |
| Information | [Liste de propriétés](/fr/smart/content/list-description/) | Utilisez `empty-text="Non spécifié."` pour les valeurs manquantes, `status` sur une ligne, et `mono` et `copy` pour un chemin. |
| Historique | [Chronologie](/fr/smart/content/list-timeline/) | `size="1/2"` avec les événements les plus récents d’abord |

## Accessibilité

- Marquez chaque section comme `section` avec un `h2` afin que les lecteurs puissent naviguer dans la carte par cap.
- Présentez les détails comme paires de valeurs-étiquettes qu’un lecteur d’écran peut annoncer ensemble. Donnez les états de ligne des étiquettes de texte.
- Donnez à - - un nom accessible comme « Plus d’actions sur le site », indiquez qu’il ouvre un menu et placez l’action destructrice en dernier.
- Le bouton de copie du chemin annonce « Copied ».
- Parcours au clavier : fil d’Ariane, « Ouvrir le site », menu « ⋯ », « Modifier », puis les lignes de propriétés comportant des actions.

## Bonnes pratiques

:::example {id="recipes/record-card/do-dont" label="Bonnes pratiques"}
:::

- Vide – par mots. « Non spécifié » est utilisé pour indiquer un manque de données : un tiret est interprété comme « non chargé ».
- Informations – en texte. La fiche de saisie affiche les valeurs en texte ; pour les modifier, utilisez le bouton « Modifier » dans la section. Les champs « uniquement en lecture » apparaissent comme un formulaire qui ne peut pas être rempli.
- Les informations ne sont pas présentées dans un tableau avec des encadrés. Les paires « légende – valeur » constituent une liste d’informations, et non un tableau : les lignes entre les cellules séparent le texte.
- Une seule bouton-lien, le reste se trouve dans «⋯». Dans le titre : accès et menu ; le bouton « Supprimer » ne devrait pas être séparé d’un bouton rouge à côté de « Modifier ».

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Fiche détaillée », version ui-1ed6b6c9a040.
Règles
1. Placez data-sf-density="compact" à la racine de l’écran d’administration.
2. Donnez à sf-header-page le nom de l’enregistrement dans heading. Placez sf-breadcrumbs dans slot="path" et omettez href sur le dernier élément.
3. Dans slot="actions", utilisez sf-button avec appearance="outline", scheme="on-surface" et href pour la navigation. Regroupez les autres actions dans sf-menu-context, ouvert par sf-button-icon avec icon="more_horiz", aria-label et aria-haspopup="menu". Placez l’action destructive en dernier après un séparateur et définissez danger: true.
4. Pour chaque section, utilisez section.sf-card avec un h2 class="m-0 text-1 weight-medium" et un sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Modifier".
5. Présentez les propriétés avec sf-list-description empty-text="Non renseigné". Utilisez status pour la ligne d’état, mono et copy pour le chemin et la clé. Évitez les champs en lecture seule et les tableaux avec bordures.
6. Placez sf-list-timeline size="1/2" à côté des détails avec md:grid-col-3 et md:col-span-2 sur les détails. Sur petit écran, placez l’historique en dessous. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Le magasin « Nord Vents »">
      <sf-breadcrumbs slot="path" aria-label="Chemin de la page" items='[{"label":"Sites","href":"/sites/"},{"label":"Le magasin « Nord Vents »"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Ouvrir le site." href="https://vent-du-nord.example/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="Plus d’actions sur le site." aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Actions sur le site."></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Information</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Modifier"></sf-button>
        </div>
        <sf-list-description empty-text="Non spécifié.">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Adresse", "value": "vent-du-nord.example", "href": "https://vent-du-nord.example/"},
            {"label": "Certificat", "value": "Valable jusqu’au 14 décembre", "status": "success"},
            {"label": "Racine du site.", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Responsable", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">Historique</h2>
        <sf-list-timeline size="1/2" label="Histoire du site.">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Une sauvegarde a été créée."}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'Arrêtez.', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Supprimer le site', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Chaque section a sa propre liste de description et colonne d’étiquette.

## Voir aussi

- [Liste des enregistrements](/fr/recipes/find/resource-list/) — où l’utilisateur ouvre un enregistrement
- [Formulaire de paramètres](/fr/recipes/edit/settings-form/) — où Editer mène
- [Suppression](/fr/recipes/remove/delete/) — l’élément Supprimer dans le menu -
