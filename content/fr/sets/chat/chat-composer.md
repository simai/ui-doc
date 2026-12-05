---
title: "Zone de saisie du chat"
description: "Saisissez un message et joignez des fichiers. Entrée envoie le message. Un compteur suit sa longueur et chaque pièce jointe indique sa progression ou son erreur."
---

# Zone de saisie du chat

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

Le champ de saisie permet d’écrire une question et de joindre des fichiers. Il s’étend jusqu’à huit lignes. Appuyez sur Entrée pour envoyer le message et sur Maj+Entrée pour insérer un saut de ligne. Le composant vérifie les fichiers et communique la sélection. L’application les téléverse et décide lesquels accepter. Utilisez ce champ pour composer une interface de discussion. La fenêtre de discussion l’inclut déjà.

**Composant du kit `chat`.** Il est distribué avec [SIMAI Chat](/fr/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`), séparément de SIMAI Framework, sous licence [Pro](/fr/sets/licence/). L’exemple et la référence utilisent la version du kit chargée sur ce site. Le badge indique la version du composant dans ce kit. Les versions de tous les composants figurent dans [Chat](/fr/sets/chat/#version-du-kit).

## Exemple

:::example {id="smart-components/chat-composer/overview" label="Champ vide avec pièces jointes"}
:::

## Balisage

La balise fixe les limites avec `maxlength`, `attachments`, `accept`, `max-files` et `max-bytes`. L’hôte transmet le texte et les pièces jointes au moyen de propriétés.

- `placeholder` affiche une indication lorsque le champ est vide. `maxlength` limite la longueur du texte.
- `attachments` autorise les pièces jointes. `accept` énumère les extensions séparées par une virgule. `max-files` limite le nombre de fichiers et `max-bytes` leur taille.
- `value` contient le texte du champ. L’attribut fournit le texte initial. La propriété permet de lire ou de modifier le texte comme lors d’une saisie.
- `files` contient les pièces jointes au format `[{id, localId, name, bytes, progress, error}]`. Pendant l’envoi, `progress` varie de 0 à 1. `error` contient le motif d’un refus du serveur.

## Variantes

### Fichiers

Ajoutez des fichiers avec le bouton, par glisser-déposer ou par collage. Le champ vérifie l’extension avec `accept`, la taille avec `max-bytes` et le nombre avec `max-files`, en tenant compte des fichiers déjà joints. Les refus apparaissent sous le champ. L’événement `attach` contient les fichiers acceptés. Chaque pièce jointe affiche son nom, sa taille, sa progression, un éventuel motif de refus sur une seconde ligne et un bouton de retrait.

:::example {id="smart-components/chat-composer/files" label="Fichier prêt, en cours d’envoi et refusé"}
:::

## États

### En attente de réponse

Pendant l’attente, `busy` remplace « Envoyer » par « Interrompre l’attente ». Même si le champ contient du texte, Entrée n’envoie rien. Une indication sous le champ en donne la raison. Interrompre l’attente rend le focus au champ.

:::example {id="smart-components/chat-composer/busy" label="Réponse en cours de rédaction"}
:::

### Saisie désactivée

`disabled` désactive la saisie, par exemple en attendant le consentement de l’utilisateur. L’envoi est aussi désactivé lorsque le champ est vide, qu’un fichier est en cours de transfert ou que le texte dépasse `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="Champ désactivé"}
:::

## Utilisation

### Connexion

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Envoyer et vider le champ

L’hôte gère les transferts et appelle `clear()` après acceptation du message pour vider le champ. L’action `setFiles(files)` a le même effet que la propriété `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Contrat.pdf', bytes: 48213}];
```

Dans l’exemple, l’hôte simule un envoi après une courte pause, affiche le message au-dessus du champ et appelle `clear()`. Il simule de même le transfert des pièces jointes et renvoie leur état.

:::example {id="smart-components/chat-composer/send" label="Envoyer et vider le champ" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Compteur de caractères

Lorsque la saisie dépasse 80 % de `maxlength`, un compteur apparaît sous le champ. Au-delà de la limite, la bordure et le compteur deviennent rouges et l’envoi est désactivé.

### Apparence

Variables disponibles : `--sf-chat-composer-background-color`, `--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color` et `--sf-chat-composer-height`. Les pièces jointes utilisent les classes de la famille `sf-chat-attachment…`.

## Accessibilité

- La racine est `form`. Le champ porte le nom « Message ». Le compteur lui fournit sa description. La région dynamique annonce le franchissement du seuil sans lire chaque frappe.
- Les refus de fichiers et les erreurs du serveur sur les pièces jointes utilisent `role="alert"`. L’indication sous le champ est une région dynamique polie.
- Le contour du champ indique le focus lors de la navigation au clavier. Sur écran tactile, les boutons mesurent 44 px et l’indication relative à Entrée est masquée.
- Pendant la composition avec une méthode de saisie (IME), Entrée n’envoie pas le message.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `chat`, version `chat-1b76c55e12c8`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-chat-composer>` |
| Objectif / Destination / But | Champ pour saisir une question et joindre des fichiers. Entrée envoie, Maj+Entrée insère une nouvelle ligne et la composition IME reste ininterrompue. Pendant la réponse, le bouton permet d’interrompre l’attente. L’application gère le transfert des fichiers et renvoie leurs états via `files`. |
| Contrat | `smart.chat-composer`, version `1.3.1` |
| Distribution | paquet `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |

### Attributs

- `template` – `string`, par défaut `default`, valeurs : `default`. Nom du modèle d’affichage ; `default` – intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `placeholder` — `string`. À défaut de texte, le champ affiche son indication « Posez une question ».
- `maxlength` — `integer`, valeur par défaut : `4000`. Minimum : 1. `bootstrap.limits.message_chars`.
- `max-files` — `integer`, valeur par défaut : `5`. Minimum : 1.
- `max-bytes` — `integer`, valeur par défaut : `0`. Minimum : 0. Zéro désactive le contrôle de la taille.
- `accept` — `string`, vide par défaut. Extensions séparées par des virgules, par exemple `.pdf,.docx`.
- `attachments` — `boolean`, valeur par défaut : `false`. Autorise l’ajout de pièces jointes.
- `busy` — `boolean`, valeur par défaut : `false`. Pendant la réponse, remplace « Envoyer » par « Interrompre l’attente ».
- `queue` — `boolean`, valeur par défaut : `false`. Pendant la réponse, l’application peut mettre en attente un nouveau message contenant uniquement du texte. Un message avec des pièces jointes doit toujours attendre la fin de la réponse.
- `disabled` — `boolean`, valeur par défaut : `false`. Désactive la saisie, par exemple en attendant le consentement.
- `no-stop` — `boolean`, valeur par défaut : `false`. Masque le bouton d’arrêt pendant le traitement pour les applications qui proposent cette commande ailleurs.
- `value` — `string`, vide par défaut. Texte du brouillon. L’attribut fournit le texte initial. La propriété lit ou modifie la valeur et redimensionne le champ comme lors de la saisie.
- `files` — `array` de `object`, valeur par défaut : `[]`. Pièces jointes fournies par l’application via la propriété, l’action `set-files` ou un bloc JSON.

### Méthodes

- `setFiles(args: object)` renvoie `object`. Définit les pièces jointes comme la propriété `files` (action `set-files`).
- `clear()` renvoie `object`. Efface le champ et l’avertissement (action `clear`).
- `focus(options?: object)` renvoie `null`. Transfère le focus de l’élément de base au champ.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-chat-composer-submit` — `detail` : `{ text: string, attachmentIds: array }`. Envoie le texte sans espaces en début ou fin et les identifiants des fichiers prêts. Pendant la réponse, seuls les messages texte sont acceptés avec queue. Annuler l’événement conserve la notification.
- `sf-chat-composer-stop` ne contient aucune donnée. L’utilisateur a choisi d’interrompre l’attente.
- `sf-chat-composer-attach` — `detail` : `{ files: array, rejected: array }`. Fichiers proposés par le bouton, par glisser-déposer ou par collage. Chaque refus indique son motif : type, taille ou quantité.
- `sf-chat-composer-detach` — `detail` : `{ id: any, name?: string }`. L’utilisateur a demandé le retrait d’une pièce jointe.
- `sf-chat-composer-retry` — `detail` : `{ id: any, name?: string }`. L’utilisateur a choisi « Réessayer » sur une pièce jointe en échec. L’hôte renvoie le fichier. `id` contient le `id` de la pièce jointe ou, à défaut, son `localId`.

### Accessibilité

- Rôle : formulaire (`form`).
- Nom accessible : interne.
- Clés : `Enter`, `Shift+Enter`, `Tab`.
- Le champ « Message » est décrit par le compteur, visible au-delà de 80 % de la longueur maximale. La région dynamique polie annonce uniquement le franchissement du seuil. Les refus de fichiers sont annoncés avec role=alert. Pendant l’attente, Entrée explique pourquoi le message reste dans le champ. Avec queue, elle annonce qu’il sera envoyé après la réponse. « Interrompre l’attente » rend le focus au champ.

### Balisage minimal

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## Voir aussi

- [Message de chat](/fr/sets/chat/chat-message/) affiche un message du fil.
- [Fenêtre de chat](/fr/sets/chat/chat-window/) présente la fenêtre complète reliée au port de l’hôte.
- [Fil de messages](/fr/smart/content/list-feed/) accueille les messages de la conversation.
