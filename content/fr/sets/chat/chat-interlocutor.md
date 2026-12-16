---
title: "Choix de l’interlocuteur"
description: "Le bouton affiche le nom de l’interlocuteur. Sélectionner un autre interlocuteur dans son menu ouvre une nouvelle conversation."
---

# Choix de l’interlocuteur

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Le sélecteur indique avec qui la discussion est en cours et permet de choisir un autre interlocuteur. L’application fournit la liste et le sélecteur lui communique le choix. Chaque discussion correspond à un seul interlocuteur. En choisir un autre revient à demander à l’application d’ouvrir une nouvelle discussion. Placez le sélecteur au-dessus du fil si plusieurs interlocuteurs sont possibles.

**Composant du kit `chat`.** Il est distribué avec [SIMAI Chat](/fr/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`), séparément de SIMAI Framework, sous licence [Pro](/fr/sets/licence/). L’exemple et la référence utilisent la version du kit chargée sur ce site. Le badge indique la version du composant dans ce kit. Les versions de tous les composants figurent dans [Chat](/fr/sets/chat/#version-du-kit).

## Exemple

:::example {id="smart-components/chat-interlocutor/overview" label="Assistants personnels et bases de connaissances"}
:::

## Balisage

La balise `<sf-chat-interlocutor value="…">` indique l’interlocuteur actuel. L’hôte transmet la liste via la propriété `options`. Le serveur peut aussi intégrer les paramètres dans un bloc JSON à l’intérieur de l’élément (voir [Sélectionner un interlocuteur et ouvrir une conversation](#sélectionner-un-interlocuteur-et-ouvrir-une-conversation)).

- `options` contient les interlocuteurs au format `[{id, title, kind?}]`. `kind: "knowledge"` désigne un assistant de base de connaissances. `title` est du texte brut.
- `value` contient l’identifiant de l’interlocuteur actuel. L’hôte pilote cette valeur et la définit lorsque la nouvelle conversation est prête.

## Variantes

### Assistants et bases de connaissances

Les assistants personnels apparaissent en premier. Si les deux catégories existent, les assistants des bases de connaissances apparaissent sous leur propre titre. À partir de huit interlocuteurs, le menu propose une recherche.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menu avec deux groupes"}
:::

## États

### Un seul interlocuteur

Avec un seul interlocuteur, le bouton affiche un nom et reste inactif. La flèche, `aria-haspopup` et `aria-expanded` disparaissent. L’action `open` indique le motif du refus dans `single`.

:::example {id="smart-components/chat-interlocutor/single" label="Interlocuteur unique"}
:::

## Utilisation

### Sélectionner un interlocuteur et ouvrir une conversation

Sélectionner à nouveau l’interlocuteur courant ne déclenche aucun événement. Après `sf-chat-interlocutor-select`, l’hôte commence une conversation et définit `value`.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "Mon assistant."},
                 {"id": "shop", "title": "Soutien au magasin", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

Si le serveur ne fournit plus l’interlocuteur de la conversation, le composant affiche « Assistant ». L’action `setOptions(options)` correspond à la propriété `options`, et `open()` correspond à un clic.

### Apparence

Variables disponibles : `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius` et `--sf-chat-interlocutor-height`.

## Accessibilité

- Dès son affichage, le bouton porte `aria-haspopup="menu"` et `aria-expanded`. Son nom est « Assistant : … ». Une description masquée précise que la sélection commencera une nouvelle conversation.
- Les options sont des boutons radio et la sélection actuelle est cochée. Le menu [Menu contextuel](/fr/smart/navigation/context-menu/) gère les flèches, Début, Fin et la recherche par lettre. Échap rend le focus au bouton.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `chat`, version `chat-1b76c55e12c8`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-chat-interlocutor>` |
| Objectif / Destination / But | Menu contextuel des interlocuteurs fournis par le serveur. L’interlocuteur courant est coché. Un changement est signalé à l’application, qui ouvre une nouvelle conversation. Avec un seul interlocuteur, seul le nom est affiché. |
| Contrat | `smart.chat-interlocutor`, version `1.0.9` |
| Distribution | paquet `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |

### Attributs

- `template` – `string`, par défaut `default`, valeurs : `default`. Nom du modèle d’affichage ; `default` – intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `value` — `string`, vide par défaut. Interlocuteur actuel. La sélection d’un autre interlocuteur émet `select {id}`. L’application met la valeur à jour lorsque la nouvelle conversation est prête.
- `options` — `array` de `object`, valeur par défaut : `[]`. Interlocuteurs (`bootstrap.interlocutors`) fournis par la propriété ou un bloc JSON. À partir de huit interlocuteurs, le menu propose une recherche.

### Méthodes

- `setOptions(args: object)` renvoie `object`. Définit les interlocuteurs comme la propriété `options` (action `set-options`). `kind: knowledge` apparaît sous son propre titre. À partir de huit entrées, la recherche est disponible.
- `open()` renvoie `object`. Ouvre le menu comme un clic. Avec moins de deux interlocuteurs, renvoie le refus `single`.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-chat-interlocutor-select` — `detail` : `{ id: any }`. L’utilisateur a sélectionné un autre interlocuteur.

### Accessibilité

- Rôle : bouton (`button`).
- Nom accessible : interne.
- Clés : `Tab`, `Enter`, `Space`.
- Dès son affichage, le bouton porte `aria-haspopup=menu` et `aria-expanded=false`, le nom « Assistant : … » et une description masquée expliquant le changement. Le menu `sf-menu-context` de SIMAI Framework propose des boutons radio, indique la sélection et gère le clavier. Avec un seul interlocuteur, le bouton reste inactif et n’a ni `aria-haspopup`, ni `aria-expanded`, ni description.

### Balisage minimal

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## Voir aussi

- [Fenêtre de chat](/fr/sets/chat/chat-window/) contient le sélecteur d’interlocuteur.
- [Liste des conversations](/fr/sets/chat/chat-threads/) répertorie les conversations de l’utilisateur.
- [Menu contextuel](/fr/smart/navigation/context-menu/) ouvre le menu contenant les interlocuteurs.
