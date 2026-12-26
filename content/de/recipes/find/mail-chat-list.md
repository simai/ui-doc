---
title: "Liste der E-Mails und Unterhaltungen"
description: "Posteingang und Unterhaltungen nach Tagen gruppieren, mit Absender, Betreff, ungelesenen und offenen Nachrichten, „Mehr anzeigen“ und Zeilenplatzhaltern beim ersten Laden."
---

# Liste der E-Mails und Unterhaltungen

Der Posteingang gruppiert E-Mails und Unterhaltungen nach Tagen. Nutzer sehen Absender und Thema sowie ungelesene Nachrichten und solche, die auf eine Antwort warten. „Mehr anzeigen“ steht am Listenende. Beim Laden belegen Platzhalter die späteren Eintragszeilen.

## Beispiel

Öffnen Sie in SIMAI Mail eine Zeile. Die E-Mail erscheint rechts und ihr Zähler für ungelesene Nachrichten verschwindet. Über „Mehr anzeigen“ werden Nachrichten der Vorwoche geladen. Das Zeilenmenü „⋯“ bietet „Als gelesen markieren“, „Archivieren“ und „Löschen“.

:::example {id="recipes/mail-chat-list/overview" label="Posteingang" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| E-Mails, Unterhaltungen und Benachrichtigungen nach Zeit und Absender | [Liste](/de/smart/content/list/) mit Tagesgruppen wie in diesem Rezept |
| Nachrichten einer einzelnen Unterhaltung | [Nachrichtenverlauf](/de/smart/content/list-feed/). Ältere Nachrichten stehen oben, eigene rechts |
| Dateien und Versionen ohne Absender | [Liste](/de/smart/content/list/) mit Symbolen und Gruppen nach Schlüssel |
| E-Mail-Daten mit Spalten, etwa Kampagnen oder Berichte | Tabelle mit Seitennavigation am Listenende |

## Zustände

:::example {id="recipes/mail-chat-list/states" label="Listenzustände" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das erste Beispiel in Smartphone-Breite. Die Liste füllt den Bildschirm, die E-Mail öffnet sich auf einer eigenen Seite. Die Zeilen umbrechen nicht. Lange Betreffzeilen werden gekürzt, die Anzahl ungelesener Nachrichten steht am Zeilenende.

## Dichte

Mail und Chat in SIMAI Pro verwenden am Desktop die kompakte Dichte mit niedrigeren Zeilen, kleineren Avataren und kleinerer Schrift. Auf dem Smartphone gilt die Standarddichte.

:::example {id="recipes/mail-chat-list/density" label="Standard und kompakte Dichte" preview=sandbox}
:::

## Texte

- In der ersten Zeile stehen der Name des Absenders oder der Firmenname.
- Die zweite Zeile kombiniert Betreff und Anfang der Nachricht, etwa „Liefervertrag für Dezember – kommt heute Nachmittag“.
- Die letzten beiden Tage heißen „Heute“ und „Gestern“. Für frühere Tage steht das Datum.
- Eine Nachricht, die auf Antwort wartet, erhält die kurze Markierung „Offen“.
- Bei einem leeren Posteingang steht „Der Posteingang ist leer“. Bei einem Fehler steht „E-Mails konnten nicht geladen werden. Der Mailserver hat nicht geantwortet. Ihre E-Mails bleiben erhalten.“

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Liste | [Liste](/de/smart/content/list/) | `group-by="day"`, `sticky-headings` und `no-wrap`. `selected` kennzeichnet die geöffnete E-Mail |
| Avatar | [Avatar](/de/smart/content/avatar/) | Zeilenfeld `avatar` mit `{text: "AB"}` für Initialen auf farbigem Hintergrund, `{icon: "smart_toy"}` für Bots und `shape: "square"` für Unternehmen oder Newsletter |
| Absender und Betreff | [Liste](/de/smart/content/list/) | `text` nennt den Absender, `supporting` zeigt Betreff und Textanfang |
| Ungelesene E-Mails | [Liste](/de/smart/content/list/) | `count` am Zeilenende. `badge` mit „Offen“ markiert ausstehende Antworten. `pinned` heftet an |
| Zeilenaktionen | [Liste](/de/smart/content/list/) | `actions` für „Als gelesen markieren“, „Archivieren“ und „Löschen“ (`destructive`) |
| Mehr anzeigen | [Liste](/de/smart/content/list/) | `has-more` und Ereignis `sf-list-load-more` |
| Erstes Laden | [Liste](/de/smart/content/list/) | `loading` zeigt Zeilenplatzhalter |
| Unterhaltung | [Nachrichtenverlauf](/de/smart/content/list-feed/) | Nachrichten der geöffneten Unterhaltung |

## Barrierefreiheit

Bedienung per Tastatur:

1. Die Liste belegt einen Tab-Stopp. Pfeil auf und Pfeil ab wechseln die Zeile. Enter öffnet die E-Mail.
2. Umschalt+F10 oder die Kontextmenütaste öffnet die Zeilenaktionen. Mit Maus oder Touch öffnen Nutzer sie über „⋯“.
3. Die Überschriftennavigation des Screenreaders springt zwischen Tagesüberschriften wie „Heute“ und „Gestern“.
4. Nach „Mehr anzeigen“ bleibt der Fokus auf der Schaltfläche. Der Screenreader meldet die neu geladenen Zeilen.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Zeile | „Anna Beyer, Liefervertrag für Dezember – kommt heute Nachmittag, 3 ungelesen“ | `text`, `supporting`, `count` |
| Geöffnete E-Mail | „Aktuell“ | `selected` |
| Nachladen | „4 weitere E-Mails geladen“ | Liste |

## Umsetzung

:::example {id="recipes/mail-chat-list/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Ungelesene E-Mails mit halb fettem Absendernamen kennzeichnen.** Ein Zähler erscheint erst bei mehr als einer neuen Nachricht pro Unterhaltung. Farbe allein reicht zur Kennzeichnung nicht aus.
- **Einträge nach Tagen gruppieren.** Überschriften wie „Heute“ und „Gestern“ sparen Datumsangaben in Einzelzeilen.
- **Beim ersten Laden Zeilenplatzhalter anzeigen.** Platzhalter in der Höhe der späteren Einträge verhindern Layoutsprünge.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Liste der E-Mails und Unterhaltungen“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. E-Mails und Unterhaltungen mit sf-list group-by="day" sticky-headings no-wrap darstellen. Nachrichten einer einzelnen Unterhaltung gehören in sf-list-feed.
2. Zeilenfelder: text für Absender, supporting für Betreff und Anfang der E-Mail, date für die Tagesgruppe, avatar mit Initialen in text oder mit icon und shape: "square" für Unternehmen und Bots.
3. Ungelesene E-Mails am halb fetten Namen erkennen lassen. count bei mehr als einer neuen Nachricht pro Unterhaltung setzen, badge {text: "Offen", tone: "warning"} für ausstehende Antworten und pinned für angeheftete Einträge.
4. actions enthält „Als gelesen markieren“, „Archivieren“ und „Löschen“ (destructive: true).
5. has-more und sf-list-load-more für weitere Einträge, loading für das erste Laden, empty-text für den leeren Zustand, sf-empty-state kind="error" für Ladefehler.
6. Mail und Chat am Desktop mit data-sf-density="compact" darstellen. Auf dem Smartphone füllt die Liste den Bildschirm und E-Mails öffnen auf einer eigenen Seite. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Posteingang" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Anna Beyer', supporting: 'Liefervertrag für Dezember – kommt heute Nachmittag', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Pro-Assistent', supporting: 'Antwort auf Anfrage Nr. 4417 erforderlich', avatar: {icon: 'smart_toy'}, badge: {text: 'Offen', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Als gelesen markieren', icon: 'drafts'}, {id: 'archive', text: 'Archivieren', icon: 'archive'}, {id: 'delete', text: 'Löschen', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* Ältere E-Mails nachladen */ });
</script>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| SIMAI Mail | Posteingang und Ordner |
| SIMAI Pro, Chat | Liste der Unterhaltungen |
| Portal simai.io | Benachrichtigungen |

## Siehe auch

- [Liste](/de/smart/content/list/) zu Listenoptionen
- [Nachrichtenverlauf](/de/smart/content/list-feed/) für Nachrichten innerhalb einer Unterhaltung
- [Avatar](/de/smart/content/avatar/) zu Initialen und Farben
