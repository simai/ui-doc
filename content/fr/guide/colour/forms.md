---
title: "Formulaires : fonds et regroupement des champs"
description: "Choisissez le fond du formulaire et l’aspect de ses champs, regroupez les questions associées et adaptez leur largeur aux réponses attendues."
---

# Formulaires : fonds et regroupement des champs

Un formulaire reprend le fond de la page, de la carte ou du panneau qui l’accueille. Délimitez les champs par une bordure et séparez les groupes par des titres et de l’espace, comme dans cet exemple.

## Exemple

:::example {id="guide/colour/forms/page" label="Formulaire court sur une page"}
:::

Cherchez les détails suivants :

- Le formulaire se trouve directement en dessous du titre de la page, sans carte ni fond séparé ([Où placer un formulaire](#où-placer-un-formulaire)).
- Tous les champs ont des contours ([Choisissez une apparence de champ](#choisissez-une-apparence-de-champ)).
- L'écart entre les champs est plus petit que l'écart avant les boutons. Un seul groupe n'a pas besoin d'un cap de groupe ([Espacement et groupes](#espacement-et-groupes)).
- Le champ de code est plus court que le champ de nom car le code est plus court que le nom ([Lignes et largeurs](#lignes-et-largeurs)).

## Où placer un formulaire

Placez un formulaire court consacré à une seule tâche directement sur la page. Exemples : créer un projet, se connecter ou soumettre une demande. Une carte supplémentaire ajouterait une bordure sans séparer le formulaire de quoi que ce soit.

Sur une page de paramètres, chaque section peut être modifiée indépendamment des autres. Donnez à chaque section une carte avec son propre titre. Placez les boutons du formulaire sous la dernière carte.

:::example {id="guide/colour/forms/cards" label="Page de paramètres avec une carte par section"}
:::

Les panneaux latéraux et les boîtes de dialogue ont déjà leur propre fond. À l'intérieur, utilisez des titres pour les groupes et un diviseur optionnel entre les groupes.

:::example {id="guide/colour/forms/panel" label="Dans un tiroir"}
:::

Sur le fond gris d’une barre latérale ou d’un espace de travail, placez le formulaire dans une carte. Voir [Surfaces](/fr/guide/colour/surfaces/) pour les fonds disponibles.

:::example {id="guide/colour/forms/do-place" label="Exemples de placement"}
:::

## Choisissez une apparence de champ

Utilisez par défaut un champ à bordure. Son contour reste visible sur les fonds blancs, gris et colorés.

Réservez les champs à fond coloré (`appearance="filled"`) à la recherche et aux filtres au-dessus d’un tableau ou d'une liste, sur une surface blanche comme la page, une carte ou un panneau pop-up. Sur les surfaces grises ou colorées, le champ risque de se confondre avec le fond.

:::example {id="guide/colour/forms/filter" label="Filtres au-dessus d'un tableau"}
:::

Utilisez une apparence de champ cohérente dans chaque formulaire.

:::example {id="guide/colour/forms/do-field" label="Choix d'un aspect de champ"}
:::

## Espacement et groupes

| Entre | Écart |
|:---|:---|
| Champs d'un groupe | `--sf-space-1` (`gap-1`) |
| Options pour une question | `--sf-space-1/2` (`gap-1/2`) |
| Un titre de groupe et son premier champ | `--sf-space-1` |
| Deux groupes, ou le dernier groupe et les boutons | `--sf-space-3` (`gap-3`) |
| Cartes de section | `--sf-space-3` (`gap-3`) |

Ces jetons s’adaptent automatiquement à la [densité](/fr/guide/size-and-type/density/). Donnez des titres de groupe lorsqu'un formulaire contient plus d'un groupe. Ne tracez pas de bordure autour des groupes. Pour une question avec plusieurs commandes, telles que les boutons radio, les cases à cocher, ou des parties d'une date ou d'une adresse, utilisez un `fieldset` sans bordure et mettez la question dans sa balise `legend`. Utilisez un diviseur entre les groupes uniquement à côté d'un titre, à l'intérieur d'un tiroir, d'une boîte de dialogue ou d'une carte unique.

:::example {id="guide/colour/forms/do-groups" label="Regroupement des champs"}
:::

## Lignes et largeurs

Placez plusieurs champs sur une même ligne uniquement lorsqu'ils forment une réponse, comme le prénom et le nom, la ville et le code postal, ou les deux bornes d’un intervalle. La largeur du champ doit suggérer la longueur de la réponse attendue. Utilisez un champ court (`w-e6`, 8rem) pour un code postal ou un autre code, un champ moyen (`w-f6`, 16rem) pour un numéro de téléphone ou une date, et la colonne complète pour un nom, courriel ou adresse. Limitez la colonne du formulaire à `max-w-h0` (40rem). Appliquez la largeur au conteneur, par exemple `<div class="w-e6"><sf-input …></sf-input></div>`. Placez les étiquettes au-dessus des champs afin que les lecteurs puissent parcourir la colonne du regard. Les libellés restent ainsi à leur place sur téléphone.

:::example {id="guide/colour/forms/widths" label="Lignes et largeurs de champ"}
:::

:::example {id="guide/colour/forms/do-widths" label="Arrangement des champs en rangées"}
:::

Sur les téléphones, empilez des rangées en une seule colonne. Gardez les étiquettes au-dessus des champs, conservez l’espacement intérieur des cartes et placez les boutons à la fin du formulaire.

## Vérifiez votre formulaire

- **Emplacement.** Placez le formulaire directement sur la page, dans une carte de section ou dans un panneau latéral. Sur fond gris, intercalez une carte entre le formulaire et le fond. [Où placer un formulaire](#où-placer-un-formulaire)
- **Champs.** Utilisez des champs à bordure dans tout le formulaire. Réservez les champs à fond coloré à la recherche et aux filtres placés au-dessus d’un tableau ou d’une liste. [Choisissez une apparence de champ](#choisissez-une-apparence-de-champ)
- **Espacement.** Prévoyez `gap-1` entre les champs et `gap-3` entre les groupes ainsi qu’avant les boutons. [Espacement et groupes](#espacement-et-groupes)
- **Groupes.** Donnez un titre à chaque groupe si le formulaire en contient plusieurs. Laissez les groupes sans bordure. Pour une question à choix multiples, utilisez un `fieldset` sans bordure. [Espacement et groupes](#espacement-et-groupes)
- **Largeur.** Adaptez la largeur du champ à la réponse attendue. Limitez les colonnes à 40rem et ne réunissez sur une ligne que les éléments d’une même réponse. [Lignes et largeurs](#lignes-et-largeurs)
- **Sur téléphone.** Prévoyez une seule colonne, les libellés au-dessus des champs et les boutons à la fin. [Lignes et largeurs](#lignes-et-largeurs)

## Voir aussi

- [Formulaire de configuration](/fr/recipes/edit/settings-form/) — une recette de page de paramètres.
- [Surfaces](/fr/guide/colour/surfaces/) — rôles de fond.
- [Champ texte](/fr/smart/forms/inputs/) — aspects disponibles pour les champs.
- [Carte](/fr/components/content/card/)
