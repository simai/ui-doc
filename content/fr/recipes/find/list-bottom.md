---
title: "Navigation en bas de liste"
description: "Indiquez la position de l’utilisateur dans une liste, le nombre total d’enregistrements et les moyens d’accéder aux résultats suivants."
---

# Navigation en bas de liste

Le bas de la liste indique le nombre total d’enregistrements, la plage affichée et le moyen de poursuivre. Choisissez la navigation selon le contexte : numéro de page pour un tableau, liens pour un catalogue, chargement de la suite pour un fil.

## Exemple

Parcourez les commandes de magasin dans la zone d’administration. Utilisez une flèche ou entrez un numéro de page. Sélectionner « 20 par page » change la taille de la page et retourne à la première page. Changez les vues au-dessus de la liste pour comparer le catalogue et les pied de page de flux.

:::example {id="recipes/list-bottom/overview" label="Commandes" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Liste | Pied de page |
|:---|:---|
| Tableau ou liste d’administration avec un nombre d’enregistrements connu | Une ligne: « 41–60 de 240 · 20 par page ‹ · ‹ [3] de 12 › » en utilisant `field` |
| Recherche de catalogue ou de site | Utilisez `numbers` avec des liens `?page=` fournis par le serveur qui fonctionnent également sans scripts. Affichez jusqu’à sept positions, ou cinq sur les téléphones. |
| Nombre de pages inconnues | « Retour / Suivant » avec `arrows`, `count-known="false"` et `has-next` |
| Serveur utilise des curseurs et n’a pas de dernière page | « Démarrer · Suivant » avec `cursor` |
| Flux, messages ou commentaires | « Afficher plus » avec `more`, séparé des flèches |
| Carte ou article d’enregistrement | Utilisez le [Navigation entre pages](/fr/smart/navigation/pager/) avec « ‹ 3 de 240 › » ou « Précédent / Suivant ». |

## États

:::example {id="recipes/list-bottom/states" label="Niveaux inférieurs" preview=sandbox}
:::

## Sur téléphone

Ouvrez l’exemple à la largeur du téléphone. Le pied de page administrateur se enveloppe sur deux lignes: « 1–20 de 340 » et « 20 par page » au-dessus de la page centrée navigation. Catalogue pagination se rétrécit à cinq positions, et « Afficher plus » reste centré.

:::example {id="recipes/list-bottom/phone" label="Le dernier élément de la liste sur le téléphone." preview=sandbox}
:::

## Densité

Utilisez la densité compacte dans la zone d’administration avec la taille 1/2 boutons et l’entrée et l’espacement des boutons plus serrés. Utilisez la taille régulière sur un site.

:::example {id="recipes/list-bottom/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Écrivez la plage comme « 41-60 de 240 » sans préfixe « Total ».
- Évaluation – avec un tiret : «~12 000 »; chiffre exact – en cliquant sur « Afficher le chiffre ».
- Utilisez « 20 par page », avec des options de menu pour 10, 20, 50 et 100.
- Expliquez ce qui a échoué : « Impossible de charger 20 messages supplémentaires », avec le bouton « Réessayer ».

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Portée | Ligne d’état de la page | « 41–60 de 240 » en texte muet avec chiffres tabulaires |
| Taille de la page | [Bouton](/fr/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"` et `menu`. Sur `sf-button-select`, revenez à la première page. |
| Navigation des pages | [Pagination](/fr/smart/navigation/pagination/) | Définir `appearance` pour la liste, avec `total`, `page-size` et `current`. Un `appearance` explicite ne rend que la navigation. Placez la portée et la taille de la page à côté. |
| Afficher plus | [Pagination](/fr/smart/navigation/pagination/) | `appearance="more"`, `show-more-busy` pendant le chargement, et `sf-pagination-load-more` |
| Vide | [État vide](/fr/smart/feedback/empty-state/) | `kind="nothing-found"`. Omettre le pied de page. |
| Mise en page du téléphone | Règle du style de page | Centrer la navigation sur sa propre ligne avec `flex-basis: 100%`. |

## Accessibilité

Navigation au clavier

1. Après la dernière ligne de la liste : « 20 » ouvre le menu, les flèches et « Entrée » sélectionnent ; ensuite, « Retour au début », « Précédent », le champ de la page, « Suivant », « Fin ».
2. Dans le champ prévu à cet effet, saisissez un nombre et appuyez sur Entrée. Un nombre incorrect renvoie à la page actuelle.
3. Après le passage, l’attention se porte sur le bouton maintenu ; après « Afficher plus », l’attention se déplace vers la première ligne nouvelle.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Navigation des pages | Navigation « Commander les pages » | `aria-label` |
| Numéro de page | « Page 5, actuelle » | Pagination |
| Désactivé Précédent | « Page précédente, indisponible » | Pagination |
| Taille | « 20 par page, menu » | Bouton avec `menu` |

## Bonnes pratiques

:::example {id="recipes/list-bottom/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- Les boutons situés aux extrémités s’éteignent au lieu de disparaître. La ligne ne change pas de largeur, et le doigt ne se perd pas.
- Vide – c’est l’absence de base. Un intervalle « 0/0 » et des aiguilles éteintes ne disent rien ; cet état de vide indique ce qu’il faut faire.
- Les numéros de catalogue – liens. Les moteurs de recherche et les personnes sans expérience cliquent sur `?page=`.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Navigation en bas de liste », version ui-1ed6b6c9a040.
Règles
1. Choisissez appearance sur sf-pagination selon la liste : "field" pour les tableaux d’administration, "numbers" avec les liens ?page= du serveur pour un catalogue, "arrows" avec count-known="false" et has-next si le total est inconnu, "cursor" pour une pagination par curseur et "more" seul au centre d’une ligne pour un fil.
2. Dans l’administration, utilisez une seule ligne : plage discrète (« 41–60 sur 240 »), sf-button (« 20 par page ») avec appearance="ghost" scheme="on-surface" et menu, puis sf-pagination à l’extrémité. En précisant appearance, seule la navigation est rendue. Utilisez gap-1/3.
3. Sur téléphone, placez la plage et la taille de page au-dessus de la navigation centrée (flex-basis: 100%).
4. Un changement de taille de page ramène à la première page. Laissez visibles les boutons désactivés en début et fin de liste.
5. Pour une liste vide, affichez sf-empty-state et retirez le pied de liste. Appliquez show-more-busy pendant le chargement. En cas d’échec, indiquez la raison et proposez « Réessayer ».
6. Dans l’administration, utilisez data-sf-density="compact" et size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 Sortie de 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="Avec le 20" icon-end="expand_more" menu='[{"id":"20","text":"Avec le 20"},{"id":"50","text":"Avec le 50"},{"id":"100","text":"Avec le 100"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Pages des commandes"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Commandes, pages et utilisateurs : champ de page ou curseur |
| Sites et magasins Larena et Bitrix | Catalogue et recherche: numéros de page liés |
| SIMAI Pro mail et chat | Liste des messages : Afficher plus |

## Points à retenir

Le [Vue en tableau](/fr/sets/view/table/) rend la portée, la taille de la page et la navigation en une seule rangée de pied. Pour une liste simple, assemblez les pièces comme indiqué ici. Pagination ne gère que la navigation.

## Voir aussi

- [Pagination](/fr/smart/navigation/pagination/) — variantes et paramètres
- [Navigation entre pages](/fr/smart/navigation/pager/) — Déplacement entre les documents ou les articles
- [Liste des enregistrements](/fr/recipes/find/resource-list/) — l’écran de liste complet
