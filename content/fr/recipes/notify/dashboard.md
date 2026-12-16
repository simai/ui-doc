---
title: "Tableau de bord à tuiles"
description: "Construisez un tableau de bord qui met en avant les problèmes à traiter, les indicateurs et les événements récents."
---

# Tableau de bord à tuiles

Dès l’ouverture d’une rubrique ou de l’administration, l’utilisateur cherche ce qui demande son attention et comment évolue l’activité. Présentez d’abord les problèmes sur lesquels il peut agir, puis les indicateurs avec une comparaison et les événements récents.

## Exemple

Activer Renouveler pour supprimer le problème de la liste. Les tuiles et les sauvegardes Open mènent à leurs rapports. L’exemple enregistre chaque navigation.

:::example {id="recipes/dashboard/overview" label="Évaluation du magasin" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## Quand l’utiliser

- Utilisez ceci pour une section que les utilisateurs visitent quotidiennement pour vérifier que tout fonctionne bien.
- Choisissez un petit nombre de mesures à surveiller, jusqu’à quatre dans une rangée.

Si les utilisateurs ont besoin de confirmation qu’une vérification a été effectuée, définissez `empty="line"` sur la liste. Quand aucun problème ne subsiste, il affiche une ligne « Tout est bien ».

Pour les rapports comparant de nombreuses valeurs dans le temps, utilisez un tableau ou un graphique. Pour plus de détails sur un seul enregistrement, voir [Fiche détaillée](/fr/recipes/edit/record-card/).

## États

Gardez l’espace réservé aux carrelages pendant le chargement des données. Affichez zéro en tant que nombre pour que la carrelage semble complète. Lorsque rien ne nécessite une attention, le bloc d’attention Ne nécessite pas d’espace. Si le résumé ne charge pas, affichez une alerte pour l’écran entier au lieu de la répéter dans chaque carrelage.

:::example {id="recipes/dashboard/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, les carreaux apparaissent deux par rangée, avec l’attention requise ci-dessus et les événements ci-dessous. Ouvrez l’exemple en plein écran et sélectionnez un port de vue téléphonique.

:::example {id="recipes/dashboard/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Pour un tableau de bord admin, définissez `data-sf-density="compact"` pour réduire les tuiles, leurs nombres et les lignes d’événements d’une seule étape.

:::example {id="recipes/dashboard/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Titre | [En-tête de page](/fr/smart/composite/page-header/) | Définir `heading="Vue d’ensemble"` et indiquer le chemin vers la zone à examiner. |
| Enjeux | [Éléments à traiter](/fr/smart/feedback/list-attention/) | Placez directement sur la page de sorte qu’une liste vide n’occupe pas d’espace. Donnez à chaque numéro un `status`, un `title` et un `action`. |
| métriques | [Tuile d’indicateur](/fr/smart/content/tile-metric/) | Placez dans `div.sf-tile-metric-grid` avec la largeur de la colonne `--sf-tile-metric-min-width`. L’exemple utilise `var(--sf-f6)` donc quatre carreaux envelopper en deux paires plutôt que trois plus une. Utilisez `previous` et `period-text` pour la comparaison, `max`, `warning-at`, et `error-at` pour les seuils, et `href` pour le rapport. |
| Événements | [Chronologie](/fr/smart/content/list-timeline/) à l’intérieur d’un [Carte](/fr/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Accessibilité

- Chaque carrelage est relié aux détails. Inclure l’étiquette, le numéro et le changement de son nom accessible, par exemple « Ordres, 214, en baisse de 9% par rapport à la semaine dernière ».
- Décrivez la direction du changement de mots ainsi que par la couleur et une flèche.
- Il faut être attentif à la liste des noms. Le bouton de chaque ligne donne son nom à l’action.
- Ordre du clavier : Besoin d’attention, tuiles en séquence, puis événements.

## Bonnes pratiques

:::example {id="recipes/dashboard/do-dont" label="Bonnes pratiques"}
:::

- La couleur est un signal. La tuile prend sa couleur de manière autonome lorsque le nombre franchit un seuil (`warning-at`, `error-at`). La tuile verte, avec l’indication « Tout va bien » à chaque nombre, incite à ne pas se concentrer sur la couleur.
- **Comparez chaque indicateur.** « 214 commandes, soit 9 % de moins que la semaine dernière » est plus parlant que le nombre seul. Utilisez `better="down"` pour une hausse défavorable, par exemple une augmentation des erreurs, de la charge ou de la file d’attente.
- Les problèmes – dans une liste. Deux ou trois problèmes – quelques lignes dans la liste « Nécessite une attention », les plus importants en premier. Des intercalaires colorés au-dessus de l’écran font glisser tout vers le bas, et chaque nouveau problème déplace l’écran à nouveau.
- Ne plus de quatre tuiles l’une à côté de l’autre. La cinquième date n’est plus déterminante – elle a sa place dans le rapport.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Tableau de bord à tuiles », version ui-1ed6b6c9a040.
Règles
1. Disposez dans l’ordre sf-header-page, sf-list-attention, les tuiles d’indicateurs, puis les événements récents.
2. Placez sf-list-attention directement sur la page, hors d’une carte. Il ne s’affiche qu’en présence de points à traiter. Chaque entrée a un status (error, warning ou info), un titre et une action {label, href} ou {label, event}.
3. Placez au plus quatre sf-tile-metric dans div.sf-tile-metric-grid. Avec --sf-tile-metric-min-width: var(--sf-f6), évitez trois tuiles sur une ligne et une seule sur la suivante. Renseignez previous et period-text pour chacune ; pour un quota, ajoutez max, warning-at et error-at. Si une valeur plus faible est préférable, utilisez better="down". Ne fixez status manuellement qu’avec un hint explicitant le problème. Reliez href au rapport.
4. Pour les événements, placez sf-list-timeline size="1/2" density="compact" group="none" dans section.sf-card avec h2 class="m-0 text-1 weight-medium".
5. Évitez de superposer des sf-alert au-dessus de la page ou d’appliquer systématiquement un statut vert aux tuiles. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Vue d’ensemble"></sf-header-page>
    <sf-list-attention label="Éléments à traiter">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "La sauvegarde n’a pas été créée.", "text": "Aujourd’hui, 04:00 · Il n’y a pas de place sur le disque.", "action": {"label": "Ouvrir les copies", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Visiteurs" value="12480" previous="11020" format="integer" period-text="jusqu’à la semaine dernière" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Commandes" value="214" previous="236" format="integer" period-text="jusqu’à la semaine dernière" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Chiffre d’affaires" value="1284000" previous="1190000" format="currency-EUR" period-text="jusqu’à la semaine dernière" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Disque" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Les copies manquent d’espace." href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Les derniers événements</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Les derniers événements">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "Nouvelle commande 1042", "text": "3 490 €"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## Voir aussi

- [Fiche détaillée](/fr/recipes/edit/record-card/)
- [Liste des notifications](/fr/recipes/notify/notifications/) pour les événements adressés à l’utilisateur
