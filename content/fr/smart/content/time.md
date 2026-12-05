---
title: "Heure"
description: "Affiche une date sous une forme adaptée au contexte : « il y a 28 minutes » dans la première heure, l’heure pour aujourd’hui, « hier à 19:40 » pour hier, puis la date. Une infobulle donne l’instant exact."
---

# Heure

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

Pour un message, une notification, une version de fichier ou une colonne d’historique, le composant adapte l’affichage à l’ancienneté : « il y a 28 minutes » dans la première heure, l’heure pour aujourd’hui, « hier à 19:40 » pour hier, le jour et le mois dans l’année en cours et la date avec l’année pour les années antérieures. Le survol ou la touche `Tab` révèle la date et l’heure exactes. Les formats communs de SIMAI Framework assurent un affichage cohérent dans la langue de la page.

## Exemple

:::example {id="smart-components/time/overview" label="Cinq dates par rapport au même instant»" preview=sandbox}
:::

## Balisage

Fournissez l’instant dans `datetime`, au format ISO 8601 avec décalage horaire ou en millisecondes. Le composant génère un élément `<time>` : `datetime` contient l’instant exact et le texte visible adopte le format demandé.

```html
<p>Demande ouverte <sf-time datetime="2026-11-09T14:32:00+03:00">14:32</sf-time></p>
```

Le serveur affiche dans l’élément le texte que générera le composant. Il réserve ainsi l’espace avant le chargement du code. Le premier rendu remplace le texte sans déplacer la ligne. Un élément vide ne réserve que la largeur de « 00:00 ». Pour une date ou un texte tel que « il y a 5 minutes », fournissez le texte initial côté serveur.

Si `datetime` ne contient pas de date valide, l’élément reste vide et reçoit l’attribut `data-empty`.

## Variantes

### Format

`format` • valeur par défaut : `auto` • [référence](#attributs)

- `auto` affiche un temps relatif dans l’intervalle défini autour de l’instant présent (« il y a 28 minutes », « à l’instant », « dans 20 minutes »). Au-delà, il affiche l’heure pour aujourd’hui (« 14:32 » ou « aujourd’hui à 18:00 » pour une heure à venir), « hier à 19:40 », « demain à 10:00 », le jour et le mois dans l’année en cours (« 5 novembre »), puis la date avec l’année.
- `time` affiche uniquement l’heure. Utilisez-le sous un en-tête qui indique déjà le jour.
- `date` affiche le jour et le mois et ajoute l’année si elle diffère de l’année en cours.
- `datetime` affiche la date et l’heure complètes. Aucune infobulle n’est nécessaire.
- `relative` affiche toujours un temps relatif, par exemple pour indiquer la fraîcheur d’une information.

Dans les tableaux et les journaux, préférez des dates que l’on peut comparer d’un coup d’œil. Des mentions telles que « il y a trois jours » compliquent cette lecture. C’est pourquoi `auto` limite l’affichage relatif à la première heure par défaut.

:::example {id="smart-components/time/formats" label="Cinq formats pour le même instant" preview=sandbox}
:::

### Seuil d’affichage relatif

`threshold` • valeur par défaut : `PT1H` • [référence](#attributs)

Pour `auto`, indiquez la durée de l’affichage relatif au format ISO 8601 : `PT1H` pour une heure, `PT15M` pour 15 minutes, `P1D` pour une journée. Au-delà du seuil, `auto` affiche l’heure ou la date.

:::example {id="smart-components/time/threshold" label="Seuils d’une heure et de 15 minutes" preview=sandbox}
:::

### Infobulle

`tooltip` • valeur par défaut : `auto` • [référence](#attributs)

Avec `auto`, le survol ou le focus au clavier ouvre une infobulle indiquant la date et l’heure exactes si le texte visible est abrégé. `Escape` la ferme. Utilisez `none` si la date figure déjà dans l’en-tête du jour ou que l’instant est présenté en entier. Survolez l’heure dans l’exemple.

L’infobulle précise le fuseau horaire, par exemple « 13 novembre 2026 à 19:40, Moscou (UTC+3) ». Si le profil de l’utilisateur indique son fuseau, renseignez `time-zone` avec son nom IANA (`Europe/Moscow`). « Aujourd’hui », « hier » et « demain » suivent alors ce fuseau. À défaut, le fuseau est celui du navigateur.

:::example {id="smart-components/time/tooltip" label="Avec ou sans infobulle" preview=sandbox}
:::

## Comportement

### Instant de référence et actualisation

`now` • vide par défaut • [référence](#attributs)

Sans `now`, le composant suit l’horloge du lecteur. Il actualise les valeurs relatives chaque minute puis, pour les dates, à minuit lorsque « aujourd’hui » devient « hier ». Il s’arrête lorsqu’il quitte la page. `now` fixe l’instant de référence pour les tests et la documentation. Les autres exemples de cette page l’utilisent pour rester reproductibles. Dans l’exemple suivant, l’instant est celui de l’ouverture de la page. Le texte change après une minute.

:::example {id="smart-components/time/live" label="Heure sans now" preview=sandbox}
:::

## Utilisation

### Dans une ligne de texte

L’élément s’insère dans le texte et en reprend la police, la taille et la couleur. Il peut ainsi se fondre dans une ligne de métadonnées ou dans un titre. Les chiffres ont tous la même largeur et restent sur une seule ligne. Dans un lien ou un bouton, seul le contrôle reçoit le focus avec `Tab` ; le survol de l’heure affiche toujours l’infobulle.

:::example {id="smart-components/time/inline" label="Dans un titre, une ligne de métadonnées et un lien" preview=sandbox}
:::

### Date de mise à jour d’une page

Sur une page de documentation, utilisez `format="date"` avec une infobulle. Le visiteur voit par exemple « Mis à jour le 11 novembre » et consulte l’instant exact et son fuseau au survol ou au clavier. Affichez la date initiale côté serveur pour éviter un déplacement de la ligne.

:::example {id="smart-components/time/page-date" label="Date de mise à jour de la page" preview=sandbox}
:::

## Accessibilité

- Dans l’élément `<time>`, `datetime` fournit l’instant exact et le texte le présente sous la forme appropriée.
- L’infobulle fournit une description accessible (`aria-describedby`). Le lecteur d’écran annonce le texte visible puis l’instant exact si l’utilisateur s’y attarde. Le composant omet `title`, inaccessible au clavier et à de nombreux lecteurs d’écran.
- Un horaire isolé avec infobulle reçoit le focus avec `Tab`. `Escape` masque l’infobulle. Si l’horaire est placé dans un lien ou un bouton, seul le contrôle figure dans l’ordre de tabulation.
- Dans une liste, un fil ou une cellule de tableau, l’horaire n’ajoute pas d’arrêt de `Tab`. L’instant exact fait partie du texte de la ligne pour les lecteurs d’écran, mais reste masqué à l’affichage.
- Le composant évite les abréviations comme « 5 m » : un lecteur d’écran pourrait annoncer « cinq mètres ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `datetime` | chaîne de caractères | vide | — | Instant au format ISO 8601 avec décalage horaire (`2026-11-09T14:32:00+03:00`) ou en millisecondes. Une valeur vide ou incorrecte laisse l’élément vide. |
| `format` | chaîne de caractères | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | `auto` affiche un temps relatif avant le seuil (« il y a 28 minutes », « dans 20 minutes »). À moins d’une minute, il indique « à l’instant » dans le passé et l’équivalent local de « maintenant » dans le futur, sans compter les secondes. Au-delà du seuil : l’heure du jour, « aujourd’hui à 14:00 » pour une heure future, « hier à 19:40 », « demain à 10:00 », puis la date et l’heure pour un jour ultérieur, le jour et le mois dans l’année en cours et la date avec l’année pour les années antérieures. `time` affiche l’heure seule, `date` la date avec l’année si nécessaire, `datetime` la date et l’heure complètes et `relative` un temps toujours relatif. Les formulations suivent `Intl` dans la langue de la page. L’expression pour « à l’instant » dépend du dictionnaire du composant ; à défaut de traduction, le composant utilise l’équivalent local de « maintenant ». |
| `now` | chaîne de caractères | vide | — | Instant de référence ISO 8601 pour `auto` et `relative`. Par défaut, l’élément suit l’horloge du lecteur. Il actualise son texte à chaque changement de minute, au franchissement du seuil et à minuit. Les éléments partagent un seul minuteur, suspendu lorsque la page est masquée. Fixez cet instant pour les tests ou la documentation. |
| `threshold` | chaîne de caractères | `PT1H` | — | Pour `auto`, durée ISO 8601 de l’affichage relatif (`PT1H`, `PT15M`, `P1D`). Au-delà, `auto` affiche l’heure ou la date. |
| `time-zone` | chaîne de caractères | vide | — | Fuseau horaire utilisé pour afficher l’instant, sous la forme d’un nom IANA (`Europe/Moscow`). L’application peut le reprendre du profil de l’utilisateur. Une valeur vide ou inconnue du navigateur conserve le fuseau du lecteur. L’infobulle indique le fuseau et « aujourd’hui », « hier » et « demain » sont calculés dans ce même fuseau (C183 (3)). |
| `tooltip` | chaîne de caractères | `auto` | `auto`, `none` | `auto` affiche l’instant exact et son fuseau dans une infobulle au survol ou au focus, sauf s’ils sont déjà visibles. Échap masque l’infobulle. Un horaire autonome reçoit le focus avec Tab. Dans un lien, un bouton, une liste, un fil ou une cellule de tableau, la date complète est ajoutée au texte accessible de la ligne sans arrêt de tabulation supplémentaire (C183 (2)). `none` désactive l’infobulle et son arrêt de tabulation si la date figure déjà dans l’en-tête ou dans le texte. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-time>`, contrat `smart.time`, version `1.8.4` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Rôle `time`. Un libellé ou `aria-label` est recommandé. `Tab` atteint un horaire autonome avec infobulle et affiche l’instant exact. `Escape` masque l’infobulle. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/time` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-time` |

## Voir aussi

- [Chronologie](/fr/smart/content/list-timeline/) — événements datés sur une chronologie.
- [Modification](/fr/smart/content/change/) — ancienne et nouvelle valeurs sous forme de texte.
- [Infobulle](/fr/smart/feedback/tooltip/) — infobulle affichée au survol de l’heure ou au focus.
