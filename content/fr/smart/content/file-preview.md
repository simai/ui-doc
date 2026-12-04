---
title: "Aperçu de fichier"
description: "Affiche un fichier sélectionné ou joint avec son nom, sa taille, un aperçu et des commandes de téléchargement et de retrait."
---

# Aperçu de fichier

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

Cet aperçu présente un fichier déjà sélectionné ou joint. La ligne comporte une icône ou une miniature, le nom, la taille et les commandes de téléchargement et de retrait. Pour choisir des fichiers et les envoyer au serveur, consultez [chargement de fichiers](/fr/smart/forms/file-upload/).

Pour la version en HTML statique sans JavaScript, consultez [Aperçu de fichier](/fr/components/content/file-preview/). L’élément utilise les classes de ce composant.

## Exemple

:::example {id="smart-components/file-preview/overview" label="Liste de fichiers" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Balisage

Fournissez le nom et la taille du fichier.

```html
<sf-file-preview file-name="Rapport trimestriel.pdf" file-size="1,2 Mo"></sf-file-preview>
```

`file-name` indique le nom visible et `file-size` la taille. Vous pouvez fournir une taille déjà formatée (« 1,2 Mo ») : elle sera affichée telle quelle. `href` donne l’URL de téléchargement. La ligne commence par une miniature ou par l’icône `icon` (par défaut `description`).

## Variantes

### Miniature

`kind`, `mime-type`, `image-url` • [référence](#attributs)

`kind` détermine le contenu de l’aperçu.

- `auto` affiche une miniature si `mime-type` commence par `image/` ou si l’adresse (`image-url`, puis `href`, puis le nom du fichier) se termine par une extension d’image. Sinon, une icône apparaît.
- `image` utilise toujours une miniature provenant de `image-url` ou, à défaut, de `href`.
- `icon` affiche toujours une icône.

Si l’URL ne contient pas d’extension (par exemple `data:` ou une URL de stockage), renseignez explicitement `kind="image"`.

:::example {id="smart-components/file-preview/thumbnail" label="Miniature"}
:::

### Surface

`surface` • [référence](#attributs)

`surface` ajoute un fond à la ligne, utile lorsqu’un fichier est présenté seul.

:::example {id="smart-components/file-preview/surface" label="Surface"}
:::

### Actions

`download-action`, `remove-action`, `actions` • [référence](#attributs)

`download-action="false"` et `remove-action="false"` masquent chacun un bouton. `actions="false"` masque les deux.

:::example {id="smart-components/file-preview/actions" label="Actions"}
:::

### Compact

`compact` • [référence](#attributs)

`compact` conserve uniquement la vignette à la hauteur d’une ligne de liste, avec l’image ou l’extension du fichier. Ce format convient aux cellules de tableau.

:::example {id="smart-components/file-preview/compact" label="Compact"}
:::

## États

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive les boutons.

:::example {id="smart-components/file-preview/state-disabled" label="Fichier indisponible"}
:::

## Comportement

### Téléchargement et retrait

Chaque bouton émet un événement qui remonte dans le DOM et qui peut être annulé : `sf-file-preview-download` ou `sf-file-preview-detach`. Le contenu de `event.detail` est le suivant.

| Champ | Contenu |
|:---|:---|
| `action` | `download` ou `remove` |
| `value` | données du fichier : `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl` et `target` |

Lorsque l’événement de téléchargement n’est pas annulé et que `href` contient une URL, le composant l’ouvre. Avec `download` (par défaut), le navigateur enregistre le fichier sous son nom `file-name`. Avec `download="false"`, il l’ouvre dans la cible `target` (par défaut `_blank`). Le bouton de retrait signale une intention : c’est l’application qui enlève la ligne après confirmation.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

Dans cet exemple, le serveur simulé confirme le retrait après une demi-seconde. La ligne disparaît alors. La page intercepte le téléchargement et indique le nom du fichier.

:::example {id="smart-components/file-preview/remove" label="Retrait après la réponse du serveur" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### Données du fichier

`getValue()` renvoie les mêmes données que `event.detail.value`.

## Accessibilité

- Une ligne comportant des boutons forme un groupe (`role="group"`) dont le nom est celui du fichier. `aria-label` permet de remplacer ce nom.
- En français, le composant inclut le nom du fichier dans les noms accessibles des actions de téléchargement et de retrait. Si vous les personnalisez avec `download-label` et `remove-label`, conservez le nom du fichier pour distinguer les boutons de plusieurs lignes.
- L’icône et la miniature sont décoratives. Le texte visible identifie le fichier.
- Après le retrait d’une ligne, placez le focus sur le fichier voisin ou sur le champ de sélection : le bouton retiré ne peut plus le conserver.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `file-name` | chaîne de caractères | `File` | — | Nom du fichier. Il sert de titre à la ligne, de nom accessible et de nom pour le fichier téléchargé. |
| `file-size` | chaîne de caractères | vide | — | Taille en octets, par exemple 2457600. Le formateur du noyau l’affiche dans la langue de la page (« 2,3 Mo ») et écrit l’unité en toutes lettres pour les lecteurs d’écran. Un texte déjà formaté, tel que « 12 Ko », est affiché tel quel. |
| `file-date` | chaîne de caractères | vide | — | Date du fichier, si elle est connue de la page (ISO 8601, 2026-11-12 ou horodatage). Elle s’affiche après le type et la taille, par exemple « 12 nov. », avec l’année si elle diffère de l’année en cours. La langue suit celle de la page. Une valeur vide masque la date (C149 (7)). |
| `icon` | chaîne de caractères | `description` | — | Icône de la vignette en l’absence d’image (nom Material Symbols). Par défaut, le composant choisit une icône de type à partir de mime-type, puis de l’extension du nom : PDF, feuille de calcul, présentation, archive, etc. À défaut, il affiche description. |
| `href` | chaîne de caractères | vide | — | URL du fichier. Le nom devient un lien et le bouton de téléchargement utilise cette adresse. Le fichier est téléchargé dans le même onglet ou ouvert dans target lorsque download est désactivé. Sans URL, le nom reste du texte et le téléchargement reste sans effet. |
| `kind` | chaîne de caractères | `auto` | `auto`, `icon`, `image` | Contenu de l’aperçu : icône, image ou sélection automatique selon le fichier. |
| `mime-type` | chaîne de caractères | vide | — | Type MIME utilisé par `kind="auto"` pour reconnaître une image. |
| `image-url` | chaîne de caractères | vide | — | Image d’aperçu fournie par le serveur pour tout fichier (C149 (4)) : miniature d’une photo, première page d’un PDF ou image extraite d’une vidéo. Le composant ne génère pas l’aperçu du PDF. Pour un fichier autre qu’une image, une icône dans l’angle indique le type. La vidéo affiche aussi une commande de lecture et la durée. Sans miniature, une image utilise son propre `href`. |
| `duration` | chaîne de caractères | vide | — | Durée de la vidéo. Le nombre de secondes (84) s’affiche sous la forme 1:24 à côté du symbole de lecture dans l’angle de la miniature. Un texte déjà formaté est repris tel quel (C149 (4)). |
| `surface` | oui/non | non | — | Présente la ligne comme un bloc avec fond. La hauteur correspond à la taille 3 (56 px sur ordinateur, 52 px sur téléphone). |
| `appearance` | chaîne de caractères | `row` | `row`, `chip`, `tile` | Présentation (C149 (1)). `view` étant réservé par le standard, cette variante utilise `appearance`, comme `inline \| card \| window` pour sf-confirm. `row` présente une vignette de 48 px, un nom sur deux lignes, le type, la taille et la date, avec les actions en fin de ligne. `chip` convient à une pièce jointe de message : hauteur 48 px, largeur limitée à `--sf-f8` (288 px), vignette de 32 px, nom sur une ligne, type, taille et commande de retrait. `tile` présente une tuile de médiathèque avec image 4:3, nom sur une ligne, informations et boutons. `compact` conserve la vignette destinée aux cellules de tableau. |
| `download` | oui/non | oui | — | true (par défaut) : enregistre le fichier sous le nom file-name dans le même onglet. false ouvre le fichier dans target, ou dans le même onglet si target est absent. |
| `target` | chaîne de caractères | vide | — | Cible utilisée par le nom du fichier et par le bouton lorsque download est désactivé. Par défaut, le fichier s’ouvre dans le même onglet. _blank ouvre un nouvel onglet et ajoute l’icône correspondante à l’action. |
| `actions` | oui/non | oui | — | Affiche en fin de ligne les boutons autorisés par `download-action` et `remove-action`. |
| `download-action` | oui/non | oui | — | Affiche l’action « télécharger » parmi les autres actions. |
| `remove-action` | oui/non | oui | — | Affiche l’action de retrait, qui demande à la page de détacher le fichier (`detach`). La croix « Retirer &lt;nom&gt; » enlève immédiatement le fichier d’un brouillon ou d’un formulaire. La page propose alors de rétablir le fichier dans une notification (C25). Avec `stored`, la corbeille « Supprimer &lt;nom&gt; » demande une confirmation (C149 (8)). |
| `stored` | oui/non | non | — | Pour un fichier enregistré dans une médiathèque, la corbeille « Supprimer &lt;nom&gt; » ouvre la confirmation « Supprimer “&lt;nom&gt;” ? » dans la ligne (sf-confirm, action destructive). L’accord déclenche `detach` avec `action` `delete` et l’application supprime le fichier. Sans cette option, la croix « Retirer &lt;nom&gt; » détache immédiatement le fichier (C149 (8), C25). |
| `disabled` | oui/non | non | — | Désactive les actions et atténue la ligne. |
| `state` | chaîne de caractères | `ready` | `ready`, `uploading`, `error` | État du fichier, selon les états du noyau de chargement (C81). `ready` affiche le fichier disponible : nom avec lien, taille, téléchargement et retrait. `uploading` affiche le nom en texte et une barre de progression avec le pourcentage en fin de ligne (`value`). Sans valeur, la barre est indéterminée. `aria-busy` est renseigné ; le retrait permet à l’application d’annuler l’envoi, et le téléchargement disparaît. `error` affiche le nom, « Non envoyé » et `error-text` dans la couleur d’erreur. La commande « Réessayer » (`retry`) apparaît près du retrait. Sous le palier de conteneur g2, seule l’icône reste visible avec le nom accessible « Réessayer &lt;nom&gt; » et l’infobulle « Réessayer » (C260). |
| `value` | nombre | — | de 0 à 100 | Progression de l’envoi en pourcentage, limitée à l’intervalle de 0 à 100. En l’absence de valeur, la barre est indéterminée. |
| `error-text` | chaîne de caractères | vide | — | Motif de l’échec après « Non envoyé : » lorsque state vaut error. |
| `download-label` | chaîne de caractères | — | — | Par défaut, libellé dans la langue de la page avec le nom du fichier, par exemple « Télécharger Rapport.pdf ». |
| `remove-label` | chaîne de caractères | — | — | Par défaut, libellé dans la langue de la page avec le nom du fichier : « Retirer Rapport.pdf » ou, pour un fichier enregistré, « Supprimer Rapport.pdf » (C51, C149 (8)). |
| `compact` | oui/non | non | — | Affiche uniquement la vignette (image ou extension) à la hauteur d’une ligne, pour une cellule de tableau. |
| `aria-label` | chaîne de caractères | vide | — | Par défaut, libellé dans la langue de la page, « Fichier » en français. |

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
| `getValue()` | objet | Renvoie l’identifiant actuel du fichier et sa valeur d’affichage. |
| `setOpen()` | objet | Les actions restent visibles quelle que soit la valeur. |
| `toggleOpen()` | objet | Les actions restent visibles quelle que soit la valeur. |
| `onDownload()` | objet | Abonne un gestionnaire à l’événement de téléchargement. |
| `onRemove()` | objet | Abonne un gestionnaire à l’événement de retrait. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | Un clic sur « Réessayer » pour un fichier en erreur demande à l’application de relancer l’envoi et de mettre state à jour. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-file-preview>`, contrat `smart.file-preview`, version `1.5.6` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. Au clavier : `Tab`, `Enter` et `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-preview` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-preview` |

## Voir aussi

- [Aperçu de fichier](/fr/components/content/file-preview/) — même ligne avec les classes CSS.
- [Envoi de fichiers](/fr/smart/forms/file-upload/) — sélection et envoi de fichiers.
