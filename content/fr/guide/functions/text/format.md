---
title: "Dates, nombres et tailles"
description: "Affichez les dates, les temps relatifs, les nombres, les montants et les tailles de fichiers dans la langue de la page avec SF.format et Intl."
---

# Dates, nombres et tailles

`SF.format` présente les valeurs selon la langue de leur contexte. En français, on pourra par exemple lire « 3 nov. 2026 », « il y a 5 minutes » ou « 1 234,50 ». Transmettez le nœud voisin de la valeur afin qu’une section ayant sa propre langue emploie le format approprié. Les composants du framework appliquent les mêmes règles et conservent ainsi des libellés cohérents sur la page.

## Utilisation

```js
const {format} = window.SF;
format.date(at, {node});                         // 3 novembre 2026
format.date(at, {node, date: 'long', time: 'short'}); // Le 3 novembre 2026 à 14h05
format.relativeDay(at, {node});                  // aujourd'hui, hier, vendredi 27 octobre
format.relativeTime(at, {node});                 // Il y a 5 minutes
format.number(1234.5, 'currency-RUB', {node});   // 1 234,50 RUB
format.fileSize(1468006, {node});                // 1,4 Mo
```

Chaque fonction accepte `{locale, node}`. Un `locale` explicite a priorité. Sinon, le formatage utilise la langue utilisée pour `node` à partir de l'enclos `[lang]` le plus proche.

| Membre | Comportement |
|:---|:---|
| `date(value, {date, time, intl})` | Formate la date et l’heure. Réglez `date` et `time` sur `'short'`, `'medium'` (par défaut pour la date), ou `'long'`. Définissez `null` pour l'omettre. Passez les options Intl directement par `intl`. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Renvoie « aujourd’hui », « hier », « demain », le nom du jour pour une date à moins d’une semaine, ou la date. Le calcul utilise les jours calendaires du fuseau horaire du lecteur. Avec `weekday: false`, le nom du jour est omis. Avec `capital: true`, le libellé commence par une majuscule. Personnalisez les libellés avec `today`, `yesterday` et `tomorrow`. |
| `msUntilNextDay(now)` | Renvoie le nombre de millisecondes avant minuit dans le fuseau horaire du lecteur, lorsque « aujourd’hui » devient « hier ». |
| `relativeTime(value, {now})` | Retourne le temps relatif comme il y a 5 minutes ou 2 heures. |
| `dayOffset(value, {now})` | Retourne la différence de jours civils, comme `0` pour aujourd'hui ou `-1` pour hier. |
| `number(value, format, {step, grouping, gap})` | Formate un numéro avec `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<CODE>`, ou `unit-<unit>`. Définir `grouping: false` pour omettre les séparateurs de groupe numérique. |
| `numberOptions(format, step)` | Retourne les options Intl pour un nom de format. |
| `fileSize(size, {units})` | Formate une taille de fichier en octets, KB, MB ou GB. Fournit des étiquettes d'unité personnalisées dans le tableau `units`. |
| `locale({locale, node})` | Retourne la localité, y compris la région, utilisée pour formater la valeur. |

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Le script affiche les mêmes valeurs en deux blocs avec des langues différentes. Le bloc marqué `lang="en"` utilise le formatage en anglais.

:::example {id="guide/functions/format" label="Dates, nombres et tailles" preview=sandbox log_console=true}
:::

## Cas particuliers

- Une date manquante, `NaN`, ou `null` produit une chaîne vide. Utilisez `gap` pour fournir un marqueur, comme dans `format.number(NaN, 'number', {gap: '—'})`.
- Un format inconnu revient à `number`. Une devise ou une unité inconnue s'affiche comme un nombre simple.
- Les étiquettes de jour relatives changent à minuit. Un composant peut programmer un minuteur en utilisant `msUntilNextDay()` plus une marge d'une seconde, puis redonner ses étiquettes.
- Un composant construit avec SIMAI Framework peut importer juste les fonctions qu'il utilise de `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js`, et `core/js/format-file-size.js`. L'importation de ces modules n'a pas d'effets secondaires page.

## Voir aussi

- [Langue d'interface](/fr/guide/size-and-type/language/) explique comment une région de page obtient sa langue.
- [Libellés des composants](/fr/guide/functions/text/page-text/) recherche des chaînes dans un langage de noeud.
