---
title: "Personnalisation des couleurs et du thème"
description: "Laissez le propriétaire prévisualiser la couleur de marque et le thème. Appliquez les changements au site lorsqu’il choisit « Enregistrer »."
---

# Personnalisation des couleurs et du thème

Le propriétaire du site choisit sa couleur de marque et un thème clair, sombre ou aligné sur celui du système. L’aperçu se met à jour dès qu’il modifie un réglage. Les visiteurs, eux, continuent de voir le thème actuel jusqu’à l’enregistrement.

## Exemple

Essayez l’écran Apparence dans l’administration de Larena. Sélectionnez Logo et regardez l’aperçu sur la bonne mise à jour. Une couleur claire obtient du texte sombre. Un rappel sous les boutons explique que le site en direct n’a pas changé. Sélectionnez Enregistrer. Activez l’option d’erreur du serveur pour essayer une sauvegarde échouée.

:::example {id="recipes/brand-theme/overview" label="Conception de site web" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Un propriétaire de site choisit une couleur de marque et un thème | Cet écran d’apparence avec un champ de couleur, le contrôle de thème, et l’aperçu |
| Changez rapidement une couleur dans l’en-tête | Une montre couleur `variant="theme"`, sans étiquette ou sélecteur de thème |
| Un visiteur choisit un thème et une couleur personnels | [Menu des paramètres](/fr/smart/navigation/settings/) avec les lignes Thème et Couleur |
| Choisissez une couleur pour une étiquette ou une série de cartes | Une norme [Champ de couleur](/fr/smart/forms/color/) |

## États

:::example {id="recipes/brand-theme/states" label="États de présentation" preview=sandbox}
:::

## Sur téléphone

Ouvrez le premier exemple à la largeur du téléphone. Le champ, le contrôle de thème et les boutons empilent au-dessus de l’aperçu. Le sélecteur de couleur s’ouvre comme une feuille inférieure.

## Densité

L’administration de Larena utilise une densité compacte. Un écran de marquage sur un portail peut utiliser une densité standard.

:::example {id="recipes/brand-theme/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Étiquetez les commandes « Couleur de marque » et « Thème du site ». Offrez Lumière, Ténèbre et Système.
- Nommez les couleurs prédéfinies, par exemple « SIMAI blue » et « Logo ».
- Avant de sauvegarder : « Vous avez des changements non enregistrés. Le site utilise toujours son apparence actuelle. »
- Après l’enregistrement : « Apparence sauvegardée. Le site a été mis à jour. »
- En cas d’échec, expliquez ce que les visiteurs voient : « Le site utilise toujours les couleurs précédentes. Sélectionnez Enregistrer pour essayer à nouveau. »

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Couleur de la marque | [Champ de couleur](/fr/smart/forms/color/) | `variant="brand"`. Fournissez les couleurs du produit dans `swatches` et définissez `target` à l’aperçu ainsi son thème mises à jour immédiatement. Utilisez `clearable` pour restaurer la couleur SIMAI. |
| Thème du site | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Lumière, Ténèbre et Système ne changent que l’aperçu. |
| Aperçu | Marquage de la page | En-tête utilise `--sf-brand` et `--sf-on-brand`. La couverture et les boutons utilisent des couleurs de thème. |
| Enregistrer | [Bouton](/fr/smart/actions/buttons/) | Mettez l’action primaire en premier. Utilisez `appearance="ghost"` et `scheme="on-surface"` pour restaurer la couleur SIMAI et `loading` pendant l’enregistrement. |
| Rappel et résultat | Ligne d’état avec `role="status"` | Sous les boutons |
| Erreur | [Alerte](/fr/smart/feedback/alert/) | `status="error"` |

## Accessibilité

Navigation au clavier

1. Option: Couleur de la zone – Entrée ouvre une fenêtre de sélection ; Couleurs prédéfinies – avec les flèches, Entrée sélectionne ; Échap ferme la fenêtre et renvoie le focus.
2. Le sujet concerne une tabulation (Tab), et les flèches permettent de changer d’option.
3. « Enregistrer », « Restaurer SIMAI ». Les rappels et les conclusions sont générés automatiquement.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Champ | « Couleur de marque, bleu SIMAI » | `label` et le nom de `swatches` |
| Thème | « Thème du site, Système, sélectionné » | `aria-labelledby` |
| Aperçu | « Aperçu du site » | `aria-label` |
| Rappel | « Vous avez des changements non sauvés... » | `role="status"` |

## Bonnes pratiques

:::example {id="recipes/brand-theme/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- L’échantillon est affiché immédiatement, le site conserve l’ancien design pendant que l’utilisateur teste les couleurs.
- L’interface administrative conserve ses couleurs d’origine. Le thème ne modifie les couleurs des boutons de l’interface administrative que lorsqu’ils sont activement utilisés.
- Le cœur du système détermine la couleur du texte. Les couleurs claires auront un texte sombre, et les couleurs sombres auront un texte blanc.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Personnalisation des couleurs et du thème », version ui-1ed6b6c9a040.
Règles
1. Pour la couleur de marque, utilisez sf-input-color variant="brand" avec label, des couleurs nommées dans swatches, target="#<identifiant-apercu>" et clearable.
2. Pour le thème du site, proposez « Clair », « Sombre » et « Système » dans un sf-segmented muni d’un libellé. Modifiez la classe theme-dark ou theme-light uniquement sur l’aperçu.
3. Actualisez immédiatement l’aperçu. Appliquez les choix au site à l’enregistrement. Jusque-là, affichez « Modifications non enregistrées. Le site conserve son apparence actuelle. » dans un message role="status".
4. Pour l’en-tête de l’aperçu, utilisez --sf-brand et --sf-on-brand. Ce dernier détermine la couleur du texte sur le fond de marque.
5. Placez « Enregistrer » en premier avec loading pendant la requête. Appliquez appearance="ghost" et scheme="on-surface" à « Rétablir la couleur SIMAI » et gap-1/3 entre les boutons.
6. En cas d’échec, affichez sf-alert status="error". Conservez la sélection et l’apparence actuelle du site.
7. Appliquez data-sf-density="compact" à l’écran d’administration. Ses couleurs restent indépendantes de l’aperçu. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Couleur de la marque" name="brand" value="#0b57d0" swatches="#0b57d0|Bleu SIMAI, #e8a33d|Logo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Thème du site" name="theme" value="system" items='[{"value":"light","label":"Clair"},{"value":"dark","label":"Sombre"},{"value":"system","label":"Comme sur l’appareil"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Enregistrer"></sf-button>
    <sf-button text="Restaurer la couleur. SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Échantillon de site web.">…</div>
</div>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Aspect du site |
| Portail simai.io | Marque de fabrique |

## Voir aussi

- [Champ de couleur](/fr/smart/forms/color/) — `brand` et `theme` variantes
- [Menu des paramètres](/fr/smart/navigation/settings/) — thème et couleur du visiteur
- [Formulaire de paramètres](/fr/recipes/edit/settings-form/) — autres paramètres du site
