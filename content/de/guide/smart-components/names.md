---
title: "Namen und gemeinsamer Wortschatz"
description: "Regeln für Namen, Familien und Präfixe von Smart-Komponenten. Gemeinsame Verben, Ereignisse und Aliasse für frühere Namen."
---

# Namen und gemeinsamer Wortschatz

Für Komponenten- und Ereignisnamen gelten gemeinsame Regeln. Verben, Schlüssel und Bezeichnungen für Daten stammen aus dem gemeinsamen Wörterbuch `simai.smart-vocabulary` in Version 1.1.5. So trägt dieselbe Aktion in allen Komponenten denselben Namen. Studio und Host-Anschlüsse verwenden dieselben Bezeichnungen.

## Was der Tagname bezeichnet

- Der Tag geht vom Allgemeinen zum Besonderen: `sf-[Satz]-<Familie>[-<Variante>]`. **Familie – im Anfang**, dann der Variante: `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, `sf-view-table`.
- **Familie** – welche Detailangabe ist dies: `button`, `input`, `menu`, `header`, `view`, `slider`. Der Hauptmitglied der Familie trägt einen der Name der Familie: `sf-button`, `sf-input`, `sf-menu`, `sf-view`. Die anderen verwenden eine Variante: `sf-button`, `sf-button-icon`, `sf-button-copy`, `sf-button-close`.
- Der **Set** steht vorne, nur wenn der Komponente nur innerhalb ihres Sets existiert: `sf-admin-menu`, `sf-chat-threads`, `sf-chat-composer`. Der allgemeine Teil des Set-Namens trägt keine Bedeutung.
- Eine Detail ohne Verbindung – eine Familie aus einem einzigen Wort: `sf-modal`, `sf-tabs`. Details, die sich nur in der Rolle unterscheiden (z. B. Krümel, Schritte, Seiten) – gehören zu verschiedenen Familien und nicht zu einer einzigen.
- Ansicht einer Bauteil – seine Einstellungen, nicht ein neuer Name: die Tabelle, die anders aussieht, bleibt `sf-view-table`.
- Nach der Präfix – nicht mehr drei Wörter.

## Was nicht in den Namen gehört

| Es ist nicht möglich | Warum | Dafür |
| :--- | :--- | :--- |
| Layout oder Anordnung: compact, horizontal, dark, big | Dies sind die Einstellungen und Vorlagen | `sf-admin-menu` mit `compact`, nicht `sf-admin-menu-compact` |
| Ort oder Produkt: `larena`, `bitrix`, `simai`, Namen der Screens | Komponente wechselt zwischen Bildschirmen und Produkten | Name gemäß Zweckbestimmung |
| `--`, `__`, `.` | So werden in der klassischen Annotation Modifikatoren und Elemente (`.sf-menu--compact`) angegeben. | ein Wort mit Bindestrich |
| Version | Die Version befindet sich im Manifest. | Feld `version` |

## Familie, Präfix und Register

- Der Manifest nennt die Familie des Komponenten: `"family": "menu"`. Katalog, Dokumentation und Studio werden nach der Familie gruppiert, weshalb alle Menüs gemeinsam angezeigt werden, unabhängig davon, wie sie benannt sind.
- **Eine Prüfungsabteilung `sf-`** – für das SIMAI Framework und alle [Komponentensätze](/de/sets/) SIMAI.
- **Ein einziger Besitzer hat eine Familie.** Der Pass der Sammlung listet die Familien auf, die ihm gehören (`admin`, `chat`, `mail`, `view`…); der allgemeine Register lässt eine Familie nicht, die von zwei Sammlungen angegeben wurde, und ein Name, der bereits belegt ist. Weitere Informationen finden Sie unter [Namen in Sammlungen](/de/sets/names/).
- **Allgemein – im SIMAI Framework.** Ein Bauteil, das mehreren Sets nützlich ist, wird aus dem Set im SIMAI Framework entfernt und wird zu einem allgemeinen Smart-Komponente; das Set nimmt die Screens aus diesem Bauteil.
- Komponent, der das Produkt erstellt hat, wird in die Sammlung oder in das SIMAI Framework mit dem Namen `sf-` verschoben und speichert das alte als Pseudonym mit Datum: `sf-chat-composer` im UI Chat und wurde in die Sammlung `chat` verschoben.
- Der Partner- oder Projektpaket nimmt seine Prüfziffer, nie `sf-` – siehe [Partner- und Projektpakete](/de/guide/smart-components/packages/).
- Wörter für Produkt, Ort und Art, die nicht in den Namen enthalten sind, werden aus der Liste `naming-words.json` übernommen, die mit dem Standard geliefert wird.
- Innerhalb einer Sammlung werden Teile **Rollen** genannt (`search`, `list`, `source`). Die Namen der Rollen bestehen nur innerhalb der Sammlung und schneiden sich nicht mit Tags.

## Rollen in der Datensatzansicht

Bildschirm der Einträge – Abschnitt der Larena-Admin-Interface, Chat-Fenster, Postfach – wird aus diesen Rollen zusammengesetzt; das Produkt nimmt die benötigten mit.

| Rolle | Was tut? | Wo ist derzeit der Stand? |
| :--- | :--- | :--- |
| `source` | fragt den Host über den Port `collection`, `query`, `filters`, `sort` und `page` nach Daten; verwendet ausschließlich den neuesten Antwort (`concurrency: latest`); berechnet den Zustand der Daten; meldet übermitteltes Daten ohne Anfrage und über die Datenströme als Tatsachen. | Ports für die Darstellung von Daten und Eigenschaften, Chat-Port |
| `search` | Textlicher Anfrage | Suche nach Tabelle und Admin-Menü |
| `filter` | Vorschriften für Einträge | Tabelle-Filter |
| `list` | Zeigt Einträge an; öffnet einen, wählt mehrere aus | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Seite, Seitengröße, Band massenhafter Aktionen | `sf-pagination` |
| `feed` | Bande, neueste unten, früh nach der Anfrage | `sf-list-feed` |
| `record` | Zeigt und steuert ein Eintrag an | `sf-view-properties` |
| `actions` | Befehle für die ausgewählte oder die Aufnahme | Toolleiste, Aktionen der Zeile |
| `composer` | fügt eine neue Aufzeichnung hinzu | Eingabefeld UI Chat |
| `confirm` | fragt vor der Änderung, antwortet mit dem Fingerabdruck | `sf-confirm-change` |
| `navigation` | wo der Mensch; Übergang zwischen Abschnitten | `sf-admin-menu` |

## Schlüssel der Datensatzansicht

| Schlüssel | Typ | Das Wort | Ein gewöhnlicher Besitzer |
| :--- | :--- | :--- | :--- |
| `query` | string | Suchtext | search |
| `filters` | object | Filter | filter |
| `sort` | Liste `[{key, direction}]`, `direction` — `asc` oder `desc`; der Hauptspalte kommt zuerst | Reihenfolge | Liste; Änderung durch den Benutzer – Bitte, Reihenfolge wird vom Host geschrieben |
| `sort-hint` | object | Tip der Reihenfolge | source |
| `page` | Zahl, von 1 | Seite | Seitennummerierung; der neue Anfrage verschiebt die Seite nicht – sie bringt sie auf die erste Seite gemäß der Regel `data.query`; die Navigation zur Fortsetzung liest den Datensatzschlüssel `cursor` |
| `page-size` | number | Einträge pro Seite | pagination |
| `items` | list | Einträge | source |
| `total` | Zahl oder null | Anzahl der Einträge | source |
| `total-exact` | boolean | genaues Zahlwert | source |
| `has-more` | boolean | es gibt noch etwas weiteres | source |
| `state` | state | Zustand | source |
| `capabilities` | list | Möglichkeiten | Quelle; das Steuerelement wird nur dann angezeigt, wenn der Host die Möglichkeit bestätigt hat |
| `selected` | string | Code der Aufzeichnung | list |
| `selection` | list of string | Datensatzkodierungen | list |
| `record` | object | Eintrag | source |
| `address` | string | Adresse | source |
| `saved-view` | `{id, layer, target}` | gespeicherter Ansichtstyp | Liste; Schichten `package`, `shared`, `personal`; Name `view` reserviert durch Standard |
| `settings` | `{layer, …}` | Einstellungen | list |
| `draft` | object | Entwurf | composer oder record |
| `unread` | number | nicht gelesen | source |
| `caption` | string | Unterschrift | source |
| `message` | string | Nachricht des Servers | source |
| `reason` | string | Ursache | source |

Schlüssel einer Eintragung – auf der Seite [Einträge: Zeilen und Knoten](/de/guide/smart-components/entries/).

## Ereignisnamen

- Anfrage: `<Tag>-<Verb>`; Fakt: `<Tag>-<Verb>ed`. Im Namen – **Komponententag**: `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, `sf-view-properties-saved`. Wenn der Tag umbenannt wird, werden auch die zugehörigen Ereignisse mit umbenannt, und die alten Ereignisnamen erscheinen zeitgleich mit dem alten Tag. Der Partnerpaketkomponente wird ihr Tag eingefügt: `acme-map-pick`.
- Der Manifest deklariert das Ereignis im Infinitiv (`close`, `saved`), während der DOM-Name das Build-Verhalten ausgibt.
- Die Fakten des Flusses behalten ihre Namen: `chunk` – Fakt, obwohl es keine abgeschlossene Form ist (`sf-message-log-chunk`).
- Die Rollennamen (`list`, `record`) befinden sich im Manifest und in der Studio-Umgebung und kommen nie im Namen des DOM-Events vor: Der Host muss den Komponenten durch Suchen nach Code finden.
- KeinSuffix `-intent` und Doppelpunkte.
- Das Ereignis, das eine Kante mehreren Komponenten bringt, wird nach der Kante benannt: `sf-field-reset` von `tag` bis `detail`.
- Facts für Komponenten, die über den Host-Port kommunizieren, sind nicht erforderlich: der Host liefert die Antwort. Fakten werden nur dort gesendet, wo der Skript der Seite sie benötigt.

## Verben

Die Aktion ist eine **Anfrage** („entfernen“). Der Fakt, dass sie ausgeführt wurde, enthält das Ergebnis und ist in der Präsensform (`deleted`, `saved`). Die Komponente wird die Anfrage übermittelt; die Ausführung erfolgt vom Quellsystem oder vom Host.

| Die Verben | Inhalt | Das Wort | Der Port-Zielwert |
| :--- | :--- | :--- | :--- |
| `open` | `{id}` | öffnen | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | ganze Ziele anzeigen | `list.open`; ohne Port – nach `address` |
| `close` | `{reason, unsaved}`, abweichend verworfen | Schließen | — |
| `cancel` | – oder `{id}` für den Strom | abbrechen | — ; in der Leiste — `close {reason: cancelled}`; im Datenstrom — Bitte an den Host, das Schreiben einzustellen (`reply-cancel` des Chatports) |
| `toggle` | `{id?}` | Schalten Sie um | — |
| `expand` | `{id}` | ausführen | `tree.expand` |
| `select` | `{ids}` | wählen | — |
| `refresh` | — | Aktualisieren | `query.change` |
| `count` | — | berechnen | `query.count` |
| `load-more` | `{direction: after oder before, parent?}` | weitere Einträge anzeigen | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | speichern | `record.mutate {action_id: edit}`, `group.save`, `record.save` und andere |
| `delete` | `{ids, revisions}` | entfernen | `record.mutate {action_id: delete}`, `record.delete` und andere |
| `targets` | `{id}` | Wohin kann man verschieben? | `node.targets` |
| `create` | `{kind?, parent?}` | erstellen | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Neu benennen | `conversation.rename` |
| `archive` | `{ids}` | in die Archive | `conversation.archive` |
| `restore` | `{ids}` | zurückgeben | `conversation.archive` (deaktivieren) |
| `move` | `{ids, parent, before, revisions}` | verschieben | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection oder filter, ids?, revisions?}` | anwenden | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Zurücksetzen | — |
| `query` | `{query}` — voller Anfrage: Filter, Suche, Sortierung, Seite | Den Anfrage ändern | `query.change` |
| `navigate` | `{id, href}` | wechseln | Navigation `admin-navigation-port` |
| `download` | `{id}` | herunterladen | Herunterladen der Datei |
| `rejected` (Fakt) | `{files, reason}` | abgelehnt | — ; Komponent ablehnt Datei vor Speicherung |
| `submit` | `{values, client-key}` | senden | `message.send` |
| `retry` | `{key}` | wiederholen | `message.retry`, `file.retry` |
| `read` | `{id}` | gelesen | `message.read` |
| `rate` | `{id, value, reason?}` | beurteilen | `message.rate` |
| `attach` | `{files}` | beifügen | Laden der Datei |
| `detach` | `{id oder key}` | entkoppeln | Löschen einer Datei |
| `answer` | `{accepted, digest?}` | antworten | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Aufzeichnung beenden | — ; Antwort des Hosts auf Änderung der Eintrag |
| `minimize` | — | zusammenfalten | — |
| `reset` am Feld | `{tag, value, inherited-value, name}`, Ereignis `sf-field-reset`, abgelehnt | Die Zuweisung an das erbtrennbare zurücksetzen | — |

`refresh` liest neu, während `retry` eine Änderung mit dem gleichen Schlüssel wiederholt. Die Verben, die die Hostdaten ändern, sowie die Bedeutung dieser Änderungen, sind auf der Seite [Daten vom Server](/de/guide/smart-components/data/#änderungen-und-konflikte) beschrieben.

Faktoren des Datenflusses – `begun` (gestartet), `chunk` (Teil), `completed` (abgeschlossen), `failed` (fehlgeschlagen), `cancelled` (abgebrochen) – sind allgemein für die Antwort des KI-Systems, die Dateiübertragung und die lange Aufgabe gültig; ihre Reihenfolge wird auf der gleichen Seite im Abschnitt [Flüsse](/de/guide/smart-components/data/#datenströme) dargestellt.

## Komponentenspezifische Verben

Ein Komponente kann ein Ereignis mit einem Verb außerhalb des Wörterbuchs deklarieren, falls keines der Verben im Wörterbuch diese Bedeutung hat. Das Verb wird im Manifest mit seinem Wort deklariert, und die Prüfung lehnt ein Synonym eines Wörterbuchsverbs ab. Tatsache – in der Vergangenheitsform (`-ed`), Bitte – als unverändertes Verb. Kopien der Zeichnungsstufen (`ready`, `update`) als Ereignisse der Schnittstelle sind nicht.

| Altes Name | Neier Name |
| :--- | :--- |
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (Ende des Stroms), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | verlassen ohne Ersatz |
| `sf-admin-menu-intent` | `sf-admin-menu-<Verb>` von `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — nach dem Feld-Eingabetag |

Der Chat hat seine eigenen Worte, nicht aus dem allgemeinen Wörterbuch: `check`, `stop` und das Feld für die Aufzeichnung `wait`. Sie folgen dem Port `simai.chat-port` 1.0.0: `stop {conversation, id?}` bedeutet „Warten beenden“, und `wait` nimmt `delayed`, `stopped`, `network` oder `none` auf.

## Begriffe für Daten

Portierbare Felder und Parameter werden durch Begriffe des Glossars signiert und die Studio paart sie anhand dieser Begriffe:

Text, Suchtext, Zahl, Anzahl Einträge, genaue Anzahl, ja/nein, Datum, Wert, Eintragscode, Eintragscodes, Eintrag, Einträge, Status, Seite, Reihenfolge, Hinweis zur Reihenfolge, Filter, Art, Einstellungen, Funktionen, Adresse, Nachricht, Nachrichten, Servernachricht, Ursache, Gespräch, Gespräche, Datei, Dateien, Benutzer, Entwurf, Schlüssel des Eintrags, Version, Absenden, gelöscht, nicht gelesen, Unterschrift, Elterneintrag, Ort, enthält eingefügte Elemente, ausgeklappt, gibt es weitere, aktiviert, Name im Formular, erbt Wert, wird vererbt, was geändert wurde, nicht verfügbar, nur Lesen, Feldfehler, aktueller Eintrag, ausgewählt, erlaubte Aktionen, kann geändert werden, Ebene, Pfad, Fortsetzung, Abschluss des Eintrags, Schließenursache, nicht gespeichert, Antwort des Benutzers, gespeicherter Ansichtmodus, Wortcode, Richtung, Einträge pro Seite

## Aliasse für frühere Namen

**Tags.** Welle an der Namesänderungen der Tags im November 2026 (`sf-table` → `sf-view-table`, `sf-datepicker` → `sf-input-date` und andere) – in der Tabelle auf der Seite [Aktualisierung](/de/guide/connection/updating/). Der alte Tag bleibt bis **2027-01-01** und schreibt in die Konsole, durch welchen Tag er ersetzt werden soll.

**Stichworte.** In den Dateien der Sprache und in `SF.language.register()` werden Stichworte mit Bindestrich geschrieben: `pages-label`, `show-more-text`. `sf-pagination` akzeptiert bis zum **2026-12-01** die alten Stichworte im camelCase-Format (`pagesLabel`); anderen Komponenten wird der alte Stichwortformat beibehalten.

**Schatten.** Schatten werden nach der Position (`shadow-raised`, `--sf-shadow-overlay`) benannt, nicht nach der Nummer; alte Namen gelten bis **2027-01-01** – die Tabelle „alter Name → Position“ befindet sich auf der Seite [Aktualisierung](/de/guide/connection/updating/#neue-namen-für-schatten).

**Ereignisse und Schlüssel** der ersten Welle (Oktober 2026):

Wenn die Familie von Komponenten auf diese Namen umsteht, funktioniert jedes alte Name als Pseudonym mit Datum. Die Schicht sendet zuerst das neue Name, dann die alten, jeweils mit einem `detail` und einer Abmeldung, und speichert für jedes `since` und `remove_after`; ab diesem Datum wird der alte Name als `expired` betrachtet.

| Was | Wert |
| :--- | :--- |
| Ganzes Umbenennen | 72: 52 gelöst, 10 bereits im SIMAI Framework, 8 standen in keinem Plan und wurden im Wörterbuch gelöst, 2 werden ohne Ersatz entfernt |
| Der gleiche `detail` | 61; noch 8 fügen Felder hinzu, 3 teilen ein altes Feld in mehrere auf |
| Abgelehnter | 12; alte und neues Name teilen eine Storno |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01: mindestens 30 Tage, Reinigung am ersten Tag des Monats |

Die alten Host-Namen hören auf ui-admin, bx-simai.main, bx-simai.property und Larena – insgesamt sechzehn Namen; die Hosts werden vor dem Ablauf des Pseudonymes gewarnt. `populated` bleibt als Pseudonym `ready`.

Bei Schlüsseln und Fakten gibt es ebenfalls Alias-Formen mit Datumsangaben (`since` 2026-10-27, `remove_after` 2026-12-01). Quelle und Tabelle lesen beide Formen, während der Manifest nur die neuen deklariert.

| Alte Formular | Neu |
| :--- | :--- |
| Schlüssel `view` | `saved-view` |
| Aufzeichnung der Anweisung `{field, dir}` | `{key, direction}` |
| `page` Objekt `{number, size}` | die Zahlen `page` und `page-size` |
| `page` Objekt `{cursor}` | Schlüssel der Eintrag `cursor` |
| Fakt des Flusses `started` | `begun` |

Die Namen, die keine Screen-Action-Verben sind, bleiben außerhalb des Wörterbuchs: `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change`, `sf-notification`. Für zukünftige Nutzung sind reserviert: Textsatz, Anwesenheit, Lesemarkierung durch eine andere Partei und Reaktion. Der Fortschritt einer langen Aufgabe ist `chunk {id, done, total}` ihres Flusses, und der Name `progress` wird nicht verwendet.

**Größen des Spinners in Pixeln.** Die Attribute `width`, `height`, `stroke-width` und `dot-radius` bei `<sf-spinner>` und `data-width`, `data-height`, `data-stroke-width`, `data-dot-radius` beim klassischen Spinner (und die Konstruktorparameter `width`, `height`, `strokeWidth`, `dotRadius`) werden bis zum 01.12.2026 gelesen: Ein Spinner, der diese Parameter enthält, wird in Pixeln gerendert und fällt in `SF.deprecations.list()`. Stellen Sie stattdessen eine Stufe ein: `size` oder die Klasse `sf-loader--size-…`.

**Namensauflistung außerhalb von Manifesten.** Der Methode `setHostPort` bei `<sf-admin-menu>` – Pseudonym `connectPort`; die Anfrage `sf-host-port-request`, auf die die Seite über den Port reagiert, und das Feld `base_revision` anstelle von `baseRevision` in den Ereignissen der Menüeinstellungen werden bis zum 01.12.2026 empfangen. Der Attribut `data-sf-drawer-container` wird bis zum 01.12.2026 als `data-sf-overlay-container` interpretiert (Protokollaufzeichnung `attribute-overlay-container`).

**Abzugsbaustein.** `<sf-theme-generator>` ist bis **2027-01-01** aktiv; an seiner Stelle steht [Farbbereich](/de/smart/forms/color/#firmenfarbe) `<sf-input-color variant="brand">` auf der Seite „Ausstattung“ und `variant="theme"` in der Seitenleiste. Das Ereignis `change` des Farbbereichs trägt die gleichen `theme`, `variables` und `css`, wie das Ereignis des Generators. Der Generator selbst besitzt die Ereignisse `sf-theme-generator-change` und `sf-theme-change` mit den alten Namen `change`, während `sf-theme-generator-apply` und `sf-theme-apply` die alten Namen `sf-theme-generator-committed` haben; sie treten ab 2026-12-01 auf.

### Nachrichtenverlauf `sf-message-log`

`<sf-message-log>` aus dem Paket `pro` ist der frühere Name der [Nachrichtenliste](/de/smart/content/list-feed/) `<sf-list-feed>`. Jeder frühere Name wird bis zum 1. Januar 2027 unterstützt und in `SF.deprecations` erfasst. Beim ersten `<sf-message-log>` auf der Seite erscheint einmalig ein Hinweis in der Konsole.

| Früherer Name | Bandname |
| :--- | :--- |
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; in `context` anstelle von `log` — `feed` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | Konfiguration `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

Jedes Ereignis der Liste wird mit dem alten Namen und dem gleichen `detail` abgelegt; ein `preventDefault()` widerruft beide. Bis zum 01.12.2026 gelten noch frühere Namen: das Ereignis `sf-message-log-load-earlier` ist `-load-more`, die Felder des Nachrichtenobjekts `pending` und `author_name` sind `growing` und `author-name`, und `remove(id)` ist `detach(id)`. Die Seitenstile für `.sf-message-log`, `.sf-message-log__*` und `--sf-message-log--*` werden auf `.sf-list-feed`, `.sf-list-feed__*` und `--sf-list-feed--*` übernommen.

### Frühere Namen nach Komponente

Der Abschnitt wird aus den Manifest-Dateien der Version `ui-22467e65a6a9` und Paketdateien zusammengesetzt und wird gemeinsam mit ihnen aktualisiert. Der alte Name bleibt bis zum Datum im letzten Spalte und wird in `SF.deprecations` markiert; in der neuen Struktur verwenden Sie den Namen aus dem ersten Spalte.

#### `<sf-accordion>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-accordion-toggle` | `sf-accordion:toggle` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-admin-menu>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-admin-menu-refresh` | `sf-admin-menu-intent` | funktioniert als Pseudonym | — |

#### `<sf-alert>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `variant` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="neutral"` | `status="clear"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Methode `dismiss()` | `close()` | funktioniert als Pseudonym | — |

#### `<sf-alert-bar>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `items.level="error"` | `items.level="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-avatar>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `hue` | `tone` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-avatar-group>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `fields` | `data` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-badge>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status` | `scheme` — nur die Werte `info`, `success`, `warning`, `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-start` | `icon-left` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-end` | `icon-right` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-only` | `compact` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-breadcrumbs-press` | `sf-breadcrumb-click` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-button>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-start` | `icon-left` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-end` | `icon-right` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing` | `tightness` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="danger"` | `status="error"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `status="danger"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `height` | `spacing` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-button-copy>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance="ghost"` | `appearance="link"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-button-copy-copied` | `sf-copy` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-button-copy-copy-failed` | `sf-copy-error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-button-copy-copied` | `sf-copy-button-copied` | funktioniert als Pseudonym | — |
| Ereignis `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | funktioniert als Pseudonym | — |

#### `<sf-button-icon>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `kind` | `variant` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing` | `tightness` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="danger"` | `status="error"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-chat-composer>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-chat-composer-submit` | `sf-chat-send` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-composer-stop` | `sf-chat-stop` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-composer-attach` | `sf-chat-files` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-composer-detach` | `sf-chat-action` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-chat-message>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-chat-message-retry` | `sf-chat-action` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `display` | `view` | funktioniert als Pseudonym | 2026-12-01 |

#### `<sf-chat-threads>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-threads-open` | `sf-thread-list-select` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-restore` | `sf-thread-list-unarchive` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-apply` | `sf-thread-list-action` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-toggle` | `sf-thread-list-view` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-create` | `sf-thread-list-create` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-open` | `sf-thread-list-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-rename` | `sf-thread-list-rename` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-archive` | `sf-thread-list-archive` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-restore` | `sf-thread-list-restore` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-apply` | `sf-thread-list-apply` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-load-more` | `sf-thread-list-load-more` | funktioniert als Pseudonym | — |
| Ereignis `sf-chat-threads-toggle` | `sf-thread-list-toggle` | funktioniert als Pseudonym | — |

#### `<sf-chat-window>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-chat-window-open` | `chat-port:open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-load-more` | `chat-port:older` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-submit` | `chat-port:send` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-retry` | `chat-port:retry` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-save` | `chat-port:edit` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-delete` | `chat-port:delete` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-read` | `chat-port:read` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-rate` | `chat-port:rate` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-retry` | `chat-port:file-retry` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-answer` | `chat-port:decide` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-check` | `chat-port:check` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-stop` | `chat-port:stop` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-create` | `chat-port:create` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-rename` | `chat-port:rename` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-archive` | `chat-port:archive` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-select` | `chat-port:interlocutor` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-open` | `chat-window:view` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-load-more` | `chat-window:more` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-query` | `chat-window:search` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-pin` | `chat-window:pin` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-attach` | `chat-window:attach` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-detach` | `chat-window:detach` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-open` | `chat-window:files` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-chat-window-delete` | `chat-window:file-remove` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-checkbox>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-confirm>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status` | `destructive` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Neu: `state="waiting"` und das Attribut `waiting-text` | Vorhandene Zustände: `open`, `pending`, `accepted`, `declined`, `expired` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-confirm-change>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Neu: `state="waiting"` und das Attribut `waiting-text` | Vorhandene Zustände: `open`, `pending`, `accepted`, `declined`, `expired` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-confirm-change-answer` | `sf-change-confirm-accept` | funktioniert als Pseudonym | — |
| Ereignis `sf-confirm-change-answer` | `sf-change-confirm-decline` | funktioniert als Pseudonym | — |
| Ereignis `sf-confirm-change-expired` | `sf-change-confirm-expire` | funktioniert als Pseudonym | — |
| Ereignis `sf-confirm-change-answer` | `sf-change-confirm-answer` | funktioniert als Pseudonym | — |
| Ereignis `sf-confirm-change-expired` | `sf-change-confirm-expired` | funktioniert als Pseudonym | — |

#### `<sf-contents>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `layout="sheet"` | `layout="compact"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-drawer>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `size="1/2"` | `size="small"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="1"` | `size="medium"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="2"` | `size="large"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-drawer-open` | `drawer:before-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-drawer-opened` | `drawer:after-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-drawer-close` | `drawer:before-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-drawer-closed` | `drawer:after-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-drawer-snapped` | `drawer:snap` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-dropdown>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="2"` | `size="3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-dropdown:change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-editor-inline>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-editor-inline-input` | `sf-inline-edit-input` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-editor-inline-change` | `sf-inline-edit-commit` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-editor-inline-input` | `sf-inline-editor-input` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-inline-change` | `sf-inline-editor-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | funktioniert als Pseudonym | — |

#### `<sf-editor-overlay>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-editor-overlay-apply` | `sf-composition-overlay-action` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-editor-overlay-change` | `sf-composition-overlay-edit` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-editor-overlay-select` | `sf-composition-overlay-select` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-overlay-move` | `sf-composition-overlay-move` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-overlay-change` | `sf-composition-overlay-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-editor-overlay-open` | `sf-composition-overlay-open` | funktioniert als Pseudonym | — |

#### `<sf-empty-state>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-file-download>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `file-type` | `icon` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-file-download-request` | `sf-download-file:click` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-download-request` | `sf-download-file-download` | funktioniert als Pseudonym | — |
| Ereignis `sf-file-download-retry` | `sf-download-file-retry` | funktioniert als Pseudonym | — |
| Ereignis `sf-file-download-request` | `sf-file-download-download` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-file-download-request` | `sf-download-file-request` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-file-download-cancel` | `sf-download-file-cancel` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-file-preview>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `file-size` | `size` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `kind="auto"` | `kind="default"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-file-preview-download` | `sf-file-preview:download` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-preview-detach` | `sf-file-preview:remove` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `file-name` | `name` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-file-upload>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `size="1/2"` | `size="1/3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="2"` | `size="3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-finished` | `sf-file-upload:complete` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-attached` | `sf-file-upload:file-add` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-completed` | `sf-file-upload:file-complete` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-failed` | `sf-file-upload:file-error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-rejected` | `sf-file-upload:reject` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-detach` | `sf-file-upload:remove` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-retry` | `sf-file-upload:retry` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-file-upload-attach` | `sf-file-upload:select` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-form>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `groups="layout"` | `groups="structure"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-gallery>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `lightbox-class` | `root-class` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-gallery-closed` | `sf-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-gallery-opened` | `sf-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `backdrop-blur` | `blur` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| — | `modal-id` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `text` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `arrows` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `dots` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `thumbs` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `space-between` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `speed` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `button-type` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `button-size` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `dots-type` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `dots-size` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `thumbs-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `thumb-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `slide-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `inline-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `overlay` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `show-header` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `show-close` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `close-on-esc` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `close-on-overlay` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `preserve-scroll-gap` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `position` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `fullscreen` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `width` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `height` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `blur-type` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `overlay-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `close-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `surface-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `surface-padding` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `panel-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `header-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `body-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `content-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `footer-class` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |
| — | `getModal()` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2026-12-01 |
| — | `getInlineSlider()` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2026-12-01 |
| — | `getLightboxSlider()` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2026-12-01 |

#### `<sf-header-page>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-header-page-toggle` | `sf-page-header-star` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-header-page-toggle` | `sf-page-header-toggle` | funktioniert als Pseudonym | — |

#### `<sf-header-site>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into «Noch einmal» by itself, the tools stay whole` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-header-site-open` | `sf-site-header-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-header-site-opened` | `sf-site-header-opened` | funktioniert als Pseudonym | — |
| Ereignis `sf-header-site-close` | `sf-site-header-close` | funktioniert als Pseudonym | — |
| Ereignis `sf-header-site-closed` | `sf-site-header-closed` | funktioniert als Pseudonym | — |

#### `<sf-help-mark>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-help-mark-opened` | `sf-help-mark-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-help-mark-closed` | `sf-help-mark-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-icon>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `type="outlined"` | `type="rounded"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `type="outlined"` | `type="shape"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-input>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size="2"` | `size="3"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `icon-start` | `left-icon` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `text-end` | `right-text` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-code>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `groups="layout"` | `groups="structure"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-input-code-completed` | `sf-code-input:complete` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-input-code-completed` | `sf-code-input-completed` | funktioniert als Pseudonym | — |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-color>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-country>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `fixed-country` | `multi-country="false"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `hide-code` | `show-code="false"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-input-date>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `icon-start` | `left-icon` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `size` | `input-size` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance` | `input-type` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-datepicker-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `change` | `sf-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-image>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-input-image-attach` | `sf-image-field:select` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-input-image-detach` | `sf-image-field:remove` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-input-image-rejected` | `sf-image-field:reject` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-input-image-attach` | `sf-image-field-attach` | funktioniert als Pseudonym | — |
| Ereignis `sf-input-image-detach` | `sf-image-field-detach` | funktioniert als Pseudonym | — |
| Ereignis `sf-input-image-library` | `sf-image-field-library` | funktioniert als Pseudonym | — |
| Ereignis `sf-input-image-rejected` | `sf-image-field-rejected` | funktioniert als Pseudonym | — |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-lookup>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-input-lookup-create` | `sf-lookup-create` | funktioniert als Pseudonym | — |

#### `<sf-input-quantity>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-input-quantity-remove` | `sf-quantity-remove` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-input-textarea>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | wird zur Kompatibilität angenommen | — |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spell-check` | `spellcheck` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-language>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `labels="code"` | `compact` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-list>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `groups="layout"` | `groups="structure"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| — | `requestMore()` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `moreFailed()` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-list-load-more` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |

#### `<sf-list-attention>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `data-sf-density` | `size` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-list-description>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-list-item>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-list-item-open` | `sf-list-item-activate` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-list-timeline>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `data-sf-density` | `density` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-mail-library>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `groups="layout"` | `groups="structure"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-menu>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance="rail"` | `appearance="compact"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-menu-navigate` | `sf-menu:navigate` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-menu-toggle` | `sf-menu:toggle` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-menu-context>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `entries.status="danger"` | `entries.status="error"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-menu-context-select` | `sf-context-menu-select` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-change` | `sf-context-menu-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-changed` | `sf-context-menu-changed` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-reset` | `sf-context-menu-reset` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-open` | `sf-context-menu-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-opened` | `sf-context-menu-opened` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-close` | `sf-context-menu-close` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-closed` | `sf-context-menu-closed` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-search` | `sf-context-menu-search` | funktioniert als Pseudonym | — |
| Ereignis `sf-menu-context-tab` | `sf-context-menu-tab` | funktioniert als Pseudonym | — |
| — | `position` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | — |
| — | `tooltip` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | — |
| — | `tabs` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |

#### `<sf-modal>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `sf-modal--position-center` | `sf-modal--positon-center` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-closed` | `modal:after-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-minimized` | `modal:after-hide` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-opened` | `modal:after-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-expanded` | `modal:after-show` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-close` | `modal:before-close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-minimize` | `modal:before-hide` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-open` | `modal:before-open` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-expand` | `modal:before-show` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-content-upload` | `modal:before-content-upload` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-modal-content-uploaded` | `modal:after-content-upload` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `backdrop-blur` | `blur` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `minimizable` | `hide` | funktioniert als Pseudonym | 2026-12-01 |
| `dismissible` | `unclose` | funktioniert als Pseudonym | 2026-12-01 |

#### `<sf-pager>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance="sf-wizard"` | `appearance="steps"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-pagination>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance="field"` | `appearance="(none)"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="more"` | `top` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-pagination-apply` | `sf-action-apply` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-action-change` | `sf-action-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-count` | `sf-count-request` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-change` | `sf-page-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-size-change` | `sf-page-size-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-selection-clear` | `sf-selection-clear` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-pagination-load-more` | `sf-show-more` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| — | `bottom` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `top-class` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `bottom-class` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `pages-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `total-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `selected-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `selected-count` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `page-sizes` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `show-page-size` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `show-actions` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `actions` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `action` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `action-apply-text` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `show-action-for-all` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `action-for-all` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `action-for-all-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `actions-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `action-choose-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `actions-region-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `clear-selection-label` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-pagination-size-change` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-pagination-action-change` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |
| — | `sf-pagination-apply` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |

#### `<sf-popover>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `surface-role` | `role` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-profile-picker>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-profile-picker-select` | `sf-profile-select` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-profile-picker-create` | `sf-profile-create` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-profile-picker-rename` | `sf-profile-rename` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-profile-picker-delete` | `sf-profile-delete` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-profile-picker-reset` | `sf-profile-reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-progress-bar>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status` | `tone` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="neutral"` | `status="primary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-progress-ring>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-progress-run>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `look="row"` | `look="compact"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-progress-scale>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status` | `tone` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="neutral"` | `status="primary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-radio>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `invalid` | `error` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-resizer>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-resizer-resize` | `sf-resize` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-segmented>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance="track"` | `appearance="segmented"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `height` | `spacing` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-button-group-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `spacing` | `tightness` | funktioniert als Pseudonym | — |

#### `<sf-settings>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-skeleton>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `variant` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-slider>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-slide-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-slider-range>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `value-display` | `label="none\|text\|tooltip"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `precision` | `decimals` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `change` | `sf-range-slider-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `change` | `onSliderChange` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `prefix-text` | `prefix` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| — | `text-position` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | — |

#### `<sf-sortable>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-sortable-move` | `sf-sortable-intent` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-spinner>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `variant` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size` | `width` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size` | `height` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size` | `stroke-width` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `size` | `dot-radius` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |

#### `<sf-steps>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `items.state="done"` | `items.state="completed"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-steps-change` | `sf-step-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| — | `separator-icon` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | — |

#### `<sf-switch>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-field-reset` | `sf-field:reset` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-tabs>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `type="underline"` | `type="full"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-tabs-change` | `sf-tab-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| — | `scheme` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | 2027-01-01 |

#### `<sf-tag>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `height` | `spacing` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-tag-close` | `close` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-tile-metric>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-toast>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `status` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="danger"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="error"` | `status="critical"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="neutral"` | `status="default"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `status="info"` | `status="primary"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `heading` | `title` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-tooltip>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `appearance` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-tree>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `selection="one"` | `selection="single"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-select` | `sf-tree-selection-change` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-move` | `sf-tree-records-drop` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-attach` | `sf-tree-files-drop` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-open` | `sf-tree-item-click` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-toggle` | `sf-tree-item-toggle` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-tree-item>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `kind` | `type` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| Ereignis `sf-tree-item-open` | `sf-tree-item-click` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |
| `label` | `text` | funktioniert, wird in `SF.deprecations` erwähnt | 2026-12-01 |

#### `<sf-view>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| `columns[].list` | `list-roles` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-view-tree` | `sf-table-tree-intent` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-open` | `sf-data-view-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-deleted` | `sf-data-view-deleted` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-answer` | `sf-data-view-answer` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-state` | `sf-data-view-state` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-tree` | `sf-data-view-tree` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-files-drop` | `sf-data-view-files-drop` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-save` | `sf-data-view-saved-view-intent` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-view-save` | `sf-view-saved-view-intent` | funktioniert, wird in `SF.deprecations` erwähnt | 2027-01-01 |
| Ereignis `sf-view-list-open` | `sf-data-view-list-open` | funktioniert als Pseudonym | — |

#### `<sf-view-properties>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-view-properties-delete` | `sf-property-view-delete-record` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-open` | `sf-property-view-open-record` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-close` | `sf-property-view-close` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-open-full` | `sf-property-view-open-full` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-saved` | `sf-property-view-saved` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-failed` | `sf-property-view-failed` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-open` | `sf-property-view-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-delete` | `sf-property-view-delete` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-created` | `sf-property-view-created` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-cancel` | `sf-property-view-cancel` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-state` | `sf-property-view-state` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-address-copy` | `sf-property-view-address-copy` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-properties-favourite` | `sf-property-view-favourite` | funktioniert als Pseudonym | — |
| — | `unplaced-hint-text` | abgefragt: nichts tut, wird in `SF.deprecations` eingetragen | — |
| — | `panel-width` | Früher: wird für die Kompatibilität gelesen, wird in `SF.deprecations` angegeben | 2027-01-01 |

#### `<sf-view-table>`

| Name | Früherer Name | Status | Wird nach dem Eingang entfernt |
| :--- | :--- | :--- | :--- |
| Ereignis `sf-view-table-select` | `sf-port-output` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-apply` | `sf-table-action-intent` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-save` | `sf-table-column-settings-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-create` | `sf-table-create-intent` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-query` | `sf-table-query-intent` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-refresh` | `sf-table-retry` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-expand` | `sf-table-tree-toggle` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-load-more` | `sf-table-tree-more` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-move` | `sf-table-rows-reorder` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-save` | `sf-table:column-settings-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-save` | `onColumnSettingsChange` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-search-change` | `onSearchEnd` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-template-save` | `onTemplateSave` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-filter-change` | `onFilterUpdate` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-select` | `sf-table-select` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-apply` | `sf-table-apply` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-save` | `sf-table-save` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-create` | `sf-table-create` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-filter-change` | `sf-table-filter-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-query` | `sf-table-query` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-refresh` | `sf-table-refresh` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-search-change` | `sf-table-search-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-sort-change` | `sf-table-sort-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-template-delete` | `sf-table-template-delete` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-template-save` | `sf-table-template-save` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-template-select` | `sf-table-template-select` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-reference-open` | `sf-table-reference-open` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-expand` | `sf-table-expand` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-load-more` | `sf-table-load-more` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-rows-drag` | `sf-table-rows-drag` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-move` | `sf-table-move` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-cell-set` | `sf-table-cell-set` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-view-change` | `sf-table-view-change` | funktioniert als Pseudonym | — |
| Ereignis `sf-view-table-window` | `sf-table-window` | funktioniert als Pseudonym | — |

## Siehe auch

- [Seite](/de/guide/smart-components/page/) – wie Ereignisse auf dem Element dargestellt werden.
- [Daten vom Server](/de/guide/smart-components/data/) – Antworten des Hosts und Statusinformationen.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfung von Namen.
