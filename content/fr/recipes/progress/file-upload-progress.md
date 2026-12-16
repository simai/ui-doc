---
title: "Suivi du téléversement de fichiers"
description: "Suivez le téléversement de chaque fichier, réessayez les transferts en échec et regroupez les lots importants dans un panneau de suivi."
---

# Suivi du téléversement de fichiers

Des documents et des photos peuvent être associés à une actualité, à la rubrique Fichiers, à un message de chat ou à un courriel. Montrez la progression de chaque fichier et expliquez l’échec sur la ligne concernée. Pour un lot important, regroupez le suivi dans un panneau qui laisse l’utilisateur poursuivre son travail.

## Exemple

Choisissez un scénario ou ajoutez vos propres fichiers pour simuler un téléchargement. Les lots avec plus de dix fichiers ou une durée estimée sur 30 secondes se déplacent dans un panneau d’angle.

:::example {id="recipes/file-upload-progress/overview" label="Documents relatifs à l’actualité" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Joindre des fichiers à un enregistrement, un courriel ou un message | Cette recette |
| Jusqu’à dix fichiers et un temps de téléchargement sous 30 secondes | Les lignes sur le terrain, chacune avec ses propres progrès |
| Plus de dix fichiers ou un temps de téléchargement sur 30 secondes | Effacer les lignes dans un seul panneau d’angle |
| Une image pour un enregistrement | Champ à image unique |
| Importer avec le traitement côté serveur, comme un tableur ou une archive de site | Recept [Opération de longue durée](/fr/recipes/progress/long-job/) |
| Téléchargement non prévu, comme la synchronisation | Barre d’état ou centre de notification |

## États

:::example {id="recipes/file-upload-progress/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, conservez Choisissez les fichiers disponibles sans glisser-déposer. Le panneau d’angle devient un panneau presque complet en bas. Ouvrez l’exemple plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/file-upload-progress/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Dans une interface admin, utilisez `data-sf-density="compact"` sur la racine de l’écran pour réduire la zone de téléchargement, les lignes et les barres de progression d’une seule étape.

:::example {id="recipes/file-upload-progress/density" label="Densité" preview=sandbox}
:::

## Libellés

| Situation actuelle | Présentation conseillée | Éviter |
|:---|:---|:---|
| Type non pris en charge | « estimate.zip: Ce type de fichier n’est pas pris en charge. Choisissez PDF, DOCX, XLSX, JPG ou PNG. » | « Type de fichier invalide » |
| Fichier trop grand | « vidéo.mov: 340 Mo dépasse la limite de 20 Mo. » | « To grand fichier » |
| Interruption du téléchargement | « Connection perdue à 62% » · Réessayer | Erreur de téléchargement (ERR_NETWORK) |
| Résultat du lot | « 46 des 48 fichiers téléchargés. Deux fichiers n’ont pas été téléchargés. » · Reessayer | « Complété avec des erreurs » |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Zone de dépôt et formats acceptés | [Téléversement de fichiers](/fr/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| Ligne de fichier avec icône de type, nom, taille et progression | [Téléversement de fichiers](/fr/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| Affichez un rejet sous le champ. Pour un téléchargement raté, montrez la raison et Reessayer dans sa ligne. | [Téléversement de fichiers](/fr/smart/forms/file-upload/) | `sf-file-upload-rejected` événement, `state: 'error'`, `errorMessage`, `retryText` |
| Panneau d’angle avec « N sur M », temps restant, Annuler et Minimiser | [Opération de longue durée](/fr/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable`, `minimizable`. La page choisit le placement du coin. |
| Quand passer au coin | Page | Plus de 10 fichiers ou une estimation sur 30 secondes |
| Pièce jointe dans un message avec un anneau de progression à côté de son nom | [Anneau de progression](/fr/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| Message court « Files loaded » après la fin du lot | [`SF.notify`](/fr/guide/functions/actions/notify/) | `status: 'success'`. Si certains téléchargements échouent, gardez le résultat dans le panneau jusqu’à ce qu’il soit rejeté. |

## Accessibilité

- La zone de dépôt est un bouton de sélection de fichier marqué avec les formats acceptés. Entrez et espacez ouvrez le sélectionneur de fichiers.
- Annoncez le nom, la taille et la progression de chaque fichier ensemble. Exposez la progression comme une barre de progression avec une valeur.
- Donnez à chaque ligne échouée son propre message d’erreur. Inclure le nom du fichier dans le nom accessible du bouton Retry.
- Gardez la focalisation en place lorsque le panneau d’angle apparaît. Annoncez la fin, par exemple « 48 fichiers téléchargés ».
- Ordre du clavier : zone de dépôt → lignes de fichiers (Supprimer, Reessayer) → panneau d’angle (Minimiser, Annuler).

## Bonnes pratiques

- **Expliquez l’échec sur la ligne du fichier.** Placez « Réessayer » à côté de « banniere.jpg : connexion interrompue à 62 % » au lieu d’afficher une erreur générale de téléversement.
- **Laissez l’utilisateur poursuivre son travail.** Au-delà de dix fichiers ou de trente secondes, utilisez un seul panneau dans un coin au lieu d’encombrer le formulaire de dizaines de lignes.
- **Confirmez brièvement la réussite et conservez les erreurs.** « Fichiers téléversés » disparaît automatiquement. Un bilan contenant des erreurs reste visible jusqu’à sa fermeture.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Suivi du téléversement de fichiers », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-file-upload multiple avec formats, accept et max-size. Dans items[], représentez chaque fichier par {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Réessayer'}.
2. Le téléversement est assuré par la page ou le serveur. Sur la ligne d’un fichier en échec, indiquez la cause, par exemple « Connexion interrompue à 62 % ». Relancez le transfert à réception de sf-file-upload-retry.
3. Au-delà de 10 fichiers ou d’un délai estimé à plus de 30 secondes, masquez les lignes et regroupez le lot dans un panneau d’angle avec sf-progress-run look="notice", total, value, remaining, cancelable et minimizable. En cas d’échec partiel, utilisez run-state="partial", result-text, errors et retryable.
4. En cas de réussite, appelez SF.notify({status: 'success', title: 'Fichiers téléversés'}).
5. Pour une pièce jointe à un message, placez sf-progress-ring size="1/3" à côté du nom du fichier. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Choisissez des fichiers" text="ou déposez-les ici"
  formats="PDF, DOCX, XLSX, JPG ou PNG, jusqu’à 20 Mo" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Télécharger une photo" unit="Fichiers" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'Les fichiers ont été téléchargés.'}));
</script>
```

## Cas d’utilisation

- Larena enregistre et la section Dossiers.
- Messages de chat SIMAI Pro, avec un anneau de progression à côté de la pièce jointe.
- Pièces jointes pour courriel.

## Points à retenir

La page décide quand faire tomber les lignes de fichiers dans un panneau d’angle, comme indiqué dans l’exemple. Le champ de fichier lui-même ne gère pas cette transition.

## Voir aussi

- [Téléversement de fichiers](/fr/smart/forms/file-upload/) composant
- [Opération de longue durée](/fr/recipes/progress/long-job/) pour les importations et autres travaux côté serveur.
- [Premier affichage d’une page](/fr/recipes/progress/first-paint/)
