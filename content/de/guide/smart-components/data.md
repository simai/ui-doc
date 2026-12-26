---
title: "Daten vom Server"
description: "Wie eine Smart-Komponente Host-Daten erhält und ändert: Port und generierter Adapter, Port innerhalb einer Komposition, im Element deklarierter Port, erste Antwort und stille Neuprüfung, Daten ohne Anfrage, Datenquelle und Seiten, Seitendaten über data-sf-source, Host-Antworten und Abbruch, sieben Datenzustände, Änderungen und Versionen, Datenströme und ungefähre Anzahl von Einträgen „~N“."
---

# Daten vom Server

Daten kommen vom Host, also von der Anwendung, in der die Komponente läuft, etwa Larena, einer Bitrix-Anwendung oder einem Chat. Die Komponente formuliert ihre Absicht mit Verben aus dem gemeinsamen Wortschatz. Ein generierter Adapter spricht den Port des Hosts an. Hier erfahren Sie, wie Datenquellen, Host-Antworten, Datenzustände, Änderungen und Datenströme zusammenspielen.

## Port

Der Komponente, die mit dem Host kommuniziert, gibt seinen Port an:

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Die Aktionen dieses Komponenten werden als Verb des Wörterbuchs bezeichnet: `refresh`, `save`, `delete`, `load-more`.
- Die Konfiguration erzeugt einen Adapter pro Port. Der Adapter wandelt Verben und deren Inhalte in Absichten des Ports (`sequence`, Objekt `query`, `revisions` nach Codes, `action_id`) um und wandelt Antworten des Ports in Antworten des Wörterbuchs um.
- Die Komponente wird das Inhaltsdatum des Anfrages an den Port niemals gesammelt.
- Die Seite übermittelt den Port dem grundlegenden Aktion `connect-port {port}`. Diese ist jedem Smart-Element vorhanden: der Methode `connectPort(port)`; der Port wird auf der Instanz gespeichert.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Port innerhalb einer Komposition

`connect-port` bei der Komposition verarbeitet den Laufzeit- und nicht die Regeln. Die Assembly speichert den Port und übermittelt ihn jeder Komponente auf jeder Tiefe, deren Manifest einen Port mit diesem `id` deklariert – sowie den Komponenten, die später hinzugefügt werden: den Rollen an jede Eintrag, der durch `if` zurückgegeben wurde, den Komponenten, die beim Öffnen gestartet werden.

- Die Seite übermittelt jeden Port einmal – der oberen Assembly.
- Die Komponente, an die der Port bislang nicht übermittelt wurde, weist `unavailable` mit der Ursache `port-not-connected` auf.
- Die Regel Port enthält nicht: Lesen der Regeln – Daten.

Auf dem Admin-Panel-Display stehen vier Komponenten mit Port auf einem und zwei Ebenen innerhalb von Baugruppen; ohne diese Funktion hätte die Seite den Port jeder Komponente manuell übermittelt.

Das Dictionary benennt Port-Ziele nicht um: Es handelt sich um versionsbasierte Vereinbarungen mit dem Servercode auf der anderen Seite, und eine Umbenennung wäre eine neue, höhere Version des Ports.

### Port im Element deklarieren

Eine Liste, die Daten vom Port empfängt, fragt den Host nur dann, wenn sein Code eingetroffen ist. Auf der kalten Seite dauert dies einige Sekunden, und die Antwort des Ports kommt danach. Wenn die Seite den ersten Anfrage-Liste-Request kennt, gibt sie den Port direkt im Element an – als JSON-Insel innerhalb desselben:

```html
<sf-view id="list" aria-label="Katalog">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …Anfangsansicht des Elements…
</sf-view>
```

| Feld | Was bestimmt |
| :--- | :--- |
| `port` | Portcode; erforderlich |
| `version` | Version des Port; die Version, die der Element ablehnt, wird abgelehnt |
| `url` | Adresse des Ports an einem Standardkabel: `POST {intent, payload, page}`, dieselbe Quelle mit Cookie, Antwort im JSON-Format. Ohne `url` wird der Port aus dem Registrierungsverzeichnis der Seitenport-Liste abgerufen. |
| `capabilities` | Was kann der Port; der Element zeichnet daran noch vor der Antwort, weshalb seine erste Darstellung endgültig ist. |
| `first` | `{intent, payload}` — Aufruf, den der Element zuerst auslöst, ohne `sequence` und `reason`; `body` — Anfragekörper so wie er ist, für seinen Produkt-Adapter |
| `connect` | `false`: Das Kernsystem beginnt erst mit dem Aufruf, der Port schaltet seinen eigenen Seitenadapter ein |
| `csrf` | `"meta:<Name>"`: Inhalt von `<meta name="<Name>">` wird in den Header `X-CSRF-TOKEN` übernommen |

Was macht das Kernel (`SF.EarlyPort`):

1. **Sendet den ersten Aufruf, sobald es erfolgt** – nicht später als DOMContentLoaded, vor dem Code jeder Komponente. Ein später hinzugefügter Element wird beim Erkennen durch den Loader gelesen.
2. **Verbindet den Port selbst.** Sobald ein Element definiert ist, übermittelt das Kernel dem Element den Port über die Aktion `connect-port` in derselben Aufgabe. Ein Code-Blatt dafür wird nicht geschrieben; der von der Seite selbst angeschlossene Port wird vom Kernel nicht beeinflusst.
3. **Gibt einen frühen Antwort einmal ab.** Der erste Aufruf des Elements mit diesem Absicht erhält einen frühen Antwort, sofern Portcode, Version, Absicht und Inhalt der Anfrage (in alphabetischer Reihenfolge, ohne `sequence` und `reason`) übereinstimmen, der Aufruf wurde vor weniger als 10 Sekunden begonnen und die Seite wurde nicht aus dem Cache „rückwärts–vorwärts“ wiederhergestellt. Andernfalls fragt das Element einfach den Port ab, und ein weiterer früherer Aufruf wird abgebrochen. Ein nicht erfolgreicher früherer Aufruf wird wiederholt und wird nie als Fehler des Elements gewertet.
4. **Lädt diesen Element zuerst:** Der Loader fordert zunächst die Regel, die Details innerhalb und ihre Verbindungen an, wobei die Basis sie in einem separaten Paket definiert.

Die Insel bleibt an ihrem Platz: der Element liest aus ihr die Möglichkeiten und den ersten Anfrage. Ein falscher Insel (nicht JSON, keine `port`, `url` nicht eine Zeichenkette) liefert nur eine Warnung in der Konsole – das Element wartet auf den Port, der von der Seite verbunden wird.

**Seite passt nicht.** Der erste Antrag ist genau jener, der die Liste sendet: Seitengröße, die in der Zeile der Seiten angegeben ist, Sortierung und Filter, die der Server für den Benutzer speichert. Das Vorlieben, das nur der Browser kennt (Seitengröße in `localStorage`), kann nicht gedruckt werden – dann melden `first` nichts. Ein Unstimmigkeit führt zu einem zusätzlichen Antrag und gibt niemals fremde Zeilen. Auf dem Stand erschienen die Zeilen 0,3 bis 0,7 Sekunden früher bei fast-4G mit einem verlangsamten Prozessor, der um das Vielfache langsamer ist – mit einem Antrag an den Host.

Das Produkt mit seinem Kabel hinterlässt seinen Adapter: Insel mit `"connect": false` (und `first.body`, `"csrf"`), das Kern nur beginnt, die Anfrage zu senden, während der Adapter vor der Anfrage einen frühen Antwortanspruch stellt:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // Insel ohne url nimmt den Port von hier

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

Weitere Informationen für Entwickler – `docs/developer/early-port.md` in simai/ui-source.

### Erste Antwort und Aktualisierung im Hintergrund

Die Seite kann den ersten Antwortpunkt der Liste zusammen mit HTML – Insel `first-answer` bei `sf-view` im Antwortformat des Ports – drucken und die Liste funktioniert noch vor dem Port. Dann:

- Die Funktionen des Ports sind bis zur Antwort bekannt – entweder aus dem angegebenen Port oder aus `capabilities` neben `first-answer`. Die erste Darstellung ist endgültig: eine erneute Prüfung führt keine Neuprogrammierung der Werkzeugleiste oder der Zeilen aus.
- **Die Nachprüfung fragt nach dem Anfrage, der von der Seite gedruckt wurde**, und nicht nach dem Inhalt aus der Antwort;
- **Die gleiche Antwort ändert nichts:** Die gleiche Version (und ohne Versionen – dann sind es dieselben Einträge, Anzahl und Spalten) beeinflusst den DOM nicht;
- **Ein anderer Antwort aktualisiert nur die geänderten Einträge** nach ihren `id`, pro Frame – ohne Löschen und Neuzeichnen des Blocks und ohne Skelett zwischen ihnen;
- **Suche oder Filter hält die Höhe des Blocks Einträge**, während sie auf eine Antwort warten: Die alten Einträge werden gedämpft, `aria-busy`, danach ändert sich der Inhalt innerhalb eines Frames.

Der gedruckte erste Antwort wird dem Server der Zeit bis zum ersten Byte der Seite zugewiesen (+0,4 s bei einer Anfrage in 400 ms). Wo der Server der Antwort keine Kopie zur Verfügung hat, liefert der angegebene Port die gleichen Zeilen früher. Auf der Larena-Speicherseite erhöht eine erneute Prüfung den Versatz des Layouts von 0,13 auf 0,32; eine leise Wiederholungsprüfung entfernt diesen.

**Daten ohne Anfrage.** Der Port kann Daten selbst senden: wachsende Antwort, neues Nachricht, Fortschritt einer langen Aufgabe. Der Adapter übermittelt sie dem Komponenten, die den Port hält. Die Komponente schreibt ihre Werte und meldet die empfangenen Ereignisse über Ereignisfakten des Flusses (vgl. unten), nicht `change`: `change` meldet Handlungen des Menschen. Jede solche Übermittlung beginnt ihren Ablauf mit einer leeren Ursachenkette.

## Datenquelle

In der Komposition bringt die Komponente die Daten auf der Rolle `source` (in den Beispielen wird sie als `sf-source` bezeichnet; dies ist ein Beispiel, der Tag ist in der Lieferung nicht enthalten). Sie nimmt `collection`, `query`, `filters`, `sort`, `page` und `page-size` auf, fragt den Host über den Port ab, verwendet ausschließlich die neueste Antwort (die Lesungen erfolgen ab `concurrency: latest`) und berechnet den Datenstatus. Über die übermittelten Daten ohne Anfrage sowie über die Ströme informiert sie über Ereignisfakten.

| Wert der Quelle | Baumalkey | Was bedeutet das? |
| :--- | :--- | :--- |
| `items` | `items` | Einträge |
| `total` | `total` | Anzahl der Einträge; `null` — noch nicht gezählt |
| `total-exact` | `total-exact` | `false`, falls `total` näherungsweise |
| `has-more` | `has-more` | Es gibt noch Einträge; der Host sendet sie nicht. |
| `state` | `state` | Zustand der Daten |
| `message`, `reason` | `message`, `reason` | Der Host und sein Code bei jeder Antwort außer `applied` |

- `page` — Seitennummer, beginnend mit 1, `page-size` — Anzahl der Einträge pro Seite, beide Werte werden von `sf-pagination` bereitgestellt; die Seitenweise Navigation liest den Schlüssel des Eintrags `cursor`.
- `sort` — Liste von `[{key, direction}]`, wobei der Hauptspalte zuerst steht, wie dies der Datenrepräsentationsport zurückgibt.
- Neuer Anfrage wird die Seite nicht verschoben: Das Regelung bringt sie auf die erste Seite zurück.

Komponente mit Nebenwirkungen `network` geht nicht durch das Netzwerk: Die Daten kommen ausschließlich über die Quelle oder den Host-Port.

## Seitendaten: `data-sf-source`

Listen und Suche können Daten selbst laden, ohne Code auf der Seite: Das Attribut `data-sf-source` benennt eine Quelle auf dem Server, und die Komponente liest sie im Datenformat von SIMAI Framework (`sf.data` 1.0). Das können [`sf-list`](/de/smart/content/list/), [`sf-list-feed`](/de/smart/content/list-feed/), [`sf-pagination`](/de/smart/navigation/pagination/), [`sf-tree`](/de/smart/navigation/tree/), [`sf-menu`](/de/smart/navigation/menu/), [`sf-gallery`](/de/smart/content/gallery/) und [`sf-search`](/de/smart/composite/search/).

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="Bestellungen" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **Serveradresse** – das Attribut `data-sf-endpoint` am Element, sonst
  `<meta name="sf-data-endpoint">` der Seite. Anfragen gehen per `POST` an diese
  Adresse.
- **Der Datencode wird nur bei gesetztem Attribut geladen.** Eine Seite ohne `data-sf-source`
  lädt ihn nicht herunter und wird wie bisher dargestellt; Daten, die über Eigenschaften und
  Methoden übergeben werden, funktionieren wie bisher.

### Erste Portion in der Seite

Der Server kann die erste Antwort direkt in das Element schreiben – als Insel `<script type="application/json" data-sf-data>`. Sie enthält die Anfrage, ihren Schlüssel `request_key`, die Antwort und die Beschreibung der Quelle. Die Komponente übernimmt die Insel einmal anstelle der ersten Anfrage mit demselben Schlüssel und sendet nichts. Die Insel wird nur als JSON gelesen und nie ausgeführt; die Komponente liest nur ihre eigene Insel – in sich selbst oder die, deren id in ihrem `data-sf-data` genannt ist.

```html
<sf-list label="Briefe" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Rechnung für Dezember", "from": "Buchhaltung"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

`request_key` berechnet der Server nach den Regeln des Formats; eine Liste, deren Schlüssel für das erste Lesen abweicht, übernimmt die Insel nicht und fragt den Server.

### Welches Feld was anzeigt

Ein Eintrag der Quelle wird nach Rollen zu einer Zeile, einem Menüpunkt, einem Baumknoten oder einer Kachel: `title` – Name, `link` – Adresse, `image` – Bild, `caption`, `icon`, `badge`, `description`.

- Die Rollen legt die Quelle selbst in ihrer Ansicht fest (`view.title_field`,
  `view.columns[].role`).
- Ohne Ansicht wird das erste Feld vom Typ `url` zur Adresse, das erste Feld vom Typ
  `file` zum Bild und das erste Feld vom Typ `string` zum Namen.
- Die Seite überschreibt jede Rolle mit dem Attribut
  `data-sf-fields="title:name link:url image:photo"`. Eine Rolle mit einem Feld, das
  im Schema fehlt, wird übersprungen.

### Paginierung neben der Liste

`sf-pagination` mit `data-sf-for="<id>"` folgt der Quelle des Elements mit dieser id: Sie zeigt dessen Seiten, und Seitenwechsel, „Mehr anzeigen“ und Änderung der Seitengröße lesen dieselbe Quelle. Das erste Lesen einer solchen Liste ist die Seite der Paginierung: ihre `page-size` und ihre aktuelle Seite. Eine neue Anfrage setzt die Paginierung auf die erste Seite zurück. Ein Element mit eigenem `data-sf-source` liest das Attribut `data-sf-for` nicht.

### Zustände beim ersten Lesen

| Was mit der Quelle ist | Was zu sehen ist |
|:---|:---|
| erste Seite unterwegs | Ladeanzeige anstelle des Leerzustands: Zeilen-Skeleton bei `sf-list`, Zeile mit Spinner bei Feed, Menü, Baum und Galerie; an der Komponente `aria-busy` |
| Antwort ohne Einträge | normaler [Leerzustand](#leerzustand), kein Fehler |
| Quelle nicht verfügbar (`unavailable`, Netzwerkfehler) | Fehler „… konnte nicht geladen werden“ mit Schaltfläche „Wiederholen“ |
| kein Zugriff (`forbidden`) | „Kein Zugriff“, ohne Wiederholung |
| andere Ablehnung | Satz des Servers, ohne Wiederholung |
| Fehler, wenn Einträge bereits angezeigt werden | Einträge bleiben, Neues wird nicht angezeigt |

„Wiederholen“ zeigt erneut die Ladeanzeige und liest dieselbe Anfrage. Die Komponente meldet den Klick mit dem Ereignis `<tag>-retry`; die Quelle `data-sf-source` wiederholt das Lesen selbst, ohne sie wiederholt der Host die Anfrage. Ein Abbrechen des Ereignisses lässt den Fehler stehen.

Dieselben Zustände gibt es auch ohne Quelle: Der Host schaltet das Laden mit der Einstellung `loading` ein und den Fehler mit der Methode `loadFailed({kind, text})`, wobei `kind` `error` (mit „Wiederholen“), `no-access` oder `refused` (Satz `text`) ist. Die nächsten Daten (`setItems`, `items`) entfernen den Fehler.

`sf-pagination` zeichnet ohne Seitendaten keine Seiten: Sie kennt sie nicht, und eine Vermutung würde eine nicht existierende Seite zeigen. Folgt sie einem anderen Element, zeigt dieses Element den Fehler und „Wiederholen“.

### Suche aus einer Quelle

`sf-search` mit `data-sf-source` beantwortet Suchanfragen selbst aus der Quelle, wenn die Seite keinen eigenen Port angebunden hat:

- eingegebene Wörter gehen als `query.search`, eine verspätete Antwort wird verworfen;
- ein Eintrag wird nach denselben Rollen zum Ergebnis: `title`, `link`, `image`,
  `caption` – Pfad, `description` – Textausschnitt, `icon`, `badge`;
- die Art des Ergebnisses ist das Feld der Rolle `kind` (`data-sf-fields="kind:type"` oder Rolle in
  der Ansicht der Quelle), sonst das Feld `kind` vom Typ `string` oder `enum`;
- meldet die Quelle, dass es mehr Einträge gibt, führt die Zeile „Alle Ergebnisse“ zur
  Adresse `data-sf-more` mit der Anfrage `q=`;
- Filtergruppen erscheinen nur, wenn die Quelle `aggregate` beherrscht und die
  Seite das Gruppenfeld mit dem Attribut `data-sf-scope-field` benannt hat;
- letzte Suchanfragen werden in den persönlichen Einstellungen der Quelle (`search_recent`) gespeichert,
  wenn die Quelle `settings` beherrscht; sonst dort, wo auch die eingebauten
  Suchquellen sie speichern.

Häufige Anfragen, Tippfehlerkorrektur, Vorschau und Befehle gibt es bei der Suche aus einer Quelle nicht: Dafür ist ein eigener Such-Port nötig ([Eigene Ergebnisquelle](/de/smart/composite/search/#eigene-suchquelle)).

## Antworten des Hosts

Auf jede Anfrage des Hosts antwortet dieser mit einem der vier Antworten:

| Antwort | Es bedeutet | In Larena über HTTP |
| :--- | :--- | :--- |
| `applied` | Durchgeführt | 200 |
| `conflict` | Die Aufnahme wurde bereits geändert; hier ist die aktuelle Version | 409 |
| `refused` | kein Zugriff: keine Berechtigungen oder ungültige Daten; mit Grund | 422 |
| `unavailable` | Der Host hat keine Antwort gegeben oder die Möglichkeit besteht nicht. | das Rest, beispielsweise 503 |

Der Host sendet den Status nicht: Er antwortet, der Quell ist jedoch der Antwort im Status. Die Ursachen werden ohne Unterschied `-` und `_` verglichen: `access-denied` und `access_denied` sind eine Ursache, da der Standardhost und Larena sie unterschiedlich formulieren.

Der fünfte Ausgang wird von der wartenden Seite selbst aufgezeichnet, der Host sendet ihn nicht:

- **`cancelled`** — die Person hat die Pause verursacht, der neue Start oder der Instanz wurde entfernt. Dies ist ein Handlung, kein Fehler: Der „sonst“-Fall wird nicht ausgeführt, und der Status der Liste bleibt unverändert.
- Die wartende Seite schreibt zwei Gründe: `busy` – bei `refused`, wenn die Regel mit `drop` die Bitte ablehnte, während der vorherige Start lief; `timeout` – bei `unavailable`, wenn das Warten länger als der `timeout` war.

## Die sieben Datenzustände

`idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable` — der Datenzustand ist immer eines der sieben, und der Komponente wird jeder Zustand einzeln angezeigt.

| Antwort des Hosts | Status |
| :--- | :--- |
| `applied` mit Einträgen | `ready` |
| `applied` ohne Einträge | `empty` |
| `refused` mit Grund für den Zugriff (ohne Grund, `forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` mit jeder anderen Ursache (`query_invalid`, `sort_invalid`, `settings_invalid`, `view_unknown` und andere) | `error` von `message` Host; die Werkzeugleiste und der Abfrage bleibt |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Netzwerkfehler, HTTP 5xx | `error` |

:::diagram {engine=mermaid title="Sieben Datenzustände: Nach loading bestimmt die Antwort des Hosts den Folgezustand. Eine neue oder wiederholte Anfrage führt erneut zu loading."}
flowchart LR
    idle(["idle"]) -- "Anfrage" --> loading(["loading"])
    loading --> ready(["ready – Einträge vorhanden"])
    loading --> empty(["empty – keine Einträge"])
    loading --> refused(["refused – Zugriff verweigert"])
    loading --> error(["error – Fehler bei der Verarbeitung"])
    loading --> unavailable(["unavailable – keine Antwort vom Host"])
:::

- `idle` — noch nicht gefragt, `loading` — warten auf Antwort.
- »Noch geladen« ist kein Zustand: Es ist `has-more` zusammen mit dem fortschreitenden `load-more`.
- Wenn einem geöffneten Gespräch der Zugriff entzogen wird, löscht `refused` im Nachrichtenverlauf und im Eingabefeld auch den Entwurf und noch nicht versandte Einträge.

### Leerzustand

Liefert der Host eine leere Antwort, zeigt die Datenkomponente einen [Leerzustand](/de/smart/feedback/empty-state/) an. Alle Komponenten verwenden dafür denselben Baustein `<sf-empty-state>`. Während der Anfrage erscheint ein Ladeplatzhalter. Nach der Antwort wird er durch Inhalte oder den Leerzustand ersetzt. Die Komponente kennt die Host-Antwort und die aktiven Such- und Filtereinstellungen. Sie kann daher den passenden Grund ohne zusätzliche Konfiguration anzeigen.

| Datenstatus | Ursache (`kind`) | Aktion |
| :--- | :--- | :--- |
| `refused` | `no-access` | — |
| `error`, `unavailable` | `error` | «Wiederholen» – der gleiche Antrag noch einmal |
| `empty`, Suchfunktion oder Filter aktiviert | `nothing-found` | «Suchen löschen», «Filter zurücksetzen» oder «Suche und Filter zurücksetzen» – je nachdem, was aktiviert ist |
| `empty`, Suche und Filter sind nicht verfügbar | `no-data` | «Erstellen», falls die Anwendung das Erstellen zulässt |

- **Vollständige Form** – Symbol, Überschrift, Erklärung und Aktionen – für Tabelle, Panel und ganze Seite; die Größenangabe folgt der Größe des übergeordneten Elements. Die Überschrift ist eine echte Überschrift der Drittelstufe; eine andere Stufe bestimmt `heading-level`.
- **Kompakte Form** (`layout="inline"` oder `size="1/3"`) – eine Zeile mit der Höhe 1/2, ohne Header und mit maximal einer Aktion-Link – für Menüs, Dropdown-Listen und Suchfunktionen. Innerhalb der Liste (`listbox`, `menu`) wird sie außerhalb des Listenelements platziert, damit die Pfeile sie überspringen.
- Standardtexte auf der Seite der Sprache: „Noch nichts vorhanden“, „Keine Ergebnisse gefunden“, „Zugriff verweigert“, „Laden fehlgeschlagen“.
- „Keine Ergebnisse gefunden“ und Fehler werden dem Bildschirmdiktor höflich mitgeteilt, während ein Fehler nach einer Handlung sofort (`role="alert"`) angezeigt wird. Der Komponente, die selbst den Fehler meldet, wird das leere Zustandsfeld `live="off"` zugewiesen.

## Änderungen und Konflikte

Ein Änderung erhält ebenfalls eine Antwort, nicht ein Zustandsänderung: `applied`, `conflict`, `refused` oder `unavailable`.

**Änderungen** sind Verben, die die Hostdaten verändern: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, `read`. Die übrigen Verben lesen oder handeln am Ort. Änderungen werden niemals mit `concurrency: latest` gestartet: ein abgebrochener Änderungsprozess wurde bereits auf dem Host ausgeführt.

- Jede Änderung enthält `revision` Aufzeichnung – eine Version zum Vergleich und zur Ersetzung. Ein erneutes Speichern speichert die **ursprüngliche** Version; große Änderungen tragen `revisions` nach Codes.
- `client-key` — konstanter Schlüssel für Änderungen: Wiederholung mit dem gleichen Schlüssel führt zu derselben Änderung. Der Schlüssel bestimmt die Quelle, nicht die Regel.
- **Eine Version pro Datensatz.** Alle Bereiche eines Datensatzes teilen dieselbe Version. `group.load` liefert die Version des gesamten Datensatzes. Mit ihr wird `group.save` verglichen. Ein Bereich hat keine eigene Version. Wer mit einer veralteten Version speichert, erhält `conflict` mit der aktuellen Version. So arbeiten der Port `simai.property-view-port` und die darauf basierende Komponente `sf-view-properties` aus dem Set `view`. Unterstützt der Host `group-load` nicht, wird `record.load` einmal pro Version verwendet. Siehe [Ein einzelner Bereich eines Datensatzes](/de/guide/smart-components/first-paint/#ein-einzelner-bereich-eines-datensatzes).
- `conflict` kommt mit der aktuellen Version. Falls diese nicht vorhanden ist (so antwortet der Datensatz-Präsentations-Port 1.12), wird die Liste neu geladen.
- Der massenartige Konflikt trägt `conflicts [{id, current-revision}]`, und die veränderte Zahl — `current-total`. Larena sendet `conflicts` als Objekt `{id: revision}`; die Quelle liest beide Formen.
- `refused` mit `confirm_required` trägt `confirm {summary, digest}`. Änderungen werden nach der Antwort der Rolle `confirm` ab `confirm: <digest>` wiederholt – und das massenmäßige Ändern von `apply` ebenfalls.

## Zwei Antwortformen

Die Quelle liest beide Antwortenformate der Ports:

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "Die Aufzeichnung wurde geändert"}
```

Erste – beim Datenanzeigeport, zweite, flach – beim Eigenschaftsansichtport. Die Abfragen des Datenanzeigeports enthalten `sequence` und das Objekt `query`; sie werden vom Adapter, nicht vom Komponenten, formuliert.

## Datenströme

Der wachsende Antwort (Antwort des KI-Systems), die Datei-Ladung und die lange Aufgabe folgen einer einzigen Schema. Der Komponente, die den Port hält, meldet den Datenstrom anhand von Fakten, und jeder trägt `id` Einträge.

| Fakt | Das Wort | Was bedeutet das? |
| :--- | :--- | :--- |
| `begun {id}` | begonnen | Der Strom ist gestartet; bei der Eintragung `growing` — ja |
| `chunk {id, …}` | Teil | Kammt ein Teil: Text oder `done` und `total` der Upload- oder Aufgabe-Verarbeitung |
| `completed {id}` | abgeschlossen | Der Strom ist vollständig beendet worden. |
| `failed {id, reason, message}` | Es konnte nicht erfolgen. | Der Strom ist aufgrund eines Fehlers beendet worden |
| `cancelled {id}` | stornoiert | Der Strom wurde von einem Menschen gestoppt oder die Instanzbereich ist beendet worden. |

:::diagram {engine=mermaid title="Ein Datenstrom beginnt, liefert Teilstücke und endet genau einmal – durch Abschluss, Fehler oder Abbruch."}
flowchart LR
    start(["begun"]) --> growing["Ausgabe läuft: Teile kommen als chunk an, growing ist aktiv"]
    growing -- "completed" --> done["Abgeschlossen"]
    growing -- "failed" --> failed["Fehlgeschlagen"]
    growing -- "cancelled" --> cancelled["Abgebrochen"]
:::

- Fakt des Starts des Datenstroms – `begun`: Der Name `started` ist dem Basiswert des Elements „Assembly, die ihn gestartet hat“ zugeordnet.
- Der Strom beendet genau einen der Fakten `completed`, `failed` und `cancelled`, und `growing` wird falsch. Die Liste bleibt dabei `ready`, und die wachsende Aufzeichnung wird mit `aria-busy` gezeichnet.
- Die Aktion, die den Datenstrom (`submit`, `attach`) startet, reagiert dann, wenn der Datenstrom gestartet wurde, nicht, wenn er beendet wurde. Regeln, die ein Ende benötigen, hören auf `completed`, `failed` oder `cancelled`.
- `cancel {id}` bittet den Host, zu stoppen. Wenn der Host dies nicht kann, beendet der Komponente das Warten: Der Wachstum wird nicht mehr angewendet und der Datenstrom wird beendet `cancelled`.
- Jeder Abschnitt ändert die Aufzeichnung per Code. Die Version der Aufzeichnung steigt mit jedem Abschnitt, oder die Liste deklariert `changes: content` – siehe [Aufzeichnungen: Zeilen und Knoten](/de/guide/smart-components/entries/#große-datenmengen).
- Jeder eingereichte Abschnitt ist ein Zug.

**Chat.** Der Chat verfügt über eigene Regeln für die Wartezeit auf eine Antwort des Assistenten. `stop {conversation, id?}` bedeutet „Warten beenden“: nach `applied` unterbricht die Quelle die Anzeige des Wachstums der Antwort, die Aufzeichnung erhält `wait: stopped` und der Datenstrom endet `cancelled`. Der Server kann dabei die Antwort ergänzen. Das eigene Abschließen der Erstellung ist eine Funktion des Ports `reply-cancel`, die von `cancel {id}` angefragt wird. Das Feld `wait` akzeptiert `delayed`, `stopped`, `network` oder `none`; `null` wird als `none` interpretiert.

## Ungefähre Anzahl mit „~N“

Wenn der Host die Einträge annähernd (`total-exact: false`) berechnet, wird die angegebene Zahl als „~N“ interpretiert: „~1 240 Einträge“. Solange die Zahl ungefähr ist, wird keine Aktion auf allen Einträgen im Filter ausgeführt: Dazu benötigt man eine bestätigte Zahl, angewendete Filter und die Möglichkeit `bulk-under-filter`.

## Siehe auch

- [Builds](/de/guide/smart-components/assemblies/) – als Quelle verbunden über Schlüssel.
- [Regeln](/de/guide/smart-components/rules/) – Warten auf eine Antwort des Hosts, Zweig „sonst“ und gleichzeitige Startvorgänge.
- [Namens- und allgemeine Wörter](/de/guide/smart-components/names/) — Verben und ihre Port-Ziele.
