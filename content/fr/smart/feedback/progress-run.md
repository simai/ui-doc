---
title: "Suivi d’une opération"
description: "Suivez une tâche longue : étapes, états, durées, sortie, résultat et commandes « Annuler », « Réessayer » et « Masquer »."
---

# Suivi d’une opération

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Le suivi décrit une opération autonome, par exemple créer un site, le mettre à jour, sauvegarder ou restaurer des données, importer, publier ou installer un paquet. Il présente les étapes avec leur état et leur durée, une sortie repliable, le résultat final et les actions disponibles.

Pour une progression sans étapes, utilisez une [barre de progression](/fr/smart/feedback/progress-bar/). Pour les étapes qu’une personne parcourt elle-même, utilisez un [indicateur d’étapes](/fr/smart/navigation/steps/).

## Exemple

La tâche avance automatiquement dans cet exemple. Essayez « Annuler », puis « Réessayer ». Une fois la tâche terminée, cliquez sur « Masquer ». Le journal affiche les événements.

:::example {id="smart-components/progress-run/overview" label="Création d’un site" preview=sandbox log_console=true log_open=false}
:::

## Balisage

Transmettez les étapes dans un bloc JSON généré par le serveur ou dans la propriété `steps`.

```html
<sf-progress-run label="Création du site « Maison et table»" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Adresse", "state": "done", "duration": 1200},
      {"id": "files", "title": "Fichiers du site", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Certificat", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Champs d’une étape :

| Champ | | Valeur |
|:---|:---|:---|
| `id` | Il est nécessaire. | Identifiant de l’étape utilisé par l’application pour la mettre à jour. |
| `title` | Il est nécessaire. | Nom de l’étape. |
| `state` | | `waiting`, `running`, `done`, `failed` ou `skipped`. Toute autre valeur est interprétée comme `waiting`. |
| `text` | | Précision sous le nom. |
| `started`, `finished` | | Début et fin de l’étape au format ISO 8601. |
| `duration` | | Durée de l’étape en millisecondes. À défaut, la durée est calculée par `finished` moins `started`. |

La durée s’affiche au format `m:ss`, puis `h:mm:ss` au-delà d’une heure. Avec `started`, une étape en cours actualise sa durée toutes les secondes.

`label` fournit le nom de la tâche, à la fois titre et nom de la région. À défaut, le composant utilise le libellé de progression de la langue de la page.

Le composant ne sonde pas le serveur et n’exécute pas la tâche. L’application fournit les étapes et la sortie et traite les demandes d’annulation, de nouvelle tentative et de fermeture. Elle peut présenter le composant dans un panneau latéral ou une boîte de confirmation.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`1` convient au corps de la page et `1/2` à un panneau latéral étroit. La taille règle les noms, les précisions, les durées, la sortie et les boutons.

:::example {id="smart-components/progress-run/sizes" label="Tailles 1 et 1/2" preview=sandbox}
:::

## États

### Succès, échec et annulation

`run-state`, `result-text` • valeur par défaut : `auto` • [référence](#attributs)

Avec `run-state="auto"`, les étapes déterminent l’état : échec si une étape échoue, en cours tant qu’une étape s’exécute, terminé lorsque toutes ont réussi ou ont été ignorées, sinon en attente. Seule l’application définit `cancelled` après avoir arrêté la tâche. L’attribut `data-state` indique l’état effectivement affiché.

`result-text` résume le résultat une fois la tâche terminée : « Site créé » ou une raison d’échec. À défaut, un libellé localisé exprime le succès, l’échec ou l’annulation.

:::example {id="smart-components/progress-run/states" label="Tâches terminée, échouée et annulée" preview=sandbox}
:::

### Boutons

`cancelable`, `retryable`, `hideable` • [référence](#attributs)

`cancelable` propose « Annuler » pendant l’exécution, `retryable` « Réessayer » après un échec ou une annulation et `hideable` « Masquer » à la fin. Essayez les trois actions dans le premier exemple.

:::example {id="smart-components/progress-run/buttons" label="Annuler, réessayer et masquer" preview=sandbox}
:::

## Comportement

### Sortie

`output`, `output-open`, `output-label`, `file-name` • [référence](#attributs)

`output` contient la sortie en texte brut. `chunk({text})` y ajoute du texte et `clear()` l’efface. Le bouton « Sortie » ouvre et ferme le panneau ; la page peut aussi l’ouvrir avec `output-open`, par exemple en cas d’échec. Le panneau suit les nouvelles lignes uniquement si la lecture se trouve déjà à la fin. Il conserve les 500 000 derniers caractères et supprime par lignes entières au début.

La sortie peut être copiée ou téléchargée. Le téléchargement émet `sf-progress-run-download` avec `{fileName}`. Sans annulation, le navigateur enregistre un fichier texte nommé `file-name`. Pour fournir un journal complet, l’application peut annuler l’événement et livrer son propre fichier. Ouvrir ou fermer le panneau émet `sf-progress-run-toggle` avec `{open}`.

:::example {id="smart-components/progress-run/output" label="Sortie" preview=sandbox log_console=true log_open=false}
:::

### Mettre à jour une étape par script

`step({id, state, text, started, finished, duration})` remplace les champs fournis d’une seule étape jusqu’à la prochaine affectation de la liste. Si `id` est inconnu, la méthode renvoie `{reason: 'missing'}`. Le premier exemple utilise ce mécanisme pour faire avancer les étapes.

### Événements

| Événement | `detail` | Quand |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | Demande d’annulation. L’application arrête la tâche et définit `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{}` | Demande de nouvelle tentative. L’application relance la tâche et fournit à nouveau les étapes. |
| `sf-progress-run-close` | `{reason: 'close'}` | Demande de masquage. Si l’événement est accepté, l’application retire le suivi ou ferme le panneau qui le contient. |
| `sf-progress-run-download` | `{fileName}` | Demande de téléchargement de la sortie. |
| `sf-progress-run-toggle` | `{open}` | Le panneau de sortie a été ouvert ou fermé. |

## Accessibilité

- Le suivi forme une région de la page nommée par `label`.
- Les étapes forment une liste ordonnée. L’état de chacune suit son nom ; l’étape en cours est marquée comme actuelle.
- Le résumé final est annoncé à la fin de la tâche. Les changements d’étape ne sont pas annoncés automatiquement.
- Le bouton « Sortie » indique si le panneau est déployé. La sortie est un journal qui se parcourt au clavier.
- `Tab` parcourt le bouton « Sortie », le journal, les commandes de copie et de téléchargement et les actions. `Enter` ou `Espace` active les boutons. Le composant ne prend pas le focus de lui-même.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `look` | chaîne de caractères | `full` | `full`, `row`, `notice` | Présentation. full affiche une carte : titre, badge d’état, barre générale avec quantité et pourcentage, temps restant, compteurs, premières erreurs, étapes avec leurs journaux, actions et résumé final. row tient dans une ligne de tableau : barre fine et indications « 62 % · 3 min » pendant le travail, badge après l’arrêt et actions sous forme d’icônes. Le nom de la tâche figure dans une autre cellule. Hors tableau, utilisez notice, qui réunit sur une ligne un anneau, le nom, les chiffres et la commande « Développer ». L’application change de présentation sans changer les données. L’attribut s’appelle look car view est réservé par la classe de base. L’ancienne valeur compact est interprétée comme row jusqu’au 1ᵉʳ janvier 2027 et son usage est consigné dans SF.deprecations. |
| `label` | chaîne de caractères | vide | — | Nom de la tâche, par exemple « Importation des produits du tarif de novembre ». Sert de titre de niveau `heading-level` et de nom accessible de la région. À défaut, la région utilise un nom localisé et la vue complète omet la ligne de titre. |
| `heading-level` | chaîne de caractères | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Niveau du titre dans la page (h1 à h6, 3 par défaut). Ce choix concerne la structure. Le texte reste en demi-gras et suit l’échelle de la taille et de la densité du composant. |
| `caption` | chaîne de caractères | vide | — | Texte sous le titre précisant le lieu et l’heure, par exemple « Catalogue Électronique · démarré à 14 h 02 ». |
| `value` | nombre | — | à partir de 0 | Quantité traitée dans l’unité `total`, par exemple `4812`. Avec `total`, la barre générale indique la part accomplie (« 4 812 produits sur 12 000 · 40 % »). Sans `total`, elle affiche une progression indéterminée avec la quantité traitée jusqu’ici. |
| `total` | nombre | — | à partir de 0 | Quantité totale, par exemple 12 000. Si elle est absente ou nulle, la quantité de travail reste inconnue : la barre reste indéterminée pendant l’exécution ou la pause. Dès que la valeur est fournie, la même barre affiche la proportion accomplie. |
| `unit` | chaîne de caractères | vide | — | Nom de l’unité à afficher. Séparez les formes de pluriel par `\|` selon l’ordre des catégories de la langue de la page (« article\|articles » pour le singulier et le pluriel). Une seule forme vaut pour tous les nombres. |
| `remaining` | nombre | — | à partir de 0 | Temps restant en millisecondes si l’application le connaît. Sinon, le composant le déduit de la progression de `value` après cinq secondes de variation stable et arrondit à la valeur supérieure (« environ 6 min restantes », « moins d’une minute »). |
| `started-at` | chaîne de caractères | vide | — | Début de la tâche (ISO 8601). Sert au temps écoulé quand le total est inconnu et à la durée finale. Sans valeur, le calcul part de la première observation de la tâche en cours. |
| `finished-at` | chaîne de caractères | vide | — | Fin de la tâche au format ISO 8601 pour un résultat déjà rendu par le serveur. La durée vaut `finished-at` moins `started-at`. |
| `run-state` | chaîne de caractères | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | État d’exécution (state appartient à la classe de base). auto déduit failed d’une étape en échec, running d’une étape en cours, done lorsque toutes les étapes ont réussi ou ont été ignorées, et waiting sinon. Sans étapes mais avec total, la tâche progresse tant que value est inférieur à total. À la fin, un nombre d’erreurs positif produit partial, quelle que soit la présentation. paused indique une interruption temporaire avec badge et barre d’avertissement ; partial une fin avec erreurs, également en avertissement ; cancelled un arrêt définitif avec un aspect neutre. |
| `result-text` | chaîne de caractères | vide | — | Résumé final : réussite (« Site créé »), cause d’échec (« Espace disque insuffisant ») ou suite à donner à un résultat partiel. Sans résumé, le composant fournit un résultat localisé : terminé, terminé avec erreurs, échec ou annulation. |
| `errors-total` | nombre | — | à partir de 0 | Nombre total d’erreurs. Si seules cinq erreurs sur quarante sont affichées, « 35 autres erreurs » émet report. Un nombre positif fait passer la tâche achevée en état partial, même si toutes les étapes sont passées ou si la valeur a atteint le total sans étapes. |
| `output` | chaîne de caractères | vide | — | Sortie actuelle en texte brut, éventuellement issue du serveur, à compléter ensuite par fragments. Elle s’affiche en police à chasse fixe. Le bouton « Sortie » apparaît à la réception du premier fragment. |
| `output-label` | chaîne de caractères | — | — | Libellé du bouton du panneau de sortie. Par défaut, le composant utilise le libellé de la langue de la page. |
| `file-name` | chaîne de caractères | `output.txt` | — | Nom du fichier proposé lors du téléchargement de la sortie. |
| `cancelable` | oui/non | non | — | Affiche « Annuler » pendant l’exécution et émet `sf-progress-run-cancel` à l’activation. |
| `pausable` | oui/non | non | — | Propose « Pause » pendant l’exécution et « Reprendre » pendant la pause. Émet respectivement `pause` et `resume`. À activer uniquement si l’application prend réellement en charge la pause. |
| `retryable` | oui/non | non | — | Propose une nouvelle tentative après un échec, une annulation ou une réussite partielle et émet `retry {scope, from?}`. Après un résultat partiel, « Réessayer les éléments en échec » transmet `scope: failed` ; après un échec, « Réessayer » transmet `scope: all` à partir de l’étape en échec. |
| `hideable` | oui/non | non | — | Affiche « Masquer » à la fin et émet `sf-progress-run-close` à l’activation. |
| `minimizable` | oui/non | non | — | Affiche « Réduire » dans la vue complète et émet `minimize`. L’application présente alors la notification dans un panneau qu’elle place dans un coin. |
| `size` | chaîne de caractères | `1` | `1/2`, `1` | Taille des noms d’étapes, du texte, des durées, de la sortie et de la hauteur des lignes. Utilisez `1/2` pour un panneau latéral étroit. |
| `output-open` | oui/non | non | — | Panneau de sortie déployé. L’utilisateur peut le replier et le rouvrir, et la page peut l’ouvrir en cas d’échec. La sortie défile automatiquement uniquement si le lecteur se trouve déjà à la fin. |
| `steps` | Liste | `[]` | — | Étapes ordonnées de la tâche au format `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}`. Fournissez une propriété ou un bloc JSON côté serveur. L’application peut remplacer toute la liste ou modifier une étape via `step`. La durée est `duration` en millisecondes, sinon `finished` moins `started` (ISO 8601). Une étape en cours avec `started` actualise sa durée chaque seconde. La durée est arrondie à la seconde, avec un minimum de 0:01 pour une durée positive. Un état inconnu est interprété comme `waiting`. `value` et `total` ajoutent les quantités de l’étape avant son texte. `log` contient le journal en texte brut ; `chunk({text, step})` y ajoute du texte. |
| `counters` | Liste | `[]` | — | Compteurs récapitulatifs sur une ligne en chiffres tabulaires (« 9 227 ajouts · 2 755 mises à jour · 18 erreurs »). Chaque entrée `{id, label, value, status?, zero?}` donne le libellé suivi du nombre, ou place `{n}` à l’endroit voulu. Séparez les formes de pluriel par `\|`. Un compteur nul est omis, sauf le compteur d’erreurs à la fin, qui affiche `zero` (« aucune erreur ») dans une couleur discrète. Seul un nombre d’erreurs positif est mis en évidence et devient un lien qui émet `report`. |
| `errors` | Liste | `[]` | — | Premières erreurs, au format `{where?, key?, text}` : emplacement (ligne 218), objet concerné (référence TV-55-QL) et motif. Le résumé affiche les cinq premières ; `errors-total` donne le total. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `chunk(args: object\|string)` | Objet | Ajoute du texte à la sortie via `chunk({text, step?})`, ou directement une chaîne `chunk(text)`. Avec `step`, ajoute au journal de l’étape, qui peut être déplié et s’ouvre automatiquement en cas d’échec. Sans `step`, ajoute à la sortie générale. Le saut de ligne termine une ligne. Le panneau suit la sortie si le lecteur en est à la fin. Refus : `{reason: invalid}` sans texte, `{reason: missing}` pour une étape inconnue. |
| `clear()` | Objet | Efface la sortie, par exemple lors d’une nouvelle tentative. |
| `step(args: object)` | Objet | Modifie une étape : les champs fournis remplacent `state`, `text`, `value`, `total`, `started`, `finished` ou `duration`. Le refus `{reason: missing}` indique une étape inconnue. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-progress-run-cancel` | objet vide | L’utilisateur demande une annulation pendant l’exécution. L’application arrête la tâche et lui donne l’état `cancelled` (ou marque une étape en échec). Le composant ne modifie pas la tâche. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | L’utilisateur demande une nouvelle tentative. `{scope: failed}` après un résultat partiel concerne uniquement les éléments en échec. `{scope: all, from?}` après échec (`from` indique l’étape en échec) ou annulation relance la tâche. L’application fournit à nouveau les étapes. |
| `sf-progress-run-close` | `{ reason: any }` | L’utilisateur demande à masquer le suivi à la fin de la tâche. Si la demande est acceptée, l’application retire le suivi ou ferme son panneau. Le composant ne se masque pas de lui-même. |
| `sf-progress-run-download` | `{ fileName: string }` | Action de téléchargement. Sans annulation, le navigateur enregistre la sortie sous `file-name`. L’application peut annuler l’événement pour fournir son propre journal complet. |
| `sf-progress-run-toggle` | `{ open: boolean }` | Le bouton a ouvert ou fermé la sortie : `open` indique le nouvel état. |
| `sf-progress-run-pause` | objet vide | L’utilisateur demande une pause pendant l’exécution (`pausable`). L’application suspend la tâche et définit `run-state="paused"`. Le composant ne modifie pas l’état de lui-même. |
| `sf-progress-run-resume` | objet vide | L’utilisateur demande de reprendre une tâche en pause (`pausable`). L’application la relance et définit `run-state="running"`. |
| `sf-progress-run-minimize` | objet vide | Demande de réduction de la vue complète (`minimizable`). L’application affiche la vue de notification dans son panneau de coin. |
| `sf-progress-run-expand` | objet vide | Demande de développement de la notification. L’application présente la vue complète sur place ou dans un panneau latéral. |
| `sf-progress-run-report` | objet vide | Demande d’affichage des erreurs via leur nombre ou « N autres erreurs ». Sans annulation, le lien mène aux erreurs du résumé. L’application peut fournir un rapport complet sous forme de fichier ou de page. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-progress-run>`, contrat `smart.progress-run`, version `1.6.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Région nommée par le composant. Tab parcourt le lien des erreurs, les journaux d’étapes, le bouton de sortie, le journal, les commandes de copie et de téléchargement et les actions. Entrée ou Espace active le bouton ; le journal peut défiler au clavier. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-run` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-run` |

## Voir aussi

- [Barre de progression](/fr/smart/feedback/progress-bar/) pour une barre de progression unique.
- [Étapes](/fr/smart/navigation/steps/) pour les étapes que parcourt l’utilisateur.
- [Bouton de copie](/fr/smart/actions/copy-button/) pour la même action de copie employée séparément.
- Recettes : [Opération longue](/fr/recipes/progress/long-job/), [Transfert de fichiers avec progression](/fr/recipes/progress/file-upload-progress/)
