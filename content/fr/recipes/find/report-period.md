---
title: "Période du rapport"
description: "Permettez de sélectionner les dates d’un rapport à partir d’une période prédéfinie ou d’un intervalle personnalisé."
---

# Période du rapport

Choisissez les dates à utiliser pour le rapport. Une période courante comme les sept derniers jours ou le mois précédent se sélectionne en une action. L’utilisateur peut aussi saisir un intervalle précis, puis afficher les résultats par jour, par semaine ou par mois.

## Exemple

Ouvrez le champ Période dans le rapport de commande de magasin administratif de Larena. Choisissez un ou deux calendriers prédéfinis pour mettre à jour les chiffres.

:::example {id="recipes/report-period/overview" label="Rapport sur les commandes" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Rapport, journal ou liste filtré par date | Un champ de gamme avec des préréglages, comme dans cette recette |
| Réservation avec des décisions d’enregistrement et de départ séparées | Deux champs de date. La caisse suit l’arrivée. Montrez la durée du séjour, comme « 3 nuits », ci-dessous. |
| Date unique | [Sélecteur de date](/fr/smart/forms/datepicker/) sans `range` |
| Mois ou année seulement | `context="month"` ou `context="year"` |

Les préréglages de rapport sont aujourd’hui, hier, 7 jours, 30 jours, ce mois, et le mois dernier. Par défaut à 7 jours. Omettre « Cette semaine », qui ne contient presque aucune donnée le lundi.

## Variantes

### Enregistrement et contrôle

Choisissez une date d’enregistrement. La première commande est le jour suivant, et les champs indiquent le nombre de nuits ci-dessous.

:::example {id="recipes/report-period/variants" label="Réservation de chambre" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## États

:::example {id="recipes/report-period/states" label="État de la période" preview=sandbox}
:::

## Sur téléphone

Ouvrez le premier exemple à la largeur du téléphone et activez le champ. Un tiroir inférieur affiche une ligne fixe en semaine et des mois empilés verticalement, avec la plage sélectionnée et Fait en bas.

## Densité

Les rapports d’administration utilisent la densité compacte. Le site de réservation utilise la densité régulière.

:::example {id="recipes/report-period/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Étiquettez le champ de rapport « Période ». Utilisez « Enregistrement » et « Départ » pour les réservations.
- Les options rapides : « 7 jours », « 30 jours », et non « Les 7 derniers jours ».
- Indiquez la limite et la prochaine mesure : « Choisissez jusqu’à un an. Pour un rapport de deux ans, allez au résumé. »
- Dans un état vide, suggèrez une action : « Choisissez une période plus longue ou sélectionnez le mois dernier ».
- Sous les champs de réservation, indiquez la durée du séjour, comme « 3 nuits ».

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Période | [Sélecteur de date](/fr/smart/forms/datepicker/) | `range`, `start-value` et `end-value`. Utilisez le masque d’entrée de la localité et affichez le week-end en rouge. |
| Jours fériés et reports | [Choix de date](/fr/smart/forms/datepicker/) | `holidays` : jours particuliers du site `{date, kind, name?}` ; `holiday` et `day-off` prennent la couleur d’un jour de repos, `working-day` celle d’un jour ouvré, chacun avec un point sous le chiffre et son nom sous la grille ; le Framework ne fournit pas de calendriers nationaux |
| Préréglage | [Sélecteur de date](/fr/smart/forms/datepicker/) | La propriété `presets` contient des entrées `{id, label, relative}` avec des libellés courts, par exemple « 7 jours » et « 30 jours » ; `preset="last-7-days"` |
| Intervalle de déclaration | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Tous les jours, tous les semaines et tous les mois. |
| Limite atteinte | [Sélecteur de date](/fr/smart/forms/datepicker/) | Réglez `max-date` à aujourd’hui. Utilisez `invalid` et `error-message` pour une plage trop longue. |
| Chiffres du rapport | [Tuile d’indicateur](/fr/smart/content/tile-metric/) | Définir `label` et `value`. Annoncer les modifications par `aria-live`. |
| Enregistrement et contrôle | [Sélecteur de date](/fr/smart/forms/datepicker/) | Utilisez deux champs. Choisir l’enregistrement définit le champ de caisse `min-date`. |

## Accessibilité

Navigation au clavier

1. Champ de saisie : les dates sont entrées via le clavier selon un format de langue – « 08.11.2026 – 14.11.2026 ». Alt+↓ ou le bouton de calendrier ouvrent la fenêtre.
2. Dans la fenêtre : d’abord, les options rapides, puis le calendrier par jours. Les flèches représentent les jours, les touches PageUp et PageDown les mois, la touche Entrée pour revenir au début, et une deuxième touche Entrée pour terminer. La touche Échap ferme la fenêtre et renvoie le focus au champ.
3. Les nouvelles données du rapport apparaissent automatiquement ; une erreur est lue comme une description de champ.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Champ | « Période, 8 au 14 novembre 2026 » | `label` et la valeur du champ |
| Jour de calendrier | « Samedi 15 novembre, week-end » | Relever la date |
| Nouveau calcul | « Ordres: 217 » | `aria-live="polite"` région |
| Nombre de nuits | « 3 nuits » | Ligne d’état avec `role="status"` |

## Bonnes pratiques

:::example {id="recipes/report-period/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- Un champ pour la période de rapport. Deux champs – uniquement lorsque les dates sont sélectionnées séparément, comme pour un départ et un retour.
- Il n’y a pas de futur dans le rapport. `max-date` ◆ Aujourd’hui: les jours vides après aujourd’hui ne font que se confondre.
- Uniquement la lecture – sans calendrier. Un champ qui ne peut pas être modifié, une fenêtre qui ne s’ouvre pas.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Période du rapport », version ui-1ed6b6c9a040.
Règles
1. Utilisez un seul sf-input-date range label="Période". Autorisez la saisie au clavier en suivant le masque de la langue active.
2. Dans presets, ajoutez des entrées {id, label, relative} pour aujourd’hui, hier, les 7 ou 30 derniers jours, ce mois-ci et le mois dernier. Utilisez preset="last-7-days". N’ajoutez pas « Cette semaine ».
3. Fixez max-date à aujourd’hui. Pour une période supérieure à un an, appliquez invalid et error-message et indiquez où consulter un rapport plus long.
4. À côté du champ, placez sf-segmented avec les options « Par jour », « Par semaine » et « Par mois ».
5. Placez les chiffres dans une zone aria-live="polite". Pendant le calcul, réservez leur place avec des squelettes de chargement. En l’absence de résultats, utilisez sf-empty-state kind="nothing-found".
6. Pour une réservation, utilisez deux sf-input-date, « Arrivée » et « Départ ». Fixez min-date du départ au lendemain de l’arrivée choisie. Indiquez en toutes lettres le nombre de nuits sous les champs.
7. Dans l’administration, appliquez data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-input-date range label="Période" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="ru"></sf-input-date>
  <sf-segmented aria-label="Intervalle de déclaration" value="day" items="day::Selon les jours|week::Par semaines|month::Par mois."></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Commandes" value="217"></sf-tile-metric>
    <sf-tile-metric label="Chiffre d’affaires" value="950460" unit="€"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Aujourd’hui', relative: 'today'}, {id: 'yesterday', label: 'Hier.', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 jours', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 jours', relative: 'last-30-days'},
    {id: 'this-month', label: 'Ce mois.', relative: 'this-month'}, {id: 'last-month', label: 'Le mois dernier', relative: 'last-month'}];
</script>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Rapports de commande, journal d’activités, filtres de date |
| Sites hôteliers de Larena et Bitrix | Réservations: enregistrement et départ |
| SIMAI Pro | Loges et exportations pour une gamme de dates |

## Points à retenir

Le calendrier marque samedi et dimanche comme week-end par défaut. Surpasser avec `weekend`.

## Voir aussi

- [Sélecteur de date](/fr/smart/forms/datepicker/) — Paramètres de champ et de calendrier
- [Sélecteur segmenté](/fr/smart/actions/segmented/) — Intervalle de déclaration
- [Vue d’ensemble](/fr/recipes/notify/dashboard/) — affiche les chiffres du rapport
