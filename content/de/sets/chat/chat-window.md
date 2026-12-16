---
title: "Chatfenster"
description: "Vollständiges Chatfenster an der Schnittstelle des Hosts mit Gesprächsliste, geöffnetem Gespräch, Eingabefeld, Auswahl des Gesprächspartners und „Meine Dateien“."
---

# Chatfenster

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

Das Chatfenster vereint Gesprächsliste, geöffnetes Gespräch, Eingabefeld, Auswahl des Gesprächspartners und „Meine Dateien“. Der Loader lädt die nötigen Komponenten automatisch: [Gesprächsliste](/de/sets/chat/chat-threads/), [Nachrichtenverlauf](/de/smart/content/list-feed/), [Chat-Eingabefeld](/de/sets/chat/chat-composer/), [Auswahl des Gesprächspartners](/de/sets/chat/chat-interlocutor/) und [Chatnachricht](/de/sets/chat/chat-message/). Verwenden Sie das Fenster für einen vollständigen Chat.

Das Fenster verwendet die Daten des Hosts und meldet ihm die gewünschten Aktionen. Netzwerkzugriffe, Berechtigungen, Abrechnung, dauerhafte Speicherung und Zustellung übernimmt der Host. Der Zustand des Fensters gilt nur für die aktuelle Seite, etwa eingegebener Text je Gespräch, bereits erneut gestellte Fragen und die Fokusposition.

**Komponente des Pakets `chat`.** Die Komponente gehört zum separat veröffentlichten Paket [SIMAI Chat](/de/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) und steht unter der [Pro-Lizenz](/de/sets/licence/). Beispiel und Referenz beziehen sich auf die von dieser Website eingebundene Paketausgabe. Die Kennzeichnung nennt die darin enthaltene Komponentenversion. Die Versionen aller Komponenten stehen unter [Chat](/de/sets/chat/#paketausgabe).

## Beispiel

:::example {id="smart-components/chat-window/overview" label="Gespräch, Liste und Eingabefeld" preview=sandbox}
:::

## Markup

Im Markup steht das Element mit seinen Fähigkeiten als `<sf-chat-window capabilities="…">`. Die Seite übergibt Schnittstelle und Daten (siehe [Schnittstelle und Aktionsanfragen](#schnittstelle-und-aktionsanfragen)).

- `capabilities` listet die Fähigkeiten des Hosts (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) und eigene Fähigkeiten des Fensters mit Leerzeichen als Trenner auf. Das Fenster bietet nur deklarierte Fähigkeiten an und weist andere Aktionsanfragen selbst als nicht verfügbar zurück.
- `landmark` und `heading-level` ordnen das Fenster in eine andere Seite ein. Dafür verwenden Sie `section` und Überschriftenebene `2`.
- Schnittstellendaten sind zugleich Einstellungen: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`. Mit der Aktion `set-data {data}` übergeben Sie mehrere Einstellungen zugleich.

## Varianten

### Eingebettetes Fenster

Mit `embedded` übernimmt das Fenster die Höhe seines Containers und zeichnet einen eigenen Rahmen. Im Beispiel steht es unter der Seitenüberschrift. `landmark="section"` macht es zu einem eigenen Seitenabschnitt. `heading-level="2"` ordnet die Fensterüberschrift der Seitenüberschrift unter, damit Screenreader sie in dieser Reihenfolge vorlesen.

Auf einer eigenen Seite ohne `embedded` nutzt das Fenster die gesamte Bildschirmhöhe. Die Beispiele auf dieser Seite sind eingebettet, weil ihr Vorschaurahmen die Höhe an den Inhalt anpasst.

:::example {id="smart-components/chat-window/embedded" label="Fenster innerhalb einer Seite" preview=sandbox}
:::

## Zustände

### Kein Gespräch geöffnet

Solange kein Gespräch geöffnet ist, begrüßt das Fenster den Benutzer in der Mitte. Im Eingabefeld kann er die erste Frage stellen. Hat der Host keine Gesprächspartner über `interlocutors` angegeben, erscheint anstelle des Eingabefelds „Wählen Sie links ein Gespräch aus oder beginnen Sie ein neues“.

:::example {id="smart-components/chat-window/greeting" label="Begrüßung ohne geöffnetes Gespräch" preview=sandbox}
:::

## Verwendung

### Schnittstelle und Aktionsanfragen

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

Die Basisaktion `connect-port {port}` übernimmt die Schnittstelle. Das Objekt `{port, version, capabilities, raise}` stellt `raise` bereit. Diese Funktion beantwortet eine Aktionsanfrage mit `{answer, reason, text, data}`. Der Wert `answer` ist `applied`, `conflict`, `refused` oder `unavailable`. Bei `applied` übernimmt das Fenster die mitgelieferten Daten.

Jede Anfrage löst zunächst `sf-chat-window-<verb>` mit `detail` `{request-id, intent, kind, payload}` aus. Verhindert die Seite das abbrechbare Ereignis, weist das Fenster die Anfrage direkt zurück. Ein Host ohne Schnittstelle wartet auf diese Ereignisse und antwortet mit der Aktion `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### Eigene Fähigkeiten des Fensters

Über `capabilities` deklariert der Host zusätzliche Fensterfunktionen. `x-archive-view` zeigt das Archiv als eigene Liste, `x-conversations-paging` lädt die nächste Seite, `x-conversations-search` sucht nach dem Titel, `x-conversation-pin` bietet „Anheften“ an, `x-early-upload` lädt Dateien bei der Auswahl hoch, `x-my-files` zeigt „Meine Dateien“ anstelle des Gesprächs, `x-brief` ermöglicht Rückfragen zur Aufgabe in einer Antwort, `x-conversation-start` bietet „Neuer Chat“ und „Neue Gruppe“ an, `x-members` zeigt die Mitglieder der offenen Gruppe, `x-members-manage` verwaltet sie, `x-reactions` ermöglicht Reaktionen unter Nachrichten und `x-reply` Antworten auf einzelne Nachrichten.

### Layout und Seitenelemente

SIMAI Framework ordnet die Bereiche in einem Arbeitsbereich `.sf-workspace` aus dem Core an. Die Containerbreite steuert das Layout. Oberhalb von 72rem stehen Liste, Verlauf und Quellenvorschau nebeneinander. Darunter ist jeweils ein Bereich sichtbar. „Zurück zu den Gesprächen“ im Verlaufskopf öffnet die Liste. Die Vorschau schiebt sich mit abgedunkeltem Hintergrund über den Verlauf. Das Fenster liefert die Darstellung seiner Elemente selbst: Suche über der Liste, Kopfzeile, Eingabefeld am Ende der Verlaufsspalte und „Meine Dateien“ anstelle des Gesprächs. Seitenelemente wie Sprunglink, Schaltflächen, Verbrauchsanzeige oder Dialog für eine abgelaufene Sitzung fügt die Seite vor dem Verbinden des Fensters in `parts` ein. Eine eigene Leiste kommt als erstes Element mit der Klasse `.sf-workspace-rail` in `parts.shell`. Die Liste lässt sich mit `data-sf-workspace-list="hidden"` am Wrapper ausblenden. Die früheren Klassen `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` und `chat-shell--preview-sheet` entfallen. Öffentliche Variablen sind `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` und `--sf-chat-window-border-color`.

### Gespräche zwischen Personen

Die Fähigkeit `people` aktiviert Gespräche zwischen Personen. Reaktionen und Antworten auf Nachrichten erfordern zusätzlich ihre jeweiligen eigenen Fähigkeiten.

**Absender.** Die Darstellung folgt `author.kind`: `person` (Standard), `assistant`, `agent` oder `bot`. Das Feld gehört nicht zur Schnittstelle 1.0 und wird nur mit `people` ausgewertet. Ohne `people` kennzeichnet `kind: assistant` den Assistenten. Personen erhalten eine Sprechblase und `sf-avatar` (`author.avatar_url` oder `author.avatar`, sonst Initialen). Andere Absender erscheinen ohne Sprechblase über die ganze Spaltenbreite, mit Text auf Höhe der Nachrichten von Personen. Ein neutrales Symbol, der Name und „KI“, „Agent“ oder „Bot“ unterscheiden sie auch ohne Farbe. Bei `asked_by: {name}` ergänzt das Fenster „auf Bitte von …“ und übernimmt den Namen wie vom Host geliefert. Der Beitrag enthält alle Teile der Antwort, darunter Schritte, Quellen, Dateien und Wartestatus. Kopieren und Bewerten sind immer verfügbar. Die Bewertung erscheint nur für die Person, die sie abgegeben hat. Nach etwa 14 Textzeilen wird der Text eingeklappt und lässt sich über „Vollständig anzeigen“ öffnen. Tabellen und Änderungsvorschläge bleiben vollständig sichtbar. Die Gesprächssuche erfasst eingeklappten Text erst nach dem Öffnen. Im privaten Gespräch (`conversation.type: private`) steht der Name mit Symbol bereits im Kopfbereich und wird im Verlauf weggelassen. Beiträge lassen sich bei `can_delete` löschen. Bearbeiten ist für Beiträge dieser Absender nicht verfügbar.

**Freies Eingabefeld.** Eine laufende KI-Antwort lässt Eingabe und Versand frei. Nach Ende der Antwort bleibt der Fokus an seiner aktuellen Position. Stopp steht direkt an der Nachricht zur Verfügung, wenn der Host `can_stop` erlaubt und `assistant` aktiv ist. Die Funktion sendet `wait.stop {conversation_id}`, weil die Schnittstelle eine ganze Unterhaltung anspricht. Während eine eigene Nachricht gesendet wird, wartet das Eingabefeld wie bisher ohne Stopp-Schaltfläche.

**Kopfbereich.** Mit `people` zeigt der Kopfbereich das Avatar aus dem Listeneintrag (`avatar`), den Titel und eine zweite Zeile (`subtitle` aus Listeneintrag oder Gespräch), etwa „12 Mitglieder“ oder „Online“. Ohne `interlocutors` bleibt die Assistentenauswahl verborgen. Ohne `people` verwendet das Fenster den bisherigen Kopfbereich.

#### Reaktionen

`message.reactions: [{emoji, count, mine}]` erzeugt unter der Nachricht pillenförmige Umschalter mit gedrücktem Zustand und zugänglichem Namen, etwa „Reaktion 👍, 3, deine“. Bei Hover oder Fokus stehen maximal drei Schaltflächen an der Nachricht: „Antworten“ (mit `x-reply`), „Reaktion“ und „⋯“ mit „Bearbeiten“ und „Löschen“, sofern erlaubt. Auf Touchscreens sind sie immer sichtbar und mindestens 44 px groß. Ohne `x-reactions` und `x-reply` bleiben bei Nachrichten von Personen die bisherigen zwei Schaltflächen. In der Auswahl aus sechs Emojis navigieren Sie mit den Pfeiltasten. Escape schließt die Auswahl und setzt den Fokus auf die Schaltfläche zurück.

`message.react {conversation_id, message_id, emoji, on}` löst `react` aus. Die Darstellung ändert sich nach der Bestätigung des Hosts. Bis dahin meldet die Schaltfläche `aria-busy` und ignoriert weitere Klicks. Bei `applied` mit `data: {message}` übernimmt das Fenster die Nachricht anhand ihrer Revision. Dieselbe Revision wird akzeptiert, da eine Reaktion die Revision nicht erhöhen muss. Ältere Revisionen werden verworfen. Bei einer Ablehnung erscheint ein dezenter Hinweis über dem Eingabefeld. Die Zähler bleiben gleich. Gelöschte Nachrichten und eigene, noch nicht gesendete Nachrichten können keine Reaktionen erhalten.

#### Auf eine Nachricht antworten

`message.reply_to: {id, author: {name}, text}` erscheint als Zitat oben in der Sprechblase oder im Beitrag, mit Namen, einer Textzeile und einem Strich links. „Antworten“ zeigt eine Zitatleiste mit Schließsymbol über dem Eingabefeld und fokussiert dieses. Escape im Eingabefeld schließt zuerst die Leiste. Ein Klick auf das Zitat scrollt zum Original, wenn es geladen ist, und markiert es kurz. Bei `prefers-reduced-motion` entfallen flüssiges Scrollen und Animation. Fehlt das Original, bleibt die Position stehen und ein Hinweis meldet „Nachricht nicht geladen“. Bei einer gelöschten Nachricht zeigt das Zitat „Nachricht gelöscht“ (`reply_to.is_deleted` oder gelöschtes Original im Verlauf).

**Versand.** Die Schnittstelle 1.0 schließt zusätzliche Felder in `message.send` aus (`additionalProperties: false`). Eine Antwort verwendet daher `message.reply` und dasselbe Ereignis `submit` mit `kind: reply`, ergänzt um `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Ohne Zitat gilt `message.send`. Der Host ergänzt einen Fall in seinem Adapter. Für einen erneuten Versuch verwendet er `message.retry` mit demselben `client_key`.

Die Zitatleiste verschwindet nach dem Versand und beim Gesprächswechsel. Bei fehlgeschlagenem Versand bleibt sie mit dem Text sichtbar. Wie der Entwurf wird die Leiste pro Gespräch auf der aktuellen Seite gespeichert und nach Rückkehr angezeigt.

### Neuer Chat und neue Gruppe

Mit `x-conversation-start` erscheinen „Neuer Chat“ und „Neue Gruppe“ am Anfang der Liste. Das Formular ersetzt das Gespräch und füllt auf einem Smartphone den gesamten Bildschirm. `sf-input-lookup` sucht nach Personen. Das Fenster sendet `recipients.search {query}` (Ereignis `query`, `kind: recipients`). Der Host antwortet mit `data: {items: [{id, name}]}`. Der Benutzer kann sich selbst nicht auswählen.

Ein privates Gespräch startet bei Auswahl einer Person mit `conversation.start {kind: 'private', user_id}`. „Erstellen“ sendet bei einer Gruppe `conversation.start {kind: 'group', title, member_ids, client_key}`. Beide lösen `create` aus. Der Host antwortet `applied` mit `data: {conversation}` und aktualisiert `conversations`. Das Fenster schließt das Formular, öffnet das Gespräch und fokussiert das Eingabefeld. Die Grenzen stehen in `limits.group`. Standard sind 120 Zeichen für den Titel, bis zu 49 Personen, zwei Zeichen für die Suche und höchstens 20 Treffer. Die Fähigkeit ist optional. Die Schnittstelle 1.0 bleibt unverändert.

### Gruppenmitglieder

Mit `x-members` steht in der Kopfzeile einer geöffneten Gruppe (`conversation.type` ist `group` oder `channel`) „Mitglieder“. Die Ansicht ersetzt das Gespräch. Sie enthält eine Überschrift und „Zurück“. Escape schließt sie und gibt den Fokus an die auslösende Schaltfläche zurück. Das Fenster lädt die Mitglieder beim Öffnen mit `members.list {conversation_id}`, Ereignis `open`, `kind: members`. Der Host liefert `data: {participants: [{id, name, role}]}` mit bis zu 500 Personen. Die Rollen sind „Inhaber“, „Leitung“, „Mitglied“ und „Beobachter“. Ohne `x-members-manage` ist die Ansicht schreibgeschützt.

Mit `x-members-manage` kann der Benutzer die Gruppe verwalten. Der Kopfbereich zeigt „Hinzufügen“ bei `can_manage` und „Verlassen“ bei `can_leave`. Die Zeile bietet unter „⋯“ die vom Host über `canChangeRole`, `canRemove` und `canTransfer` freigegebenen Aktionen „Rolle“, „Entfernen“ und „Inhaberschaft übertragen“. Entfernen, Übertragen und Verlassen erfordern eine Bestätigung an Ort und Stelle. Ein Rollenwechsel gilt sofort. „Hinzufügen“ verwendet dieselbe Personenauswahl wie eine neue Gruppe und weist darauf hin, dass das neue Mitglied den gesamten bisherigen Verlauf sieht.

`member.add`, `member.remove`, `member.role`, `member.transfer` und `member.leave` lösen `apply` mit `kind: member` aus. Hinzufügen, Rollenwechsel und Übertragen beantwortet der Host mit `{participants}`, Entfernen mit `{removed_user_id}`. Nach dem Verlassen schließt das Fenster die Ansicht und öffnet das Gespräch erneut. `can_manage` und `can_leave` in der Antwort mit der Mitgliederliste haben Vorrang vor den Gesprächsflags. Eine Übertragung der Inhaberschaft ändert auch die eigene Rolle.

## Barrierefreiheit

- Die Teile behalten ihre Tastatursteuerung. Pfeiltasten navigieren in der Liste, Enter sendet im Eingabefeld.
- Der Fokus wechselt nach einem neuen Gespräch, einem Wechsel des Gesprächspartners und der letzten erwarteten Antwort ins Eingabefeld. Verschwindet das fokussierte Element, übernimmt die Zurück-Schaltfläche über dem Eingabefeld den Fokus.
- „Meine Dateien“ setzt den Fokus beim Öffnen auf die Überschrift. „Zurück“ und Escape führen zum Eingabefeld. Bei „Löschen“ erscheint die Bestätigung in der Zeile. Der Fokus geht auf „Abbrechen“ und nach dem Löschen auf die Zeile, die den freigewordenen Platz einnimmt.
- Der Hinweis über dem Feld ist eine höfliche Live-Region und bleibt sichtbar, solange Zeiger oder Fokus darauf stehen. Ein Fehler erhält `role="alert"` und „Erneut versuchen“.
- Ein schmaler Container zeigt einen Bereich auf einmal. Blendet er den fokussierten Bereich aus, übernimmt SIMAI Framework den Fokuswechsel. In der Liste landet er auf der aktiven Zeile (`aria-current`), im Verlauf auf „Zurück zu den Gesprächen“.

## API-Referenz

Dieser Abschnitt stammt aus dem Komponentenmanifest des Pakets `chat` der Ausgabe `chat-1b76c55e12c8` auf Basis der Framework-Ausgabe `ui-22467e65a6a9`. Er wird mit der Ausgabe aktualisiert. Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine gleichnamige Eigenschaft in camelCase, etwa `searchPlaceholder` für `search-placeholder`. Die Eigenschaft zu `template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-window>` |
| Zweck | Vollständiges Chatfenster an der Anwendungsschnittstelle `simai.chat-port` 1.0.0. Es bietet Gespräche mit Archiv, Seitennachladen, Suche und Anheften, das geöffnete Gespräch mit Nachrichten, Vorschlägen, Bewertungen und Aufgabenbeschreibungen, das Eingabefeld mit Dateien und wartenden Fragen, die Gesprächssuche, die Auswahl des Gesprächspartners und „Meine Dateien“. Die Anwendung kommuniziert mit dem Server, übergibt Daten und beantwortet Aktionsanfragen über die Schnittstelle oder `settle`. |
| Vertrag | `smart.chat-window`, Version `1.15.0` |
| Bereitstellung | Paket `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell, die API kann sich zwischen Ausgaben ändern |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |

### Attribute

- `template` — `string`, Standard `default`. Name der Rendervorlage. `default` ist integriert.
- `root-class` — `string`, standardmäßig leer. Eigene CSS-Klassen für das gerenderte Element.
- `root-style` — `string`, standardmäßig leer. Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`.
- `capabilities` — `string`, standardmäßig leer. Durch Leerzeichen getrennte Fähigkeiten der Anwendung (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) und des Fensters (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). Ohne Deklaration ist die Funktion nicht verfügbar und die Anfrage wird ohne Ereignis abgewiesen. Die Eigenschaft akzeptiert auch ein Array.
- `landmark` — `string`, Standard `main`. `main`, wenn das Fenster die Seite bildet. `section`, wenn die Seite ein eigenes `main` hat.
- `heading-level` — `integer`, Standard `1`, zulässig sind 1 und 2. Legt die Ebene eigener Überschriften (Gespräch, Begrüßung) fest. Innerhalb einer anderen Seite verwenden Sie `2`.
- `embedded` — `boolean`, Standard `false`. Bettet das Fenster in eine Anwendungsseite ein. Es übernimmt die Höhe des Containers und zeichnet seinen eigenen Rahmen.
- `no-queue` — `boolean`, Standard `false`. Schaltet die Warteschlange aus. Bei laufender Antwort blockiert das Eingabefeld den Versand und erklärt den Grund.
- `feed-state` — `string`, Standard `ready`. Der Schnittstellenwert `feed_state` kann `ready`, `loading` oder `revoked` sein. `loading` rendert die Spalte neu. `revoked` leert Verlauf, Entwurf und ungesendete Nachrichten. Setzen Sie die Eigenschaft `feedState` oder übergeben Sie `feed_state` an die Schnittstelle.
- `me` — `object`. Schnittstellendaten `me {id, name}` für den aktuellen Leser.
- `conversations` — `array`, Standard `[]`. Gespräche der Schnittstelle als `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, neueste zuerst. `pinned` gehört zu `x-conversation-pin`.
- `conversation` — `object`. Geöffnetes Gespräch der Schnittstelle `{id, title, interlocutor, can_send, archived, revoked}`. Ohne geöffnetes Gespräch `null`.
- `messages` — `array`, Standard `[]`. Nachrichten des offenen Gesprächs, älteste zuerst (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`, Standard `{"has_older":false}`. Schnittstellendaten `history {has_older}`.
- `limits` — `object`, Standard `{}`. Schnittstellendaten limits {body_chars, files_per_message, file_bytes, file_types}. Mit x-conversation-start gelten zusätzlich group {title_chars, members_max, search_min, search_max, query_chars?}, mit den Standards 120, 49, 2, 20 und 80. In Gesprächen zwischen Personen (1.5.0) hat limits.message_chars Vorrang vor body_chars. Feld und Editor verwenden denselben Grenzwert. Fehlen beide Angaben, gelten 4000 Zeichen.
- `interlocutors` — `array`, Standard `[]`. Schnittstellendaten `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. Der erste Eintrag gilt als Standard.
- `notice` — `object`. Schnittstellendaten `notice {kind: info|error, text, retry}` für den Hinweis über dem Eingabefeld. Ist `retry` eine Funktion, erhält ein Fehler „Erneut versuchen“.
- `conversation-list` — `object`, Standard `{"archived":false,"has_more":false,"loading":false}`. Fensterdaten (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}` für die angezeigte Liste, weitere Seiten, Ladezustand und Suchbegriff.
- `composer-files` — `array`, Standard `[]`. Fensterdaten (`x-early-upload`) für Datei-Chips im Schnittstellenformat `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` — `object`. Fensterdaten (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. Die `download_url` liefert die Anwendung.

### Eigenschaften im Layoutdokument

Der Knotentyp `smart.chat-window` in einem [Layoutdokument](/de/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) akzeptiert:

- Eigenschaften: `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

Für die Eigenschaften gelten die Werte und Typen der gleichnamigen Attribute. Verwenden Sie Strings für Textwerte, zum Beispiel `"size": "1"`. Eine Zahl wie `1` führt zu `schema_enum` oder `schema_type`. Boolesche Werte sind `true` oder `false`.

### Methoden

- `setData(args: object)` gibt `object` zurück. Setzt mehrere Schnittstellendaten anhand ihrer Namen oder der Einstellungsnamen. Unbekannte Schlüssel werden übersprungen. Die Methode `applyData(partial)` aus 0.3 bleibt verfügbar. Die Aktion `set-data` meldet den Ausgang.
- `settle(args: object)` gibt `object` zurück. Eine Anwendung ohne Schnittstelle beantwortet eine Anfrage mit `result {answer, reason, text, data, current}`. Für eine unbekannte Anfrage gilt `unknown-request`. Die Methode `answer(request_id, result)` aus 0.3 bleibt verfügbar. Die Aktion `settle` meldet den Ausgang.
- `startConversation()` gibt `object` zurück. „Neues Gespräch“ über eine eigene Schaltfläche der Seite (`conversation.create`). Die Aktion `start-conversation` meldet den Ausgang nach Antwort der Anwendung.
- `openConversation(args: object|string)` gibt `object` zurück. Öffnet ein Gespräch (`conversation.open`). Die Aktion `open-conversation` meldet den Ausgang.
- `focusComposer()` gibt `object` zurück. Fokussiert das Eingabefeld über den Seitensprunglink oder als Rückweg von „Meine Dateien“. Die Aktion `focus-composer` meldet den Ausgang.
- `openFiles()` gibt `object` zurück. Zeigt „Meine Dateien“ anstelle des Gesprächs (`x-my-files`). Ohne die Fähigkeit meldet `open-files` `capability-not-provided`.
- `closeFiles(args?: object)` gibt `object` zurück. Kehrt zum Gespräch zurück. `focus` false belässt den Fokus an seiner Position. Die Aktion `close-files` meldet den Ausgang.
- `setListFooter(args: object)` gibt `object` zurück. Setzt den Seiteninhalt unter der Gesprächsliste nach „Meine Dateien“, bei Mirai24 etwa den Verbrauch. `null` entfernt den Inhalt. Die Aktion `set-list-footer` meldet den Ausgang.
- `openFind(args?: object)` gibt `object` zurück. Öffnet die Gesprächssuche und fokussiert das Suchfeld. Mit query startet die Suche sofort. open-find meldet den Ausgang.
- `closeFind(args?: object)` gibt `object` zurück. Schließt die Gesprächssuche und setzt den Fokus an die ursprüngliche Position zurück. close-find meldet den Ausgang.
- `openPreview(args: object)` gibt `object` zurück. Öffnet eine Quellenvorschau neben dem Gespräch. Die Aktion `open-preview` meldet den Ausgang.
- `closePreview(args?: object)` gibt `object` zurück. Schließt die Quellenvorschau und setzt den Fokus an die ursprüngliche Position zurück. Die Aktion `close-preview` meldet den Ausgang.
- `openStart(args?: object|string)` gibt `object` zurück. Zeigt das Formular für einen neuen Chat oder eine Gruppe anstelle des Gesprächs (`x-conversation-start`). kind ist `private` (Standard) oder `group`. Ohne die Fähigkeit meldet `open-start` `capability-not-provided`.
- `closeStart(args?: object)` gibt `object` zurück. Schließt das Formular. Bei `focus` false bleibt der Fokus an seiner Position, sonst kehrt er zur auslösenden Schaltfläche zurück. Die Aktion `close-start` meldet den Ausgang.
- `openMembers()` gibt `object` zurück. Zeigt Gruppenmitglieder anstelle des Gesprächs (`x-members`). `open-members` meldet ohne die Fähigkeit `capability-not-provided` und bei einem Gespräch ohne Gruppe `no-members`.
- `closeMembers(args?: object)` gibt `object` zurück. Schließt die Mitgliederansicht. Bei `focus` false bleibt der Fokus an seiner Position, sonst kehrt er zur auslösenden Schaltfläche zurück. Die Aktion `close-members` meldet den Ausgang.
- `focus(options?: object)` gibt `null` zurück. Fokussiert das Basiselement.
- `applyData(partial: object)` gibt `object` zurück. Setzt mehrere Schnittstellen- und Fensterwerte. Unbekannte Schlüssel werden übersprungen. Jeder Wert hat auch eine gleichnamige Eigenschaft. Seit 0.3 verfügbar, im Manifest als Aktion `set-data` geführt.
- `answer(request_id: string, result: object)` gibt `boolean` zurück. Beantwortet eine Aktionsanfrage mit `{answer, reason, text, data, current}`. Bei Erfolg werden die mitgelieferten Daten übernommen. Unbekannte `request_id` ergibt `false`. Seit 0.3 für Anwendungen ohne Schnittstelle verfügbar, im Manifest als Aktion `settle` geführt.
- `request(intent: string, payload?: object)` gibt `object` zurück. Löst eine Aktionsanfrage über ihren Schnittstellennamen aus. Auf `sf-chat-window-<verb>` folgt `raise` über die Schnittstelle oder `settle` aus der Anwendung. Die Anfrage endet mit der Antwort. Eine nicht deklarierte Fähigkeit ergibt `unavailable` ohne Ereignis. Ein abgebrochenes Ereignis ergibt `refused` mit dem Grund `prevented`.
- `connectPort(port: object)` gibt `object` zurück. Basisaktion `connect-port {port}` (auch über `setHostPort`). Der Adapter `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}` beantwortet jede Aktionsanfrage.

### Ereignisse

Alle Ereignisse werden am Element ausgelöst und steigen im DOM auf. Das Glossar [Namen und gemeinsame Begriffe](/de/guide/smart-components/names/) beschreibt die Verben der Ereignisnamen. Die allgemeinen Ereignisse stehen im [Komponentenmodell unter Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Ein Gespräch wurde aus der Liste geöffnet (`conversation.open {conversation_id}`, kind `conversation`), das Archiv oder die aktuelle Liste angezeigt (`x-archive-view`, `conversations.view {archived}`, kind `list`) oder „Meine Dateien“ angefordert (`x-my-files`, `files.list`, kind `files`). Das Ereignis kann auch eine Quellenvorschau ankündigen (1.2.0, kind `preview`, intent `preview.open`, payload `{source}`). Diese Aktion behandelt das Fenster selbst. Verhindern Sie das Ereignis, öffnet die Fußnote stattdessen die Quellenliste. Weitere Fälle sind die Mitgliederansicht (1.4.0, `x-members`, `members.list {conversation_id}`, kind `members`), die Diskussion zu einer Nachricht (`x-threads`, `thread.open`, kind `thread`) oder ein Dokument in derselben Vorschau (1.12.0, `x-blocks`, kind `document`, intent `document.open`, payload `{document}`).
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Frühere Nachrichten (`history.older {conversation_id, before_id}`, kind `history`) oder die nächste Listenseite (`x-conversations-paging`, `conversations.more {archived}`, kind `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Versand aus dem Eingabefeld, über eine vorgeschlagene Frage, als Antwort auf Rückfragen oder erneut gesendete Frage (message.send {conversation_id, body, files, client_key, interlocutor}). Für Antworten auf eine Nachricht (x-reply) gilt message.reply, kind reply, mit denselben Daten und reply_to_id. Speichern und Abbrechen einer Karte (1.11.0, x-blocks) verwenden block.submit, kind block {conversation_id, message_id, block_id, action, revision, values}.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Erneuter Versand einer Nachricht über ihren `client_key` (`message.retry`, kind `message`) oder eines zuvor fehlgeschlagenen Dateianhangs (`file.retry {conversation_id, message_id, file_key}`, kind `file`).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Änderung der Nachricht unter Berücksichtigung ihrer Revision (message.edit). Seit 1.3.0 im Editor für Nachrichten von Personen. Nach einem Konflikt erneut mit der aktuellen Revision („Durch meine Version ersetzen“).
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Löschen einer Nachricht unter Berücksichtigung ihrer Revision (message.delete, kind message, seit 1.3.0 nach einer Rückfrage an der Nachricht). Kann auch eine gespeicherte Datei löschen (x-my-files files.remove {file_id}, kind file).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Zuletzt tatsächlich gelesene Nachricht (message.read). Seit 1.3.0, wenn das Gesprächsende sichtbar ist, höchstens einmal alle zwei Sekunden und nur für eine neuere Nachricht.
- `sf-chat-window-rate` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Antwort bewertet (`message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Antwort auf einen Änderungsvorschlag. Die Anwendung sendet dessen exakten Befehl (`proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Prüft, ob die gestoppte oder verspätete Antwort eingetroffen ist (`wait.check {message_id}`).
- `sf-chat-window-stop` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Bricht das Warten auf eine Antwort ab (`wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Neues Gespräch (`conversation.create {interlocutor}`) oder neuer Chat mit Person bzw. Gruppe (1.4.0, `x-conversation-start`, `conversation.start`, kind `private` `{kind, user_id}` oder `group` `{kind, title, member_ids, client_key}`).
- `sf-chat-window-rename` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gespräch umbenannt (`conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gespräch archiviert (`conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gespräch aus dem Archiv zurückgeholt (`conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Auswahl eines anderen Gesprächspartners beginnt ein neues Gespräch (`interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Titelsuche in der Gesprächsliste (`x-conversations-search`, `conversations.search {query}`) nach einer Eingabepause, per Enter oder beim Leeren mit Escape. Auch Suche nach Personen für einen neuen Chat (1.4.0, `x-conversation-start`, `recipients.search {query}`, kind `recipients`).
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gespräch über eine Zeilenaktion angeheftet oder gelöst (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`). Das chat-spezifische Verb verwendet `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Dateien durch Auswahl, Ziehen oder Einfügen zum sofortigen Upload hinzugefügt (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Datei-Chip aus dem Feld entfernt (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Die Anwendung hat über die Schnittstelle oder `settle` geantwortet: `{request-id, intent, payload, answer, reason}`. Das Ereignis folgt auf das Anwenden der Antwortdaten und geht der Reaktion des Fensters, etwa einem Fokuswechsel, voraus.
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Gesprächssuche, Quellenvorschau, Formular für neue Gespräche oder Gruppenmitglieder wurden geöffnet oder geschlossen: `{kind: find|preview|start|members, open, form?}`. Den Zustand geben auch `data-find-open`, `data-preview-open`, `data-start-open` und `data-members-open` an.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Reaktion (x-reactions): message.react {conversation_id, message_id, emoji, on}. Mit applied und data {message} wird die Nachricht anhand ihrer revision übernommen.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gruppenmitglieder verwalten (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, kind `member`. Die Schaltflächen folgen den Flags der Anwendung (`canRemove`, `canChangeRole`, `canTransfer`, `can_manage`, `can_leave`).

### Barrierefreiheit

- Rolle: Bereich (`region`).
- Zugänglicher Name: intern.
- Tasten: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`.
- Fokus: Die Teile behalten ihre Tastatursteuerung, etwa beweglichen Fokus in der Liste und Enter im Feld. Nach einem neuen Gespräch oder Wechsel des Gesprächspartners wird das Feld fokussiert. Nach der letzten erwarteten Antwort kehrt der Fokus ohne Scrollen dorthin zurück. Verschwindet das fokussierte Element, etwa nach Archivierung eines Gesprächs, übernimmt die Zurück-Schaltfläche über dem Eingabefeld den Fokus. Ein vorübergehender Hinweis blendet sich erst aus, wenn der Zeiger und der Fokus ihn verlassen haben, und setzt den Fokus ins Feld zurück. „Bearbeiten“ in der Warteschlange stellt die Frage mit Fokus im Feld wieder her. „Entfernen“ fokussiert die Karte am frei gewordenen Platz oder das Feld. Die Gesprächssuche übernimmt den Fokus beim Öffnen und gibt ihn beim Schließen an den ursprünglichen Ort zurück.

### Minimales Markup

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> mit element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) und element.setData({me, conversations, conversation: null, messages: []})
```

### Quelle

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## Siehe auch

- [Gesprächsliste](/de/sets/chat/chat-threads/) links im Fenster.
- [Nachrichtenverlauf](/de/smart/content/list-feed/) im Hauptbereich.
- [Chat-Eingabefeld](/de/sets/chat/chat-composer/) für Fragen und Dateien.
