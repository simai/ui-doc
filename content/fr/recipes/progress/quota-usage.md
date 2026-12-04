---
title: "Quota restant du forfait"
description: "Représentez les quotas de stockage, de sites ou d’utilisateurs avec des jauges dans la fiche du forfait et des indicateurs dans la liste."
---

# Quota restant du forfait

Un forfait peut autoriser cinq sites, dix gigaoctets de stockage ou vingt utilisateurs. Indiquez à la fois la quantité consommée, le quota restant et l’action possible à l’approche de la limite. Cette valeur peut diminuer et n’a pas de fin prévue : utilisez une jauge (`meter`).

## Exemple

Déplacez le curseur de stockage utilisé. A 80% la barre et le nombre basculent à l’avertissement, et à 95% ils basculent à l’erreur. La ligne ci-dessous la carte montre combien d’espace reste. Voir l’onglet JavaScript pour le code.

:::example {id="recipes/quota-usage/overview" label="Forfait « Business »" preview=sandbox}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Utilisation sur une page de plan ou de stockage | Carte avec `sf-progress-bar meter text-position="top"` et une ligne au-dessous de la barre montrant les unités |
| Utilisation dans une ligne de paramètres, un menu utilisateur, une ligne de liste ou une cellule de table | En ligne: `sf-progress-bar meter inline` |
| Limite fondée sur le dénombrement, comme « 3 sur 5 sites » | Utilisez une barre et montrez « 3 de 5 » à côté. |
| Pas de limite | Afficher seulement la valeur, comme « 12 sites · illimité ». |
| Les progrès augmentent automatiquement au fur et à mesure que les travaux avancent | [Opération de longue durée](/fr/recipes/progress/long-job/) |
| Niveau ou cote, comme « 4 sur 5 » | [Échelle graduée](/fr/components/feedback/progress-scale/) au lieu d’une barre |

## Utilisation en ligne

Dans une rangée de paramètres, le menu utilisateur ou la table, placez le compteur à la fin de la rangée (`inline`). La piste mesure 64 px de largeur et 4 px d’épaisseur, avec « 72% » toujours visible avant elle. Le nombre est situé à l’extérieur de la largeur de la piste, de sorte que les barres s’alignent dans une colonne. À un seuil, le nombre et la barre prennent la couleur d’état. Mettez le nom et les unités au début. Dans les espaces étroits, rétrécissez le nom et conservez la largeur de la piste.

:::example {id="recipes/quota-usage/rows" label="Ligne de paramètres, menu personnel, table des sites." preview=sandbox}
:::

## Libellés

| Usage | Présentation conseillée | Éviter |
|:---|:---|:---|
| Pourcentage | « 72 % » avec un espace non-déstructeur | « 72%» |
| Unités | « 7.4 de 10 Go » ou « 3 de 5 » sous la barre ou dans la rangée | « 74 % » seul |
| Près de la limite | Montrez ce qui reste : « 1.4 Go libre » | « Avertissement! » ou « Limit presque dépassé » |
| Limite atteinte | Expliquez ce qui s’arrête de fonctionner : « Stockage complet : les nouveaux fichiers ne peuvent pas être sauvegardés ». | Erreur de « Quota » |
| Bouton | « Augmentation du stockage » ou « Plan de changement » | « Acheter » ou « En savoir plus » |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Utilisation sur une carte | [Barre de progression](/fr/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label` et `value-text` avec unités |
| Utilisation en ligne | [Barre de progression](/fr/smart/feedback/progress-bar/) | `meter`, `inline`. Régler la largeur de la voie avec `--sf-progress-bar-track-size`. |
| Seuils | [Barre de progression](/fr/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| Ligne de menu | [Élément de liste](/fr/smart/content/list-item/) | Barre dans la fente `trailing` |
| Tableau | [Tableaux](/fr/utilities/tables/) | Classe `table` |
| Planifier le bouton d’action | [Bouton](/fr/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## Accessibilité

- `meter` expose un rôle de compteur pour une fraction d’une limite.
- Utilisez `value-text` comme « 74%, 7.4 de 10 Go » afin que les lecteurs d’écran annoncent à la fois le pourcentage et les unités. Donnez à la barre un `label`. Dans un tableau, identifiez le site et la colonne.
- Convoyez les seuils avec plus de couleur. Toujours afficher le nombre et ajouter des textes tels que « 1,4 Go libre » ou « Storage plein » sous la barre.
- Gardez le compteur hors de l’ordre de mise au point. Évitez d’annoncer chaque changement.

## Bonnes pratiques

- Les pourcentages et le pourcentage. « 74 %» sans « 7,4 sur 10 Go » ne précise pas la quantité.
- **La page fixe les seuils et la jauge choisit la couleur.** Utilisez `warning-at` et `error-at` pour comparer la proportion utilisée et appliquer le statut correspondant ; évitez de recolorer la barre à la main.
- Sans limites – sans limite. L’affirmation de « limite à 0% » pour un forfait illimité est une fausse information.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Quota restant du forfait ».
Règles
1. Pour une quantité consommée par rapport à un plafond, utilisez sf-progress-bar meter avec le rôle meter. Placez le pourcentage dans value, le nom dans label et le détail dans value-text, par exemple « 74 %, 7,4 Go sur 10 ».
2. Utilisez warning-at="80" et error-at="95". Le composant choisit les couleurs de statut.
3. Dans une carte, utilisez text-position="top" et affichez les unités sous la jauge, par exemple « 7,4 Go sur 10 · 2,6 Go libres ».
4. Dans une ligne de paramètres, un menu utilisateur (sf-list-item slot="trailing") ou une cellule de tableau, utilisez inline avec une piste de 64 × 4 et le nombre devant. Omettez text-position.
5. Pour un forfait sans plafond, indiquez la quantité en toutes lettres, sans jauge. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Position" value-text="74 %, 7,4 Sortie de 10 Go"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Position</span><span class="text-1/2 color-on-surface-variant">7,4 Sortie de 10 Go</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Position" value-text="74 %, 7,4 Sortie de 10 Go"></sf-progress-bar>
</div>
```

## Voir aussi

- [Barre de progression](/fr/smart/feedback/progress-bar/) pour les variantes de barres.
- [Opération de longue durée](/fr/recipes/progress/long-job/) pour les progrès qui avancent au fur et à mesure que les travaux avancent.
