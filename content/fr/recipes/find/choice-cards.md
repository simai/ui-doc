---
title: "Sélection par cartes"
description: "Présentez les options sous forme de cartes lorsqu’une description, un tarif ou un délai aide l’utilisateur à faire son choix."
---

# Sélection par cartes

Quand chaque option possède un tarif, un délai ou une description, une carte fournit assez de place pour les comparer. Utilisez par exemple des lignes pour les modes de livraison et de paiement, des tuiles pour les forfaits et des images pour les modèles. Le même composant accepte un choix unique ou multiple.

## Exemple

Essayez de faire votre commande dans un magasin de pompes. Sélectionnez une méthode d’expédition pour mettre à jour le total ci-dessous. Sélectionnez Placer la commande sans choisir une méthode de paiement pour voir l’erreur et déplacer la mise au point vers le groupe.

:::example {id="recipes/choice-cards/overview" label="Livraison et paiement." preview=sandbox log="change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Disposition |
|:---|:---|
| Deux à six options, chacune avec une description, un prix ou une estimation du temps | Lignes avec `layout="list"`: une bordure, séparateurs entre les lignes, et un indicateur radio au début. Convient pour l’expédition et le paiement. |
| Comparez deux à quatre offres | Tuiles avec `layout="tile"`: un indicateur radio en haut à droite et un prix en dessous d’un diviseur. Convient pour les plans et les modules. |
| Choisissez par apparence | Utilisez `layout="picture"` avec une image bord à bord et une étiquette ci-dessous, par exemple pour les modèles de site. |
| Permettre plusieurs sélections | Utilisez `multiple` pour afficher les cases à cocher à l’intérieur des cartes. |
| Plus de six options | Affichez les six premiers et un bouton « Montrer tout N » ci-dessous. |
| Options courtes sans explication | Utiliser [Boutons radio](/fr/smart/forms/radio/), un [Sélecteur segmenté](/fr/smart/actions/segmented/), ou un [Liste déroulante](/fr/smart/navigation/dropdown/). |

## Variantes

### Tuiles et images

Utilisez des carreaux avec le prix ci-dessous un diviseur pour les plans. Utilisez des images pour les modèles de site.

:::example {id="recipes/choice-cards/variants" label="Tarif et modèle" preview=sandbox log="change" log_console=true log_open=false}
:::

### Nombreuses options

L’installateur Larena propose neuf modules. Il affiche les six premiers et un bouton « Afficher tout le 9 ». Un module sélectionné reste visible même s’il serait autrement caché.

:::example {id="recipes/choice-cards/variants-2" label="Modules" preview=sandbox log="change" log_console=true log_open=false}
:::

## États

:::example {id="recipes/choice-cards/states" label="États de choix" preview=sandbox}
:::

## Sur téléphone

Ouvrez les exemples à la largeur du téléphone. Les lignes de liste restent des lignes, les carreaux empilent verticalement, et les cartes d’image se transforment en lignes avec l’image sur la gauche et l’étiquette sur la droite.

## Densité

Le magasin utilise une densité régulière. L’installateur et la zone d’administration Larena utilisent une densité compacte, avec rembourrage et texte une étape plus petite.

:::example {id="recipes/choice-cards/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Donnez au groupe une étiquette qui nomme le choix : « Expédition », « Paiement » ou « Plan ».
- Gardez les noms d’option courte. Utilisez la description pour les distinguer : « Plus de 2 000 emplacements de ramassage.
- Mettez le prix et le temps dans des champs séparés au bord : « 150 », « 1-2 jours. » Écrivez « gratuit » pour une option gratuite.
- Expliquez pourquoi une option n’est pas disponible : « Indisponible temporairement pour les pompes de plus de 20 kg ».
- Indiquez la prochaine action dans une erreur : « Choisissez un mode de paiement ».
- Inclure le nombre d’options dans l’étiquette du bouton : « Afficher tous les 9 ».

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Groupe | [Sélection par cartes](/fr/smart/forms/input-choice/) | `label` au-dessus des cartes ; dans `layout`, utilisez `list`, `tile` et `picture` ; `multiple` autorise plusieurs sélections |
| Carte | [Sélection par cartes](/fr/smart/forms/input-choice/) | Une entrée `items`: `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image`, `disabled`. |
| Conseil et erreur | [Sélection par cartes](/fr/smart/forms/input-choice/) | `hint`, `required`, `invalid` et `error-message` |
| Afficher tout | [Bouton](/fr/smart/actions/buttons/) | Utilisez `appearance="ghost"` et `scheme="on-surface"` sous les cartes. La page affiche les six premières cartes et toutes les cartes sélectionnées. |
| Aucune option | [Alerte](/fr/smart/feedback/alert/) | Utilisez `status="warning"` et expliquez la raison et l’action suivante. |
| Chargement | [Squelette de chargement](/fr/smart/feedback/skeleton/) | Correspond aux dimensions de la rangée. |

## Accessibilité

Navigation au clavier

1. Tab s’intègre au groupe associé à la carte sélectionnée, et si aucune carte n’est sélectionnée, il s’intègre au premier groupe. Les flèches passent et sélectionnent ; les éléments non disponibles sont ignorés.
2. Dans `multiple`, chaque carte ’stop Tab, note une lacune.
3. « Afficher toutes les 9 » est un bouton courant ; après son utilisation, le focus est déplacé vers la première carte qui s’ouvre.
4. « Effectuer un commande sans paiement : l’attention se concentre sur un groupe, le texte d’erreur est lu comme une description de celui-ci ».

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Groupe | « Livraison, groupe, Les délais de livraison commencent à payer » | `label`, `hint` |
| Carte | « Point de pic, meilleure valeur, 150, 1–2 jours, sélectionné » | `label`, `badge`, `price`, `term` |
| Bouton désactivé | « Livraison postale, indisponible, indisponible temporairement... » | `disabled`, `caption` |

## Bonnes pratiques

:::example {id="recipes/choice-cards/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- On appuie sur toute la carte. Ce n’est pas seulement un cercle : le doigt et la souris atteignent l’objectif du premier coup.
- Le choix est visible grâce à un encadrement et à un remplissage léger. Un seul remplissage, sans option de sélection, n’est pas possible.
- Plus de six — ce n’est pas tout d’un coup. Une longue série de cartes dissimule l’essentiel ; les six premières et « Afficher toutes les N » restent concises.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Sélection par cartes », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-input-choice avec un libellé pour des options accompagnées d’une description, d’un prix ou d’un délai. Choisissez layout="list" pour la livraison et le paiement, layout="tile" pour les forfaits et les modules, layout="picture" pour les choix visuels comme les modèles. Activez multiple si plusieurs choix sont possibles.
2. Chaque carte correspond à une entrée items avec value, label, caption, price, term, badge, icon, image et disabled. Si une option est désactivée, expliquez pourquoi dans caption.
3. Pour un groupe obligatoire, ajoutez required. En cas d’erreur, définissez invalid et error-message et placez le focus sur le groupe.
4. Au-delà de six options, affichez les six premières et toutes celles déjà sélectionnées. En dessous, ajoutez sf-button appearance="ghost" scheme="on-surface" avec le libellé « Afficher les N options ». À l’ouverture, placez le focus sur la première carte dévoilée.
5. En l’absence d’options, expliquez la raison et la prochaine action dans sf-alert status="warning". Pendant le chargement, occupez l’espace des lignes avec sf-skeleton.
6. Pour des options courtes sans explication, utilisez sf-radio, sf-segmented ou sf-dropdown. -->
<sf-input-choice name="delivery" label="Livraison" layout="list" value="pickup" hint="La durée est calculée à partir de la date de paiement.." items='[
  {"value":"courier","label":"Par transporteur","caption":"Nous viendrons à un moment pratique, et nous appellerons une heure avant.","price":"3,50 €","term":"2–3 jours"},
  {"value":"pickup","label":"Point relais","caption":"Plus de 2 000 points, stockage 7 jours","price":"1,50 €","term":"1–2 jours","badge":"Économique"},
  {"value":"post","label":"La Poste","caption":"Actuellement indisponible pour les pompes de plus de poids. 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Paiement" layout="list" required error-message="Choisissez un mode de paiement." items='[
  {"value":"card","label":"Carte en ligne","caption":"Carte Bancaire, Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"Virement instantané","caption":"Avec le QR-code de l’application bancaire","icon":"qr_code_2"}]'></sf-input-choice>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Magasins de Larena et Bitrix | Départ: expédition et paiement |
| installateur Larena | Modèle de site et modules |
| Portail simai.io | Plan |

## Points à retenir

La page fournit le squelette de chargement pour les cartes de choix parce que le champ n’a pas de ses propres. Il implémente également la limite de six cartes et « Afficher tout N. »

## Voir aussi

- [Sélection par cartes](/fr/smart/forms/input-choice/) — tous les paramètres
- [Boutons radio](/fr/smart/forms/radio/) — choix courts sans descriptions
- [Formulaire de paramètres](/fr/recipes/edit/settings-form/) — choix dans une forme plus large
