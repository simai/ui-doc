---
title: "Boîte de dialogue modale"
description: "Présentez une tâche précise dans un dialogue au-dessus de la page et rendez le focus au déclencheur après fermeture."
profile: reference
---

# Boîte de dialogue modale

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.2]{variant=outline scheme=on-surface size=1/2}

Une boîte de dialogue modale présente une confirmation, un court formulaire ou des détails. Tant qu’elle est ouverte, la page derrière elle est inaccessible et le focus reste à l’intérieur. À la fermeture, il revient au déclencheur. L’application fournit les données et définit les actions. Prévoyez une page dédiée pour une procédure longue et autonome.

[Boîte de dialogue modale](/fr/components/overlays-media/modal/) donne le même résultat en classes CSS. Le script du composant construit le dialogue à partir des paramètres, sans élément `<sf-modal>`.

## Exemple

:::example {id="components/modal/smart-overview" label="Résultat"}
:::

## Balisage

Donnez au dialogue un `modal-id`, un titre et le contenu des emplacements. Le bouton peut alors l’ouvrir sans script supplémentaire :

```html
<button type="button" data-sf-modal-open="confirm">Supprimer</button>
<sf-modal modal-id="confirm" heading="Supprimer le projet?" size="question">
  <p slot="content">Le projet sera supprimé définitivement.</p>
  <button slot="footer" type="button" data-sf-modal-close>Annuler</button>
</sf-modal>
```

Pour relier le déclencheur au dialogue, donnez à `data-sf-modal-open` la valeur du `modal-id` du dialogue. Les boutons internes ciblent cette instance avec `data-sf-modal-close`. Fournissez le contenu dans `header`, `content` et `footer`, ou le titre par défaut dans `heading`. Dans le pied, placez d’abord la réponse principale, puis les autres, et « Annuler » en dernier. Une action distincte, comme imprimer ou supprimer une fiche, reçoit `data-apart` et passe à l’autre extrémité. Sur téléphone, les deux réponses se partagent la largeur, la principale en premier. `--sf-modal-footer-gap` définit leur écart (`--sf-space-1/3` par défaut). Un utilitaire dans `footer-class` est prioritaire.

## Variantes

### Position

`position` • valeur par défaut : `center` • [référence](#attributs)

Centrez le dialogue (`center`) ou placez-le près du haut (`top`). [Volet latéral](/fr/smart/overlays/drawer/) gère les panneaux coulissant d’un côté ou depuis le bas.

:::example {id="components/modal/smart-positions" label="Au centre ou en haut"}
:::

### Taille

`size` • valeur par défaut : `form` • [référence](#attributs)

Nommez la taille selon le contenu : `question` pour une question, `form` pour un formulaire court de cinq à sept champs maximum, `wide` pour un tableau, une comparaison ou un texte long, `full` pour le plein écran. `width` remplace la largeur du palier. Sous `form` sur téléphone, le dialogue centré s’ouvre en bas sur toute la largeur. `wide` et les formulaires de plus de trois champs occupent tout l’écran.

:::example {id="components/modal/smart-sizes" label="Dialogues question, form et wide"}
:::

### Fond

`overlay-preset="default"` conserve un fond assombri stable. `focus` y ajoute du flou. Réservez `fullscreen` aux tâches qui nécessitent vraiment toute la fenêtre.

:::example {id="components/modal/smart-overlay" label="Résultat"}
:::

### Dialogue dans la page

`display="inline"` laisse la surface dans le flux de la page, sans couche distincte ni blocage de la page. Ce mode ne capture pas le focus et ne le déplace pas à la fermeture.

Le dialogue intégré est visible immédiatement, même sans `open`. `close()` le masque, `open()` le réaffiche et `toggle()` bascule entre ces états. Son bouton de fermeture le masque également. L’exemple ci-dessous omet `open`.

:::example {id="components/modal/smart-inline" label="Résultat"}
:::

## États

### Replié

`minimizable` ajoute une action de réduction. Le dialogue réduit reste une instance ouverte, mais sa surface interactive est masquée. Un bouton externe avec `data-sf-modal-show` permet de le restaurer puisque son contenu reste inaccessible pendant la réduction.

:::example {id="components/modal/smart-minimized" label="Résultat"}
:::

## Comportement

### Fermeture

Par défaut, `Escape`, un clic sur le fond et le bouton de fermeture ferment le dialogue. `dismissible="false"` désactive ces commandes lorsqu’une réponse est obligatoire. Gardez alors des actions explicites. Si plusieurs dialogues sont ouverts, seul celui du dessus gère `Escape`, `Tab` et le blocage de la page.

### Source du contenu

`mode="inline"` utilise normalement le contenu de ses emplacements. `mode="ajax"` accepte dans `src` une adresse ou un sélecteur de la page. `mode="iframe"` crée un document distinct. Un sélecteur local n’implique aucune requête réseau. Pendant le chargement, un [indicateur de chargement](/fr/smart/feedback/spinner/) de taille 3 précède un message dans la langue de la page. La zone `role="status"` porte ce message dans `aria-label` pour que le lecteur d’écran annonce l’attente. Il apparaît aussi lorsque le dialogue s’ouvre pendant un préchargement (`preload`).

En cas d’échec, le dialogue affiche l’erreur de la requête ou, à défaut, un message de chargement impossible. Pour un document intégré, le message concerne la page intégrée. Ces libellés suivent [la langue de la page](/fr/guide/size-and-type/language/) ; le produit enregistre sa propre langue avec `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Résultat"}
:::

Dans `<sf-modal>`, le balisage sans `slot` devient aussi du contenu du dialogue, après celui de l’emplacement `content`. Le comportement est le même que pour `sf-drawer` : `<sf-modal modal-id="about" heading="À propos du projet"><p>…</p></sf-modal>` affiche le paragraphe à l’intérieur.

Pour une source distante, l’application fixe les autorisations, la politique CSP, la gestion des erreurs et les sources de confiance. Le document intégré forme un seul arrêt `Tab`. Le dialogue conserve son bouton de fermeture et ne lit pas le document d’une autre origine.

### Copies du contenu des emplacements

À la connexion, `<sf-modal>` prélève les éléments avec `slot` et le contenu sans emplacement, puis en affiche des copies. Un dialogue superposé les rend dans un conteneur `[data-sf-modal-portal]` à la fin de `body`. Un dialogue intégré les rend dans son propre élément. Un nouveau rendu peut remplacer ces copies. Une référence obtenue avant le rendu pointe donc vers un nœud détaché et son gestionnaire `addEventListener` ne recevra pas les événements de la copie.

Utilisez la délégation : écoutez `submit` ou `click` sur `document` et vérifiez `event.target`. Si vous avez besoin du nœud affiché, recherchez-le après `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Résultat"}
:::

Pour valider les champs, écoutez `focusout` et `submit` sur `document` et récupérez le champ depuis l’événement. `SF.Input.setState` modifie la copie effectivement affichée. Après `close()` dans le gestionnaire, le focus revient au déclencheur.

### Validation d’un formulaire dans le dialogue

:::example {id="smart-components/modal/validation" label="Résultat"}
:::

### Personnaliser la surface

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` et `height` règlent des parties indépendantes du dialogue. Personnalisez sa présentation avec `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` et `footer-class`. Utilisez les jetons SIMAI Framework pour ses dimensions. La surface reprend le rayon des grands blocs `--sf-radius--surface` ; les boutons de fermeture et de réduction ont leur propre rayon compact.

### Dialogue dans un bloc

Par défaut, le dialogue se place à la fin de `body` et couvre la fenêtre. Si `<sf-modal>` se trouve dans un élément portant `data-sf-overlay-container`, le fond et la surface restent à l’intérieur de ce bloc. Celui-ci reçoit `contain: layout` et le défilement de la page reste libre. Cette présentation convient à un éditeur et aux exemples de formulaire, de source ou de validation de cette page. Le même attribut limite aussi [Volet latéral](/fr/smart/overlays/drawer/#panneau-à-l-intérieur-d-un-bloc).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Exemple">…</sf-modal>
</div>
```

La page définit la hauteur du bloc, qui détermine celle du dialogue local.

### Méthodes et événements

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` et `reloadContent()` pilotent la même instance. `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` et `sf-modal-expand` sont annulables. `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` et `sf-modal-expanded` ne suivent qu’une transition acceptée et terminée. `sf-modal-content-upload` et `sf-modal-content-uploaded` signalent le chargement du contenu.

Les événements remontent jusqu’à `document`, comme ceux de `sf-drawer`. `event.detail.modalId` identifie l’émetteur ; `modal:ready` et `modal:update` signalent le rendu. `onBeforeOpen()`, `onAfterOpen()` et les autres aides, ainsi que les gestionnaires fournis à `SF.create`, ne reçoivent que les événements de leur dialogue. Un gestionnaire DOM sur un dialogue parent reçoit aussi les événements imbriqués ; vérifiez `event.detail.modalId`. Le deuxième argument des aides accepte les options `addEventListener` : `modal.onAfterClose(handler, {once: true})` écoute la prochaine fermeture de cette instance, puis se désabonne.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'Supprimer le projet?',
  html: '<p slot="content">Le projet et ses fichiers seront supprimés définitivement.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Accessibilité

- Donnez au dialogue un nom accessible : utilisez le titre visible `heading` ou `aria-label`.
- Le dialogue ouvert est un `dialog` avec `aria-modal="true"`. Quand la surface reçoit le focus, `Tab` et `Shift+Tab` restent à l’intérieur et la page est inaccessible. La fermeture par bouton, `Escape` ou `close()` rend le focus au déclencheur. À partir de la surface, `Tab` atteint le premier champ du formulaire. Le réglage de focus initial est détaillé dans la référence.
- `Escape` ferme le dialogue supérieur sauf si `dismissible="false"` ou `close-on-esc="false"` le désactive. En présence d’un panneau flottant (`sf-popover`), `Escape` ferme d’abord celui-ci. Une pression sur `Escape` ferme uniquement la couche la plus profonde (calendrier, liste ou aide) et laisse le dialogue ouvert. Avec `dismissible="false"`, fournissez des actions visibles pour terminer la tâche.
- Les boutons de fermeture et de réduction ont des noms accessibles dans la langue de la page.
- Un dialogue intégré (`display="inline"`) est une région `region` qui laisse le focus sortir.
- Pour un bouton ouvrant le dialogue via `data-sf-modal-open`, SIMAI Framework laisse `aria-haspopup`, `aria-expanded` et `aria-controls` au balisage de la page. Ajoutez les attributs adaptés sur le bouton, par exemple `aria-haspopup="dialog"`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `modal-id` | chaîne de caractères | vide | — | `id` identifie le dialogue pour les boutons avec `data-sf-modal-close` et `data-sf-modal-hide`. À défaut, utilise le `id` de l’élément ou un nom basé sur sa position dans la page. |
| `heading` | chaîne de caractères | — | — | Titre dans l’en-tête standard. |
| `text` | chaîne de caractères | vide | — | Texte simple du corps lorsqu’aucun contenu n’est fourni. |
| `autoload` | oui/non | non | — | Ouvre le dialogue une seule fois sans animation initiale. |
| `minimizable` | oui/non | non | — | Affiche le bouton de réduction dans l’en-tête. Restaurez le dialogue depuis l’extérieur avec `minimize()` ou `minimized`. |
| `hide-modifier` | chaîne de caractères | vide | — | Classes du bouton de réduction. |
| `overlay` | oui/non | oui | — | Affiche le fond assombri derrière le dialogue superposé. |
| `show-header` | oui/non | oui | — | Affiche l’en-tête avec le titre ou le contenu de son emplacement. |
| `show-close` | oui/non | oui | — | Affiche le bouton de fermeture dans l’en-tête lorsque la fermeture est autorisée. |
| `show-footer` | oui/non | oui | — | Affiche l’emplacement du pied de dialogue. |
| `close-on-esc` | oui/non | oui | — | Échap ferme le dialogue supérieur lorsque la fermeture est autorisée. |
| `close-on-overlay` | oui/non | oui | — | Un clic sur le fond ferme le dialogue supérieur lorsque la fermeture est autorisée. |
| `initial-focus` | chaîne de caractères | `auto` | `auto`, `safe`, `first`, `panel` | Focus initial (C25, C39). `auto` privilégie le `[autofocus]` de la page, puis la réponse sûre « Annuler » pour une question avec une action destructive ou sf-confirm, puis le premier champ d’un formulaire (C159 (9)), puis la surface. `safe` choisit la réponse sûre si elle existe ; `first` choisit le premier élément du contenu en excluant la fermeture de l’en-tête ; `panel` choisit la surface. |
| `preserve-scroll-gap` | oui/non | oui | — | Pendant le blocage de la page, ajoute la largeur de la barre de défilement à la marge de fin pour éviter un décalage. `false` laisse la marge inchangée. |
| `position` | chaîne de caractères | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | `center` et `top` positionnent le dialogue. Les positions latérales `inline-start` et `inline-end`, leurs bords physiques `left` et `right` et le volet inférieur relèvent de sf-drawer (C157 (1)). Ces anciens noms restent interprétés jusqu’au 1er janvier 2027 et sont signalés dans `SF.deprecations`. Le résultat est un panneau coulissant avec sa propre largeur (`1`). |
| `size` | chaîne de caractères | `form` | `form`, `question`, `wide`, `full`, `auto` | Largeur nommée (C159 (1) ; C39 pour une question). `form` (par défaut) vaut 36rem, ou 32rem en densité compacte, pour un formulaire court de cinq à sept champs maximum. `question` vaut 28rem (26rem en mode compact) : titre, corps et pied sont alignés, avec fermeture en coin et réponses au début. `wide` vaut 48rem (44rem en mode compact) pour la lecture, les tableaux et les comparaisons. `full` occupe tout l’écran. `auto` est l’ancien nom du palier par défaut. Sous `sm` (32rem), un dialogue centré devient un volet inférieur pleine largeur laissant un pas libre en hauteur, et les réponses se partagent la ligne. `wide`, `full` et les formulaires de plus de trois champs occupent tout l’écran (C159 (2)). `width` a priorité. Un panneau latéral (`position` `inline-*`) conserve sa propre largeur, gérée par sf-drawer. |
| `mode` | chaîne de caractères | `inline` | `inline`, `ajax`, `iframe` | Source du contenu : `inline` pour le contenu de l’élément, `ajax` pour le contenu chargé depuis `src` (adresse ou sélecteur `#id`), `iframe` pour `src` intégré dans un cadre. |
| `display` | chaîne de caractères | `modal` | `modal`, `inline` | `modal` superpose le dialogue à la page. `inline` crée une région intégrée visible sans `open`. |
| `src` | chaîne de caractères | vide | — | Pour `ajax`, indique une adresse ou le `#id` du nœud à copier. Pour `iframe`, indique l’adresse du document intégré. |
| `preload` | oui/non | oui | — | Charge `src` avant l’ouverture ; `false` attend la première ouverture. |
| `fullscreen` | oui/non | non | — | Le dialogue occupe toute la fenêtre. |
| `width` | chaîne de caractères | vide | — | Largeur CSS de la surface. Définit `--sf-modal-width`. |
| `height` | chaîne de caractères | vide | — | Hauteur CSS de la surface. Définit `--sf-modal-height`. |
| `backdrop-blur` | chaîne de caractères | vide | — | Ajoute un flou derrière le fond assombri. L’attribut vide ou `true` utilise l’intensité `blur-type`. Vous pouvez aussi définir `none`, `small`, `medium` ou `large`. |
| `blur-type` | chaîne de caractères | `medium` | `none`, `small`, `medium`, `large` | Intensité utilisée par `backdrop-blur`. |
| `overlay-preset` | chaîne de caractères | `default` | `default`, `focus` | Fond sous le dialogue : default utilise le fond noir partagé à 64 %, focus y ajoute un léger flou. |
| `overlay-class` | chaîne de caractères | vide | — | Classes de l’arrière-plan, appliquées après les classes standard. |
| `close-class` | chaîne de caractères | vide | — | Classes du bouton de fermeture. |
| `surface-class` | chaîne de caractères | vide | — | Classes de la surface du dialogue. |
| `surface-padding` | chaîne de caractères | vide | — | Marge intérieure de la surface exprimée comme longueur CSS (`--sf-modal-surface-padding`). |
| `panel-class` | chaîne de caractères | vide | — | Classes du panneau contenant les parties du dialogue. |
| `header-class` | chaîne de caractères | vide | — | Classes de l’en-tête. |
| `body-class` | chaîne de caractères | vide | — | Classes de la zone défilante du corps. |
| `content-class` | chaîne de caractères | vide | — | Classes du conteneur du contenu de l’emplacement. |
| `footer-class` | chaîne de caractères | vide | — | Classes du pied. Par défaut, les boutons y sont groupés en fin de ligne avec un petit espacement ; vos classes ont priorité. |
| `unsaved` | oui/non | non | — | Signale des modifications non enregistrées. La saisie dans les champs active aussi cet indicateur. La demande `sf-modal-close` le fournit dans `detail.unsaved`. Si le gestionnaire accepte la demande, un dialogue avec des champs demande confirmation avant la fermeture par Échap, la croix, « Annuler » ou un clic extérieur (C159 (6)). La première réponse destructive abandonne les modifications et ferme le dialogue. La réponse secondaire, qui reçoit le focus, permet de poursuivre les modifications. L’action principale, une réponse déjà acceptée et `close()` par script n’affichent pas cette confirmation. |
| `dismissible` | oui/non | oui | — | `false` empêche la fermeture par Échap, le fond ou la croix. `close()` et les boutons de la page peuvent encore fermer le dialogue. |
| `open` | oui/non | non | — | — |
| `minimized` | oui/non | non | — | — |
| `aria-label` | chaîne de caractères | vide | — | — |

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
| `open(args?: object\|boolean)` | objet | Ouvre ou affiche au premier plan après sf-modal-open (annulable), puis émet sf-modal-opened. Renvoie l’élément. |
| `close(args?: object)` | objet | Ferme après sf-modal-close (annulable), puis émet sf-modal-closed et rend le focus. Renvoie l’élément. |
| `minimize()` | objet | Exécute minimize. |
| `expand()` | objet | Exécute expand. |
| `toggle()` | objet | Appelle close() si le panneau est ouvert, sinon open(). Renvoie l’élément. |
| `reloadContent()` | objet | Réinitialise le contenu distant et le recharge. |
| `confirm(args?: object)` | objet | Exécute confirm. |
| `getSlotHtml(name: string)` | chaîne de caractères | Renvoie le HTML du contenu capturé. |
| `hide()` | objet | Réduit le dialogue superposé après sf-modal-minimize (annulable) et émet sf-modal-minimized. Sans effet en mode intégré. Renvoie l’élément. |
| `show()` | objet | Restaure le dialogue réduit après sf-modal-expand (annulable) et émet sf-modal-expanded. Renvoie l’élément. |
| `setSrc(src: string)` | objet | Définit src, interrompt le chargement en cours et recharge la source. |
| `getModalRoot()` | objet ou valeur vide | Renvoie l’élément rendu sf-modal, ou null avant son rendu. |
| `onKeyDown(event: KeyboardEvent)` | vide | Gestionnaire keydown installé par le composant sur le document. Échap ferme le dialogue supérieur si close-on-esc l’autorise. Tab reste dans le dialogue. L’application n’appelle pas directement ce gestionnaire. |
| `resetRemoteContent()` | vide | Efface le HTML distant chargé. |
| `clearPortal()` | vide | Démonte le rendu et retire la racine créée par le dialogue. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-open` sur cette instance. Renvoie l’élément. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-opened` sur cette instance. Renvoie l’élément. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-close` sur cette instance. Renvoie l’élément. |
| `onAfterClose(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-closed` sur cette instance. Renvoie l’élément. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-minimize` sur cette instance. Renvoie l’élément. |
| `onAfterHide(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-minimized` sur cette instance. Renvoie l’élément. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-expand` sur cette instance. Renvoie l’élément. |
| `onAfterShow(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-modal-expanded` sur cette instance. Renvoie l’élément. |
| `onModalReady(handler: function, options?: object\|boolean)` | objet | Si le dialogue est déjà rendu, appelle immédiatement le gestionnaire avec modal:ready. Sinon, l’abonne au prochain modal:ready de cette instance. Renvoie l’élément. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `modal:update` sur cette instance. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Premier rendu du dialogue. L’événement remonte et traverse les limites Shadow DOM ; sf-modal identifie le dialogue. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Nouveau rendu après le premier. L’événement remonte et traverse les limites Shadow DOM ; sf-modal identifie le dialogue. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-modal>`, contrat `smart.modal`, version `1.11.2` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un dialogue. Donnez-lui un libellé ou `aria-label`. Commandes clavier : `Tab`, `Shift+Tab` et `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/modal` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-modal` |

## Voir aussi

- [Volet latéral](/fr/smart/overlays/drawer/) gère les composants coulissant depuis un bord de l’écran.
- [Panneau contextuel](/fr/smart/overlays/popover/) fournit un petit panneau près d’un bouton.
- [Dialogue en classes CSS](/fr/components/overlays-media/modal/) reproduit le dialogue sans élément `<sf-modal>`.
- Recettes : [« Sélection de lignes et actions groupées »](/fr/recipes/remove/bulk-actions/), [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/), [« Supprimer »](/fr/recipes/remove/delete/)
