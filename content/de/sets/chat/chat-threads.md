---
title: "Gesprächsliste"
description: "Gespräche nach Tagen gruppiert und mit den neuesten zuerst, mit geöffnetem Gespräch, Umbenennen, Archiv und Nachladen."
---

# Gesprächsliste

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

Die Gesprächsliste zeigt Unterhaltungen mit Assistenten oder anderen Personen, die neuesten zuerst. Sie gruppiert sie nach dem Datum der letzten Änderung, kennzeichnet das offene Gespräch und bietet Umbenennen und Archivieren direkt in der Liste an. Sobald das Ende sichtbar ist, fordert sie die nächste Seite an. Die Anwendung liefert die Gespräche. Platzieren Sie die Liste in der Seitenspalte des Chats.

**Komponente aus dem Paket `chat`.** Sie gehört zu [SIMAI Chat](/de/sets/chat/)
(`simai/ui-chat`, npm `@simai-studio/chat)) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Beispiel und Referenz verwenden die Paketausgabe
dieser Website. Das Kennzeichen oben zeigt die Komponentenversion. Alle
Komponentenversionen stehen unter [Paketausgabe](/de/sets/chat/#paketausgabe).

## Beispiel

:::example {id="smart-components/thread-list/overview" label="Gespräche nach Tagen, zweites Gespräch geöffnet"}
:::

## Markup

Im Markup steht der Tag. Das Skript übergibt die Liste mit `setThreads()`.

- Ein Gespräch ist `{id, title, updated_at, archived, caption, unread, avatar}`. `caption` ist die Zeile unter dem Titel, etwa der Gesprächspartner oder die letzte Nachricht. `unread` enthält die Zahl der ungelesenen Nachrichten. `avatar` ist `{image_url, text}`.
- `selected` nennt das geöffnete Gespräch. Nach `sf-chat-threads-open` öffnet die Anwendung das Gespräch und setzt `selected`.
- Der Slot `footer` befindet sich unterhalb der Liste.

## Varianten

### Ohne Gruppen

`group-by="none"` zeigt eine gemeinsame Liste ohne „Heute“, „Gestern“
oder „Früher“. Das eignet sich für Gespräche zwischen Personen, wenn
die letzte Nachricht wichtig ist. `no-archive` blendet das Archiv aus,
`no-create` die Schaltfläche für ein neues Gespräch und `no-manage`
die Zeilenaktionen.

:::example {id="smart-components/thread-list/ungrouped" label="Gemeinsame Gesprächsliste ohne Archiv"}
:::

## Zustände

### Laden

Während die erste Seite lädt, zeigt `setLoading(true)` den
Listenplatzhalter und markiert die Liste als beschäftigt.

:::example {id="smart-components/thread-list/state-loading" label="Erste Seite wird geladen"}
:::

### Leer

Bei einer leeren Liste meldet die Komponente, dass es noch keine
Gespräche gibt, und bietet an, eines zu beginnen.

:::example {id="smart-components/thread-list/state-empty" label="Noch keine Gespräche"}
:::

## Verwendung

### Daten und Ereignisse

`setThreads()`, `appendThreads()`, `upsert()` und `removeThread()`
ändern die Liste. `setStatus()` zeigt statt der Liste einen Text,
zum Beispiel einen Fehler. Aktionen werden als Ereignisse gemeldet:

- `sf-chat-threads-open` — `{id}`. Ein Gespräch wurde zum Öffnen gewählt.
- `sf-chat-threads-create` — ein neues Gespräch wurde angefordert.
- `sf-chat-threads-rename` — `{id, title}`. Ein Gespräch wurde direkt in der Liste umbenannt.
- `sf-chat-threads-archive` und `sf-chat-threads-restore` — `{ids, id}`.
- `sf-chat-threads-apply` — `{action, id}`. Eine eigene Aktion der Anwendung aus `actions` wurde gewählt.
- `sf-chat-threads-load-more` — das Listenende wurde bei `has-more` sichtbar. Wenn die Seite nicht geladen werden konnte, rufen Sie `moreFailed()` auf.
- `sf-chat-threads-toggle` — `{archived}`. Wechsel in das Archiv oder zurück.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Avatar der Zeile

Bei `avatar` bestimmt `shape` die Form: `circle` ist Standard für eine
Person, `square` eignet sich für Gruppen und Kanäle. `icon` ist ein
Symbolname aus Framework und ersetzt Initialen etwa für einen Kanal,
Agenten oder Bot. Ein Bild in `image-url` hat Vorrang. Ohne `avatar`
entfällt die Avatarspalte. Damit bleibt bei einer Liste mit reinen
KI-Gesprächen keine Lücke. `sf-avatar` mit `hue="auto"` weist
den Initialen anhand des Gesprächstitels eine dezente, beständige
[Farbe](/de/smart/content/avatar/#farbe-der-initialen) zu.
`activity` (`running`, `waiting`, `done`, `stopped`, `failed`)
kennzeichnet den Arbeitsstatus des Gesprächs in einem kleinen
`sf-badge`. Sein Text ist der barrierefreie Name.
Ein angeheftetes Gespräch (`pinned: true`) steht unter „Angeheftet“
(`pinned`) oben und trägt den dezenten Hinweis „Angeheftet“
(`pinned-text`). Mit `group-by="none"` stehen angeheftete Gespräche
am Listenanfang. Die Anwendung bietet Anheften und Lösen über
`actions` an, etwa `{id: "pin", text: "Anheften"}`. Sie empfängt
`sf-chat-threads-apply` und gibt den Datensatz mit dem geänderten
`pinned` zurück.
Die Liste hält die zur Anzeige passenden Gespräche: mit `archived`
nur archivierte, sonst die übrigen. Beim Umbenennen werden Titel auf
120 Zeichen begrenzt.

## Barrierefreiheit

- Die Navigation hat einen Tabstopp. `↑`, `↓`, `Home` und `End` wechseln das fokussierte Gespräch. `Enter` und `Space` öffnen es.
- Das geöffnete Gespräch hat `aria-current="page"`.
- `F2` aktiviert die Umbenennung. `Enter` speichert, `Escape` bricht ab. `Shift+F10` oder die Menütaste öffnet die Zeilenaktionen.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente in `chat-1b76c55e12c8`
für Framework `ui-22467e65a6a9`. Er wird mit der Paketausgabe aktualisiert.
Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-threads>` |
| Zweck | Gespräche nach Tagen, neueste zuerst, mit markiertem geöffnetem Gespräch, Umbenennen, Archiv und Zeilenaktionen über das Framework-Menü. Die Liste hat einen Tabstopp und lädt am sichtbaren Ende nach. |
| Vertrag | `smart.chat-threads`, Version `2.0.5` |
| Paket | `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Platzhalter vor dem Laden | Der Server setzt `data-sf-skeleton="rows"`. Beim Warten auf Daten zeigt die Komponente ihren eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `has-more` — `boolean`, Standard `false`. Eine weitere Seite ist verfügbar. Die Liste fordert sie am sichtbaren Ende an.
- `archived` — `boolean`, Standard `false`. Archivansicht mit Rückweg und „Wiederherstellen“ statt „Archivieren“. Die Aktion für ein neues Gespräch entfällt.
- `no-create` — `boolean`, Standard `false`. Blendet „Neues Gespräch“ aus.
- `no-manage` — `boolean`, Standard `false`. Blendet Zeilenaktionen aus, einschließlich Menü und F2.
- `no-archive` — `boolean`, Standard `false`. Blendet den Wechsel ins Archiv und die Zeilenaktion „Archivieren“ aus.
- `group-by` — `string`, Standard `day`, Werte `day` und `none`. `day` gruppiert in der Zeitzone der Person nach `updated-at`, wie bei `sf-list`: heute, gestern, Wochentag oder Datum. `none` zeigt eine gemeinsame Liste.
- `label` — `string`. Barrierefreier Name der Navigation. Leer verwendet „Gespräche“ oder „Archiv“ in der Seitensprache.
- `loading` — `boolean`, Standard `false`. Platzhalter beim Laden der ersten Seite.
- `status` — `string`, standardmäßig leer. Zeigt einen Text statt der Liste, etwa einen Fehler. Leer entfernt ihn.
- `selected` — `string`, standardmäßig leer. ID des geöffneten Gesprächs. Eine Auswahl meldet `open {id}`. Die Anwendung setzt die ID zurück.
- `threads` — `array` aus `object`, Standard `[]`.
- `create-commands` — `array` aus `object`, Standard `[]`. Befehle in der Kopfleiste anstelle von „Neues Gespräch“: `[{id, text, icon?}]`. Ein gewählter Befehl meldet `create {kind: id}`. Bei leerer Liste bleibt nur „Neues Gespräch“. `no-create` und die Archivansicht blenden auch diese Befehle aus.
- `actions` — `array`, Standard `[]`.

### Methoden

- `setThreads(args: object|list)` — gibt `object` zurück. Ersetzt die Liste und behält nur Gespräche der aktuellen Ansicht, archiviert oder nicht archiviert.
- `appendThreads(args: object|list)` — gibt `object` zurück. Hängt eine weitere Seite an. Bereits vorhandene Gespräche werden nicht wiederholt.
- `upsert(args: object)` — gibt `object` zurück. Fügt ein neues oder geändertes Gespräch an der Position seines Datums ein.
- `removeThread(args: object|string)` — gibt `object` zurück. Entfernt ein Gespräch aus der Liste.
- `moreFailed()` — gibt `object` zurück. Meldet, dass die nächste Seite nicht geladen werden konnte. Beim erneuten Erreichen des Listenendes wird sie erneut angefordert.
- `rename(args: object|string)` — gibt `object` zurück. Startet wie F2 das direkte Umbenennen.
- `openMenu(args: object|string)` — gibt `object` zurück. Öffnet Zeilenaktionen wie „⋯“ oder Umschalt+F10.
- `setLoading(loading: boolean)` — gibt `null` zurück. Zeigt beim Laden der ersten Seite den Platzhalter und markiert die Liste als beschäftigt.
- `setStatus(message: string)` — gibt `null` zurück. Ersetzt die Liste durch einen Text, etwa einen Fehler. Leer entfernt den Text.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-chat-threads-create` — `detail`: `{ kind?: string }`. „Neues Gespräch“ oder ein Befehl wurde betätigt. `kind` ist die ID des Befehls.
- `sf-chat-threads-open` — `detail`: `{ id: any }`. Öffnen eines Gesprächs angefordert. Die Anwendung setzt `selected`.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. Ein Gespräch wurde direkt umbenannt. Der neue Titel erscheint sofort. Kann die Anwendung ihn nicht speichern, stellt sie den früheren Titel mit `upsert` wieder her.
- `sf-chat-threads-archive` — `detail`: `{ ids?: array, id: any }`. Archivieren angefordert: `{ids, id}`. `id` bleibt für Listener der Version 1.0 erhalten.
- `sf-chat-threads-restore` — `detail`: `{ ids?: array, id: any }`. Wiederherstellen angefordert: `{ids, id}`.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. Zeilenaktion der Anwendung: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. Das Ende ist bei `has-more` sichtbar: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`. Wechsel ins Archiv oder zurück.

### Barrierefreiheit

- Rolle: Navigation (`navigation`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`.
- Fokus: Die Liste hat einen Tabstopp mit wanderndem `tabindex` auf der zuletzt fokussierten, sonst der geöffneten oder der ersten Zeile. Die geöffnete Zeile hat `aria-current=page`, mittlere Schriftstärke und im Kontrastfarbenmodus eine Systemmarkierung. F2 erlaubt das Umbenennen. Enter oder das Verlassen des Feldes speichert, Escape bricht ab und wirkt nicht auf die umgebende Oberfläche. Der Fokus kehrt zur Zeile zurück. Umschalt+F10 oder die Menütaste öffnet die Aktionen. „⋯“ ist kein eigener Tabstopp.

### Minimales Markup

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Quelle

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
