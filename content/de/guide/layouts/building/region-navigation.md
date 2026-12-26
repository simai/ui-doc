---
title: "Navigation zwischen Seitenbereichen"
description: "Bei einem Linkaufruf aktualisiert `SF.RegionNavigation` nur den Inhaltsbereich. Der Seitenrahmen und seine Komponenten bleiben erhalten."
---

# Navigation zwischen Seitenbereichen

Menü, Profil und Kopfzeile bilden den **Rahmen** einer Arbeitsoberfläche. Bei der Navigation innerhalb dieses Rahmens kann die Seite nur den Inhaltsbereich austauschen. Dafür stellt der Framework-Kern `SF.RegionNavigation` bereit. Das Objekt ist nach dem Laden von `core.js` verfügbar und wird durch die Seite aktiviert. Die Antwort für den betreffenden Bereich liefert der Server des Produkts gemäß dem Vertrag des Frameworks.

## Aktivierung

Die Seite enthält eine Navigation, die einmal angezeigt wird, mit Angabe der Bereichsbezeichnung, seiner Position auf der Seite, dem Anfragenkopf und der Umhüllungsversionsmarke:

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…Menü und Profil…</header>
<main id="shop-content">
  <h1>Bestellungen</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Konfiguration | Was bestimmt | Standardmäßig |
| :--- | :--- | :--- |
| `region` | Der Name der Bereich, den die Navigation fordert; der Server gibt ihn in der Antwort zurück | `content` |
| `root` | Selektor oder der selbst Element der Bereichsseite | pflichtig |
| `header` | Name des Anforderungsheaders, der der Seite die Bereiche angibt; Wert des Headers – Name des Bereichs | pflichtig |
| `revisionMeta` | Name `<meta>`, in dem `content` die Schichtrevisionsprüfung enthalten ist | pflichtig |
| `scope` | Anfang des Weges: Die Navigation wählt nur Adressen aus, deren Weg von ihm beginnt. | `/` |
| `onFullLoad` | Funktion `(url, reason)`, die anstelle einer vollständigen Seite-Ladevorgangs aufgerufen wird | — |

Ohne `root`, `header` oder `revisionMeta` wirft der Aufruf `TypeError` aus. Ein wiederholter `enable()` ersetzt die früheren Einstellungen. Der Header- und Labelname wird vom Produkt gewählt; der Framework kennt die Produktnamen nicht.

## Welche Links zur Bereichsnavigation gehören

Die Navigation erfolgt mit einem normalen Klick der linken Maustaste auf `a[href]` ohne Tastenkombinationen `Ctrl`, `Cmd`, `Shift` und `Alt`, wenn die Adresse:

- auf derselben Quelle wie die Seite;
- befindet sich unter `scope`;
- führt nicht zum Anker auf dieser gleichen Seite.

Dem Browser bleiben Links mit `download`, Links mit `target`, die von `_self` abweichen, Links innerhalb eines Elements mit dem Attribut `data-full-load` sowie Klicks, die bereits von anderen Codeabschnitten verarbeitet wurden (`preventDefault()`).

```html
<a href="/admin/orders">Bestellungen</a>            <!-- Die Bereiche ändern sich. -->
<a href="/admin/reports" data-full-load>Berichte</a> <!-- Die ganze Seite wird geladen. -->
```

## Serveranfrage und Antwort

Die Navigation sendet `GET` an die Adresse des Links mit den Cookies dieser Website und zwei Headers: einen Header aus `header` mit dem Wert `region` und `Accept: application/json`. Der Server antwortet mit dem Status 200 und einem JSON mit dem Typ `application/json`:

```json
{
  "region": "content",
  "html": "<h1>Bestellungen</h1><shop-order-list></shop-order-list>",
  "title": "Bestellungen – Laden",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Feld | Was bedeutet |
| :--- | :--- |
| `region` | Name der Region; muss dem `region` aus den Einstellungen entsprechen |
| `html` | Markierungsbereich, Zeile |
| `title` | Überschrift des Dokuments nach dem Wechsel; optional |
| `assets` | Ressourcen des Bereichs: `href`, `kind` (`css` oder `javascript`) und optional `key`, der dem Attribut `data-sf-asset` zugeordnet ist; optional |
| `shell_revision` | Prüfung der Hülle, Zeile für Zeile; muss der Revision in der `<meta>` Seite entsprechen |
| `url` | die Adresse, die in die Geschichte aufgenommen wird; falls sie nicht vorhanden ist oder auf einer anderen Quelle liegt, wird die Adresse des Links in die Geschichte aufgenommen. |

Die Bereichsüberschrift hat die gleiche Adresse und liefert eine normale HTML-Seite. HTML- und JSON-Antworten befinden sich an derselben Adresse, weshalb der Server `Vary` mit dem Namen der Bereichsüberschrift setzt, um den Cache nicht zu verunreinigen. Das Umleiten zum Login bleibt ein Umleiten: die Navigation erkennt es und lädt die Seite vollständig.

## Wann die gesamte Seite neu lädt

Die Navigation lässt niemals eine Seite halb ersetzt auf dem Bildschirm anzeigen. Die Seite wird vollständig geladen, wenn:

- Die Revision der Oberfläche im Antwort ist von der Revision der Seite abweichend – es handelt sich also um eine Änderung der Oberfläche.
- Status der Antwort ist nicht 200, Antwort wurde über Umleitung empfangen oder ihr Typ ist `application/json`;
- Antwort enthält eine andere Region, `html` ist kein String, es gibt keine `shell_revision` oder `assets` ist keine Liste;
- Antwort wurde nach 15 Sekunden nicht empfangen oder die Anfrage wurde mit einem Fehler beendet;
- Auf der Seite ist kein Element der Gebietszone oder `<meta>` mit Revision vorhanden.

Bevor die volle Ladung auf `document` erfolgt, tritt das Ereignis `sf-region-fallback` von `detail: {url, reason}` auf. Wenn `onFullLoad` festgelegt ist, wird es ausgelöst, und die Seite bleibt an ihrem Platz.

## Ablauf der Navigation

1. Bei `document` tritt ein abbrichtes Ereignis `sf-region-navigate` mit `detail: {url, region}` ein. `preventDefault()` hebt den Übergang auf.
2. Unvollendeter vorheriger Anfrage wird abgebrochen; nur der letzte wird verwendet.
3. Wenn die Antwort länger als 150 ms verlangsamt wird, erhält die Region `aria-busy` und der Skelett `data-sf-region-loading`; die Hülle bleibt unverändert.
4. Die Stylesheets der Bereiche werden vor der Ersetzung geladen, weshalb das neue Inhalt ohne Formatierung nicht angezeigt wird.
5. Die Adresse wird in die Geschichte aufgenommen, der Inhalt der Bereichszone wird ersetzt – im View Transition, falls der Browser dies unterstützt und der Benutzer das Verlangsamen der Animation nicht angefordert hat. Die entfernten Elemente werden deaktiviert und geben ihre Routen, Listener sowie Timer frei. Der Dokumentkopf wird aus `title` abgerufen.
6. Die Skripte der Bereiche werden nach dem Austausch geladen und ihre Elemente erwecken an ihrem Platz.
7. Die Scrolle geht an das Anfang, der Fokus liegt auf dem ersten `h1`-Bereich (er erhält `tabindex="-1"`, falls keiner vorhanden ist).
8. Beim `document` tritt das Ereignis `sf-region-load` von `detail: {url, region, title}` ein.

## Ressourcen einmalig laden

Die Ressourcen einer Zone sind `assets` aus der Antwort und die Tags `<link rel="stylesheet">` und `<script src>` innerhalb von `html`. Die Navigation entfernt sie aus der Markierung und lädt sie selbst: Jeder Pfad wird pro Lebensdauer der Seite nur einmal geladen. Ein Ressourcendatei, der bereits auf der Seite geladen wurde, wird nicht erneut angefordert; zwei Zonen mit derselben Datei warten auf den gleichen Anforderungsprozess. Ein eingebauter `<script>` ohne `src` aus der Zone-Markierung wird entfernt und ausgeführt nicht: Der Code der Zone kommt als Dateien.

Wenn die Datei nicht hochgeladen wurde, wird der Bereich dennoch angezeigt, und der Komponente, der die Datei benötigt wurde, wird ihr Zustand angezeigt.

## Zurück und vorwärts

Jeder Eintrag in der Seitenhistorie, einschließlich jenen, mit denen die Seite geöffnet wurde, wird durch die Navigation markiert. „Zurück“ und „Vorwärts“ fordern erneut den Bereich an der URL des Eintrags und ersetzen ihn durch denselben Pfad; „Zurück“ setzt die Scrollposition des Eintrags zurück. Die Navigation übernimmt die Wiederherstellung der Scrollposition (`history.scrollRestoration = 'manual'`).

## Programmierungsbasierter Ansatz zur Steuerung

| Mitglied | Was tut? |
| :--- | :--- |
| `enable(options)` | beinhaltet Navigation; gibt `true` zurück |
| `navigate(url)` | wechselt auf die Adresse so wie über die Link; gibt das Versprechen `true` zurück, wenn der Bereich ersetzt wird, und `false`, wenn der Wechsel abgebrochen oder die Seite vollständig geladen wird. Ohne aktivierte Navigation öffnet er einfach die Adresse. |
| `disable()` | entfernt Klick- und History-Handler und unterbricht den nicht abgeschlossenen Anfrageprozess |
| `enabled` | `true`, solange die Navigation aktiv ist |

| Ereignis | `detail` | Wenn |
| :--- | :--- | :--- |
| `sf-region-navigate` | `{url, region}` | vor der Anfrage; abbrechbar |
| `sf-region-load` | `{url, region, title}` | Gebiet ersetzt, Skripte geladen, Fokus auf dem Header |
| `sf-region-fallback` | `{url, reason}` | vor der vollständigen Laden der Seite |

Alle drei Ereignisse treten zu `document` statt.

## Siehe auch

- [Interfaceteile](/de/guide/layouts/building/interface-fragments/) – was in der Region ist und wie Teile Ressourcen freigeben.
- [Typen von Routenwerten](/de/guide/layouts/reference/value-types/) — `navigation`: Übergang in einen Bereich als Routenwert.
- [Wie der Loader](/de/guide/connection/loader/) funktioniert – wenn jeder `SF.*` verfügbar ist.
- [Interfaceteil (`simai.interface-fragment`)](/de/guide/standards/map/#oberflächenfragment-simai-interface-fragment) — Anforderungen `region-navigation` und `full-load-fallback`.
