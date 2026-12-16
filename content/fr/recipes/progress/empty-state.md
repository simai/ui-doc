---
title: "Première action dans une rubrique vide"
description: "Distinguez une rubrique vide, une recherche sans résultat et un échec de chargement. Proposez une action adaptée à chaque situation."
---

# Première action dans une rubrique vide

Une rubrique vide explique pourquoi elle ne contient rien et comment poursuivre. Sur une première visite, proposez de créer le premier élément. Après une recherche sans résultat, offrez de réinitialiser les filtres. Si les données n’ont pas pu être chargées, indiquez la cause et proposez de réessayer.

## Exemple

Cliquez sur Ajouter un produit. Le premier produit apparaît, et le titre gagne un compte et son propre bouton Ajouter un produit. Démarrer sur restaure l’état vide.

:::example {id="recipes/empty-state/overview" label="Premier article" preview=sandbox log_console=true log_open=false}
:::

## Quand l’utiliser

| Motifs | `kind` | Action |
|:---|:---|:---|
| Pas encore de dossiers | `no-data` | Offrez une action principale pour créer le premier disque. |
| Première visite d’une section | `first-use` | Expliquez la section et offrez une action, comme Créer le premier site. |
| Les données sont en cours de préparation. | `processing` | Expliquez ce qui se passe et combien de temps cela prendra. Aucune action n’est nécessaire. |
| Pas de filtres ou de recherche de correspondances | `nothing-found` | Offrez Réinitialiser les filtres ou Montrer tout. |
| Pas de connexion | `offline` | Expliquez ce qu’il faut vérifier et offrir Retry. |
| Les données n’ont pas été chargées | `error` | La composante fournit Retry. |
| Accès refusé | `no-access` | Offre Demander l’accès, le cas échéant, ou omettre l’action. |

Un état vide de section complète utilise la taille `2` à l’intérieur d’une bordure où la liste apparaîtra. Utilisez `1/2` dans les panneaux et les tables, ou une seule ligne (`layout="inline"`) dans les menus déroulants et les recherches.

## États

Pour une première visite, expliquez la section et offrez une action. Pendant la préparation des données, expliquez ce qui se passe et combien de temps à attendre. Pour aucun match, suggèrez comment ajuster la recherche. Pour une connexion perdue, dites quoi vérifier. Une défaillance de charge affiche une alerte avec Retry.

:::example {id="recipes/empty-state/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, placez l’état vide sous le titre et faites son bouton d’action en largeur. Ouvrez l’exemple plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/empty-state/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Utiliser la densité compacte pour les états vides d’administration. Le paramètre `data-sf-density="compact"` réduit l’illustration, le texte et le bouton par une seule étape de taille.

:::example {id="recipes/empty-state/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Titre de section | [En-tête de page](/fr/smart/composite/page-header/) | Omettez `count` et le bouton `actions` tant qu’il n’y a pas d’enregistrements. Mettez la seule action dans l’état vide. |
| État vide | [État vide](/fr/smart/feedback/empty-state/) | `kind="no-data"`, `size="2"`, `heading-level="2"`, et la coutume `heading` et `text` |
| Première action | [Bouton](/fr/smart/actions/buttons/) | Placez dans la fente `actions` en utilisant le style par défaut. |
| Position | Frontière | `radius-surface border border-outline-variant` autour de l’espace réservé à la liste |
| Premier record | [Liste](/fr/smart/content/list/) | Remplace l’état vide. Déplacer Ajouter dans l’en-tête. |

## Accessibilité

- Utilisez un titre de section pour l’état vide (`heading-level`) afin que les utilisateurs de lecteurs d’écran puissent le trouver par la navigation de cap.
- Cacher l’illustration décorative des lecteurs d’écran. Convoyez sa signification dans le titre et le texte.
- Nommer l’objet dans le bouton d’action, par exemple « Ajouter un produit ».
- Déplacez la mise au point vers le premier enregistrement quand il apparaît.

## Bonnes pratiques

:::example {id="recipes/empty-state/do-dont" label="Bonnes pratiques"}
:::

- Une seule action. Un écran vide mène à une seule étape. Intégrer la fonction « Import » et la documentation via un lien dans le texte ou après la première entrée, plutôt que d’utiliser trois boutons équivalents.
- La raison est véridique. Si le filtre empêche l’affichage, indiquez-le clairement et permet de désactiver le filtre. L’affichage « pas de produits disponibles » avec le filtre activé est interprété comme « les produits ont disparu ».
- **Évitez de répéter le bouton.** Tant que la liste est vide, affichez « Ajouter » uniquement dans l’état vide. Placez-le dans l’en-tête dès que le premier élément existe.
- ** L’erreur  ce n’est pas vide. ** Si les données ne sont pas téléchargées, c’est `kind="error"` avec ’Refaire ’, pas ’Retrouver ’n’a rien trouvé’.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Première action dans une rubrique vide », version ui-1ed6b6c9a040.
Règles
1. Choisissez kind selon la cause : no-data pour une liste sans enregistrements ; first-use lors d’une première visite avec une action de création ; processing pendant la préparation (expliquez le traitement et le délai, sans proposer d’action) ; nothing-found pour une recherche ou un filtre sans résultat ; offline pour une perte de connexion avec nouvelle tentative manuelle et automatique ; error si le chargement échoue (le composant propose de réessayer) ; no-access si les autorisations sont insuffisantes.
2. À l’emplacement de la future liste, placez sf-empty-state size="2" heading-level="2" dans un conteneur radius-surface border border-outline-variant. Utilisez size="1/2" dans un panneau et layout="inline" dans une liste déroulante.
3. Placez une seule action dans slot="actions". Pour no-data, gardez l’apparence par défaut de sf-button. Pour nothing-found, proposez « Réinitialiser les filtres » avec appearance="outline" scheme="on-surface".
4. Sans enregistrement, sf-header-page n’affiche ni count ni action. Dès le premier enregistrement, déplacez « Ajouter » dans l’en-tête. Si la page change sans être rechargée, prévoyez dès le balisage initial <div slot="actions" hidden> avec le bouton, car sf-header-page lit les slots à l’initialisation. Retirez hidden pour le rendre visible. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Produits">
      <sf-breadcrumbs slot="path" aria-label="Chemin de la page" items='[{"label":"Boutique","href":"/shop/"},{"label":"Produits"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="Il n’y a pas encore de produits." text="Ajoutez le premier article – le magasin commencera alors à accepter les commandes..">
        <sf-button slot="actions" icon-start="add" text="Ajouter un produit" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## Voir aussi

- [Liste des enregistrements](/fr/recipes/find/resource-list/) pour un résultat de recherche vide.
- [Filtres dans un panneau latéral](/fr/recipes/find/filter-drawer/) pour une liste filtrée vide.
