---
title: "Parcours de commande"
description: "Organisez le panier, la livraison, le paiement et la confirmation par étapes. Affichez le tarif et le délai de chaque mode de livraison et proposez uniquement les dates disponibles."
---

# Parcours de commande

L’acheteur vérifie son panier, choisit la livraison et sa date, saisit son numéro de téléphone et son adresse, puis sélectionne le paiement et confirme la commande. Indiquez à chaque étape ce qu’il reste à faire et le montant à payer.

## Exemple

Sélectionnez Suivant pour avancer ou sélectionner une étape terminée pour la revoir. Choisissez une méthode de livraison différente pour recalculer le total. Affiner l’exemple à la largeur du téléphone. Le total se déplace de la colonne latérale dans le bouton Suivant.

:::example {id="recipes/checkout/overview" label="Magasin de thé" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Les acheteurs passent leurs propres commandes sur le site du magasin | Cette recette |
| Deux à six modes de livraison et de paiement diffèrent en termes de prix et de calendrier | Lignes en un seul cadre avec un prix et une durée dans chaque ligne |
| La livraison n’est pas disponible à certaines dates | Un sélecteur de date avec des limites |
| Réorganisation en un clic d’une commande précédente | Un bouton et une confirmation |
| Un gestionnaire entre l’ordre dans l’interface d’administration | [Enregistrement du formulaire et gestion des erreurs](/fr/recipes/edit/save-and-errors/) |
| Étapes de suivi de l’ordre après paiement | [Statut de commande](/fr/recipes/progress/order-status/) |

## Panier

Placez une case à cocher à côté de chaque article, une case à cocher du fabricant au-dessus des articles du fabricant, et sélectionnez tout au-dessus du panier. Enlever sélectionné enlève tous les articles vérifiés. Le contrôle de la quantité enlève également un seul article: à une quantité d’un, le bouton moins devient un bouton de poubelle.

Sélectionnez un fabricant pour sélectionner ses articles. Désélectionnez un article pour mettre à la fois le fabricant et Sélectionnez toutes les cases à cocher dans leur état mixte. Sélectionnez Supprimer sélectionné, puis désactivez le toast.

:::example {id="recipes/checkout/cart" label="Panier" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## États

:::example {id="recipes/checkout/states" label="États" preview=sandbox}
:::

## Sur téléphone

La ligne d’étape devient « Étape 2 de 4. » Les champs forment une colonne. Le total se déplace de la colonne de résumé dans le bouton principal, par exemple « Next · -5,070. » Ouvrez l’exemple plein écran et sélectionnez la largeur du téléphone.

:::example {id="recipes/checkout/phone" label="Téléphone" preview=sandbox}
:::

## Densité

La caisse de magasin utilise une densité standard. Utilisez une densité compacte uniquement lorsqu’un gestionnaire fait les mêmes choix dans l’interface d’administration.

:::example {id="recipes/checkout/density" label="Densité" preview=sandbox}
:::

## Libellés

- « Panier » – « Sélectionner tout », « Supprimer les éléments sélectionnés »; le message indique ce qui a été retiré : « Retiré du panier : 2 articles », « Retiré du panier : tasse, 80 ml » – et un bouton « Revenir ».
- Nommez les modes de livraison du point de vue de l’acheteur : « Par transporteur », « Retrait en point relais » ou « La Poste ». Précisez le service, par exemple « Livraison sur le créneau de votre choix ».
- Durée : exprimée comme « 2–3 jours », « demain » ; Prix : « 3,50 € », « gratuit ».
- **Erreur :** Quelles actions entreprendre : « Sélectionner un mode de paiement », « Indiquer le numéro intégralement ».
- Le bouton principal à l’étape finale est « Passer commande », et non « Suivant ». Sur le téléphone, il indique : « Suivant · 50,70 € ».

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Sélectionnez un article, des articles du fabricant ou tous les articles | [Case à cocher](/fr/smart/forms/checkbox/) | `checked`. Utilisez `indeterminate` pour la sélection partielle. |
| Supprimer tous les éléments sélectionnés | [Bouton](/fr/smart/actions/buttons/) | Supprimer les utilisations sélectionnées `appearance="ghost"`, `scheme="on-surface"` et `icon-start="delete"`. Définir `disabled` lorsque rien n’est sélectionné. |
| Changer la quantité ou enlever un article | [Quantité](/fr/smart/forms/quantity/) | `min="1"`, `removable` et `remove-label="Supprimer de la corbeille."`. La page supprime la ligne du `sf-input-quantity-remove`. |
| Annuler après l’enlèvement | [Notification temporaire](/fr/smart/feedback/toast/) | `SF.notify({action: {label: 'Rétablir', onSelect}})` |
| Montrer les progrès et revoir les étapes achevées | [Étapes](/fr/smart/navigation/steps/) | `navigation="visited"` et `current`. Sur téléphone, utilisez `layout="count"`. |
| Options de livraison et de paiement en un seul cadre, avec prix et heure à la fin de chaque ligne | [Sélection par cartes](/fr/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Choisir seulement une date disponible | [Sélecteur de date](/fr/smart/forms/datepicker/) | `min-date`, `max-date` |
| Jour férié ou jour de fermeture de l’entrepôt dans le calendrier | [Date](/fr/smart/forms/datepicker/) | `holidays` : `{date, kind, name?}` ; le jour est marqué d’un point, et son nom figure sur une ligne sous la grille |
| Champ téléphonique avec drapeau du pays et code d’appel | [Téléphone](/fr/smart/forms/country-code/) | `iso2="fr"`, `preferred` |
| Champs à colonne unique | Grille de pages | `max-w-g8` |
| Retour au début, Suivant à la fin | [Bouton](/fr/smart/actions/buttons/) | Retour utilise `appearance="ghost"` et `scheme="on-surface"`. Suivant est primaire. |
| Total de la commande dans la colonne de droite ou, sur téléphone, dans le bouton principal | Carte de la page | Colonne `bg-surface-card` ; texte du bouton « Suivant · &lt;montant&gt; » |
| Résumé avant la commande | [Liste de propriétés](/fr/smart/content/list-description/) | `items[].label`, `value` |

## Accessibilité

- Nommez chaque case à cocher après son article et chaque case à cocher du fabricant après le fabricant.
- Le bouton de la corbeille dans le champ Quantité a son propre arrêt d’onglet et le nom « Supprimer du panier ».
- Après le déménagement, déplacez la concentration pour sélectionner tout. Le toast avec Undo utilise une annonce polie.

- Présentez les méthodes comme un groupe radio étiqueté. Haut et bas sélectionnez une méthode. Tab se déplace vers le champ suivant.
- Présentez les étapes comme une liste numérotée. Marquez l’étape actuelle et faites les boutons d’étapes complétés afin que les utilisateurs puissent revenir à eux.
- Laissez les utilisateurs ouvrir le calendrier à partir du clavier. Les jours indisponibles ne peuvent pas être sélectionnés et sont annoncés comme indisponibles.
- Nommez la région de résumé de commande « Votre commande ». Annoncez le total sur la confirmation, sans le répéter sur chaque changement. Sur téléphone, le nom accessible du bouton inclut le total, par exemple « Suivant, -5 070 ».

## Bonnes pratiques

- Le prix et le délai sont indiqués dans la liste des options. Le client compare les différentes options sans les ouvrir.
- Les options disponibles sont indiquées et expliquées. La méthode utilisée pour atteindre l’adresse est désactivée, avec une explication de la raison.
- La somme n’est pas perdue. Sur un écran étroit, elle n’est pas cachée dans une barre de raccourcis : elle se trouve dans le bouton principal.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Parcours de commande », version ui-1ed6b6c9a040.
Règles
1. Pour le panier, la livraison, le paiement et la confirmation, utilisez sf-steps navigation="visited" avec une entrée items par étape. Sur petit écran, utilisez layout="count".
2. Affichez les options de livraison et de paiement avec sf-input-choice layout="list". Renseignez label, caption, price, term et badge. Ajoutez disabled aux options indisponibles et expliquez pourquoi dans caption.
3. Utilisez sf-input-date avec min-date et max-date pour la livraison et sf-input-country avec iso2="fr" pour le téléphone.
4. Disposez les champs sur une colonne limitée à max-w-g8. Placez « Retour » au début, en ghost et on-surface, et le bouton principal à la fin. Nommez la dernière action « Passer commande ».
5. Mettez le récapitulatif à droite. Sous 44rem, retirez cette colonne et affichez le total sur le bouton principal, par exemple « Suivant · 50,70 € ».
6. À gauche de chaque article, placez une sf-checkbox portant son nom. Ajoutez une sf-checkbox par fabricant au-dessus de ses articles et « Tout sélectionner » au-dessus du panier. Indiquez une sélection partielle avec indeterminate. Pour « Retirer la sélection », utilisez sf-button avec ghost, on-surface et icon-start="delete". Ajoutez disabled si la sélection est vide.
7. Utilisez sf-input-quantity min="1" removable remove-label="Retirer du panier". La page retire la ligne à réception de sf-input-quantity-remove.
8. Retirez les articles immédiatement. Proposez ensuite une action « Rétablir » via SF.notify pour les remettre à leur emplacement initial. -->
<sf-steps aria-label="Parcours de commande" navigation="visited" current="1"
  items='[{"label":"Panier"},{"label":"Livraison"},{"label":"Paiement"},{"label":"Confirmation"}]'></sf-steps>
<sf-input-choice layout="list" label="Mode de livraison" name="delivery" required items='[
  {"value":"courier","label":"Par transporteur","caption":"Livraison sur le créneau de votre choix","price":"3,50 €","term":"2–3 jours"},
  {"value":"pickup","label":"Point relais","caption":"Plus de 2 000 points","price":"1,50 €","term":"1–2 jours","badge":"Économique"}]'></sf-input-choice>
<sf-input-date label="Date de livraison" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Téléphone" iso2="fr" required></sf-input-country>
<sf-button id="next" text="Suivant"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Suivant · 50,70 €' : 'Suivant');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Cas d’utilisation

Magasins Larena et sites clients avec des paniers d’achat.

## Points à retenir

Utilisez `min-date` et `max-date` pour les limites de date non disponibles et `weekend` pour les week-ends.

## Voir aussi

- [Statut d’une commande ou d’une demande](/fr/recipes/progress/order-status/)
- [Sélection par cartes](/fr/smart/forms/input-choice/), [Sélecteur de date](/fr/smart/forms/datepicker/), [Téléphone](/fr/smart/forms/country-code/)
- [Étapes](/fr/smart/navigation/steps/)
