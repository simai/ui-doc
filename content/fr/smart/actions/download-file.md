---
title: "Téléchargement de fichier"
description: "Présente un fichier à télécharger avec son nom et sa taille, et signale son activation."
---

# Téléchargement de fichier

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

Le composant de téléchargement affiche une icône, le nom, le type et la taille du fichier. Si vous indiquez une adresse, il affiche un lien vers le fichier. Sinon, il fournit un bouton qui permet à l’application de préparer le fichier à la demande.

Équivalent CSS pour un balisage statique sans JavaScript : [Téléchargement de fichier](/fr/components/actions/download-file/).

## Exemple

Cliquez sur « Devis.csv » ou « Couverture.svg » pour télécharger le fichier. L’application génère « État de rapprochement.csv » à la demande et le transmet au navigateur dès qu’il est prêt. Le journal sous l’exemple affiche les événements.

:::example {id="smart-components/download-file/overview" label="Pièces jointes" preview=sandbox log_console=true log_open=false}
:::

Pour un fichier déjà disponible, fournissez son adresse, son nom et sa taille :

```html
<sf-file-download href="/files/devis.csv"
  file-name="Devis.csv" file-type="CSV" file-size="78 o"></sf-file-download>
```

## Quand l’utiliser

- **Le fichier est déjà accessible à une adresse.** Renseignez `href` : le composant affiche un lien et le navigateur télécharge le fichier.
- **L’application doit générer le fichier.** Omettez `href`. Le clic émet un événement qui signale la demande de fichier. Consultez [Fichier préparé par l’application](#fichier-préparé-par-l-application).

## Quand choisir un autre composant

- **Action sans fichier.** Utilisez un [bouton](/fr/smart/actions/buttons/) ordinaire.
- **Pour présenter le fichier** avec une miniature et permettre de le retirer ou de le remplacer, utilisez [Aperçu de fichier](/fr/smart/content/file-preview/).
- **Pour sélectionner des fichiers et les envoyer**, utilisez [Envoi de fichiers](/fr/smart/forms/file-upload/).

## Usages courants

### Lien vers le fichier

`href`, `target` • [référence](#attributs)

Le lien télécharge le fichier dans l’onglet actuel sous le nom défini par `file-name`. Avec `target="_blank"`, il ouvre le fichier dans un nouvel onglet pour consultation. Une icône signale ce comportement et les lecteurs d’écran annoncent « s’ouvre dans un nouvel onglet ».

:::example {id="smart-components/download-file/link" label="Liens" preview=sandbox}
:::

`file-name` définit le nom visible du fichier. Renseignez-le systématiquement. `file-type` indique son type, par exemple « PDF » ou « XLSX », avant sa taille : « PDF · 2,4 Mo ». Réservez `file-size` à la taille affichée, par exemple « 2,4 Mo ». Si cette valeur manque, le composant tente de l’obtenir une fois depuis l’adresse du fichier. Fournissez la taille lorsqu’elle est connue pour éviter cette requête.

### Fichier préparé par l’application

`sf-file-download-request`, `state` • [référence](#événements)

Sans `href`, un clic émet un événement. L’application génère alors un rapport, un export ou une archive et définit `state="preparing"` pendant la préparation. Un indicateur animé remplace l’icône, un message annonce la préparation et un second clic reste sans effet. Lorsque le fichier est prêt, l’application renseigne sa taille dans `file-size`, son adresse dans `href` et rétablit `state="ready"`. Le fichier demandé est téléchargé une fois.

:::example {id="smart-components/download-file/prepare" label="Export" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| Champ `detail` | Contenu |
|:---|:---|
| `href` | adresse du fichier ou chaîne vide pour un bouton sans adresse |
| `fileName` | nom du fichier |

#### Préparation longue

`value`, `cancelable`, `sf-file-download-cancel` • [référence](#attributs)

Pour une préparation longue, indiquez la part accomplie dans `value`, de 0 à 100. Un anneau remplace l’icône et le pourcentage accompagne le message de préparation, par exemple « Préparation… 45 % ». Sans `value`, un indicateur animé accompagne le message « Préparation du fichier… ».

`cancelable` affiche « Annuler » près de la ligne pendant la préparation du fichier. Un clic émet `sf-file-download-cancel`. L’application interrompt le travail et la ligne redevient disponible. Si l’application annule cet événement, elle doit rétablir elle-même `state="ready"`.

:::example {id="smart-components/download-file/progress" label="Préparation longue" preview=sandbox log_console=true log_open=false}
:::

## Apparence

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Ajustez la taille à celle du texte et des boutons alentour. Les cinq tailles ont les mêmes hauteurs que les boutons : 28, 32, 40, 48 et 56 px sur grand écran. Dans l’exemple, un bouton à icône de la même taille accompagne chaque fichier.

:::example {id="smart-components/download-file/sizes" label="Tailles" preview=inline}
:::

### Pleine largeur

`full-width` • [référence](#attributs)

Sans attribut, la ligne occupe la largeur de son texte dans la limite du conteneur. `full-width` lui fait occuper toute la largeur disponible pour aligner les fichiers d’une liste de pièces jointes.

:::example {id="smart-components/download-file/full-width" label="Pleine largeur" preview=sandbox}
:::

### Type de fichier

`file-type` • [référence](#attributs)

Le type affiché devant la taille permet d’identifier le format du fichier. L’icône de téléchargement garde sa place.

:::example {id="smart-components/download-file/icons" label="Type de fichier" preview=inline}
:::

## États

### Préparation et erreur

`state`, `error-text` • valeur par défaut : `state="ready"` • [référence](#attributs)

Le composant indique que l’application prépare le fichier. En cas d’échec, un message apparaît sous le nom, avec le bouton « Réessayer ». Ce bouton émet `sf-file-download-retry` pour demander à l’application de relancer la préparation. Utilisez `error-text` pour préciser la cause et la marche à suivre.

:::example {id="smart-components/download-file/states" label="États" preview=sandbox log_console=true log_open=false}
:::

### État désactivé

`disabled` • [référence](#attributs)

Un fichier indisponible est présenté comme un bouton sans adresse, même si `href` est renseigné. Il n’émet aucun événement.

:::example {id="smart-components/download-file/state-disabled" label="État désactivé"}
:::

## Accessibilité

Le nom accessible du lien ou du bouton combine le nom et la taille du fichier. `aria-label` le remplace entièrement : incluez le nom du fichier, par exemple « Télécharger le rapport trimestriel, PDF, 2,4 Mo ».

Le lien et le bouton constituent chacun un seul arrêt dans l’ordre de tabulation. Entrée active le lien ; Entrée et Espace activent le bouton. Les icônes sont masquées aux lecteurs d’écran.

Avec `target="_blank"`, le lien annonce lui-même aux lecteurs d’écran qu’il ouvre un nouvel onglet. Le composant utilise `aria-busy` pour signaler la préparation et affiche les erreurs sous le fichier. Le clic seul ne déclenche pas d’annonce.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du composant. Elle augmente avec la valeur. |
| `full-width` | oui/non | non | — | Étend la ligne à toute la largeur du conteneur. Sans cet attribut, elle occupe la largeur du texte dans la limite du conteneur, comme full-width sur sf-button. |
| `file-name` | chaîne de caractères | vide | — | Nom affiché et nom d’enregistrement du fichier. À défaut, le composant reprend le dernier segment de l’adresse ou, s’il manque, le mot « Fichier » dans la langue de la page. |
| `file-size` | chaîne de caractères | vide | — | Taille du fichier avec l’unité employée sur la page, par exemple « 2,4 Mo ». Les lecteurs d’écran annoncent l’unité en toutes lettres (« 2,4 mégaoctets »). Si la taille manque et que href pointe vers la même origine, une requête HEAD récupère la taille, affichée dans la langue de la page. Pour une autre origine ou une URL data: ou blob:, indiquez la taille : aucune requête ne la récupère. |
| `file-type` | chaîne de caractères | vide | — | Type du fichier (PDF, XLSX), affiché avant sa taille : « PDF · 2,4 Mo ». Omettez le type dans file-size. |
| `href` | chaîne de caractères | vide | — | Adresse du fichier. |
| `download` | oui/non | non | — | Conservé pour compatibilité. Avec ou sans cet attribut, le lien télécharge le fichier dans l’onglet actuel. Seul target=_blank ouvre un nouvel onglet. |
| `disabled` | oui/non | non | — | Désactive le bouton et le lien. |
| `state` | chaîne de caractères | `ready` | `ready`, `preparing`, `error` | ready : le fichier est disponible. preparing : l’application le prépare. Un indicateur remplace l’icône (un anneau si value est renseigné), le texte indique « Préparation du fichier… » ou « Préparation… 45 % » et aria-busy signale l’activité. Les clics restent sans effet ; « Annuler » apparaît tant que l’annulation est possible. Le début de la préparation est annoncé. Lorsque l’application rétablit ready avec href, le téléchargement démarre automatiquement si le fichier est prêt dans les 10 secondes et que la page est visible. Sinon, la ligne affiche « Prêt » et propose « Télécharger ». La fin de la préparation est annoncée. error : une grille réunit l’icône d’erreur, le texte et « Réessayer ». L’icône est alignée sur la première ligne du nom. Le nom occupe deux lignes au maximum et reste disponible en entier dans une infobulle et pour les lecteurs d’écran. Dans le cadre, sous le nom, le message d’échec et error-text utilisent la taille de texte inférieure. « Réessayer » termine la première ligne. Il passe sous le texte si la colonne mesure moins de 360 px ou si le nom disposerait de moins de 16 caractères. S’il manque encore de place, seule l’icône apparaît, avec un nom accessible dans aria-label et une infobulle. L’erreur est annoncée immédiatement. |
| `error-text` | chaîne de caractères | vide | — | Explique la cause de l’échec et la suite prévue. Le texte occupe la dernière ligne du cadre d’erreur, dans une taille inférieure au nom. Exemple : « Le serveur n’a pas répondu. Le fichier sera généré à nouveau. » |
| `target` | chaîne de caractères | vide | — | Destination du lien. Par défaut, la valeur vide télécharge le fichier dans l’onglet actuel. _blank l’ouvre dans un nouvel onglet pour consultation, ajoute une icône et fait annoncer ce comportement aux lecteurs d’écran. |
| `value` | nombre | — | de 0 à 100 | Pendant la préparation, indique la part accomplie en pourcentage (de 0 à 100). Un anneau remplace l’icône et le message indique par exemple « Préparation… 45 % ». Sans valeur, un indicateur animé accompagne « Préparation du fichier… ». |
| `cancelable` | oui/non | non | — | Affiche « Annuler » près du fichier en préparation. Un clic émet l’événement annulable cancel. Si le gestionnaire ne l’annule pas, la ligne redevient disponible, comme lors d’une annulation dans sf-progress-run. |
| `aria-label` | chaîne de caractères | vide | — | Remplace le nom accessible composé du nom et de la taille du fichier. Mentionnez le fichier dans ce libellé. |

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

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | Émis lorsque l’utilisateur demande le fichier (sf-file-download-request). L’événement est annulable. Si la page l’annule, elle prend en charge le téléchargement, passe à l’état preparing pendant la préparation (avec value pour la progression), puis à ready avec href ou à error. L’ancien nom sf-file-download-download reste pris en charge jusqu’au 1er janvier 2027. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | Émis lorsque l’utilisateur choisit « Réessayer » après un échec. L’application reprend la préparation et définit l’état. Dès que le fichier est prêt, il est téléchargé comme après la première demande. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | Émis lorsque l’utilisateur choisit « Annuler » pendant la préparation. L’application interrompt le travail. Si le gestionnaire laisse l’événement suivre son cours, la ligne redevient immédiatement disponible. S’il annule l’événement, l’application doit rétablir ready. Dans les deux cas, l’annulation est annoncée. |

### Variables

Les noms des variables publiques sont stables. Définissez-les sur le composant ou sur l’un de ses ancêtres.

| Variable | Rôle |
|:---|:---|
| `--sf-file-download-background-color` | Couleur de fond au repos. Le survol, l’appui et l’état désactivé utilisent leurs propres couleurs. |
| `--sf-file-download-border-color` | Couleur de la bordure au repos. |
| `--sf-file-download-radius` | Rayon des angles. |
| `--sf-file-download-padding` | Marge intérieure. |
| `--sf-file-download-gap` | Espacement entre l’icône, le nom et la taille. |
| `--sf-file-download-icon-size` | Taille de l’icône. |
| `--sf-file-download-icon-color` | Couleur de l’icône. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-file-download>`, contrat `smart.file-download`, version `1.6.3` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran l’annoncent comme un lien. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## Voir aussi

- [Boutons](/fr/smart/actions/buttons/) — action sans fichier.
- [Téléchargement avec des classes CSS](/fr/components/actions/download-file/) — le même élément dans un balisage statique.
