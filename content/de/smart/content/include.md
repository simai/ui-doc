---
title: "Seitenfragment per URL"
description: "Lädt ein Seitenfragment sofort oder in der Nähe des sichtbaren Bereichs. Unterstützt einen Ladeplatzhalter und erneute Versuche nach Fehlern."
---

# Seitenfragment per URL

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

Die Komponente lädt Inhalte, die der Server separat ausliefert, etwa einen Nachrichtenblock, eine auf dem Server zusammengestellte Liste oder einen Abschnitt weiter unten auf der Seite, den Sie erst beim Scrollen laden möchten.

## Beispiel

:::example {id="smart-components/include/overview" label="Nachrichten"}
:::

Der obere Block lädt Nachrichten von einer Adresse. Das untere Fragment enthält Komponenten, die automatisch starten.

## Markup

Das Fragment benötigt nur eine Adresse:

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` gibt die Adresse des Fragments an. Wie bei einem Link wird eine relative Adresse von der Seite aus aufgelöst. Ein neues `src` lädt ein Fragment anstelle des bisherigen. Ist `src` leer, bleibt der Platzhalter stehen und es gibt keine Anfrage. Einen eigenen Ladeplatzhalter übergeben Sie im Slot `placeholder`:

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Nachrichten werden geladen …</p></div>
</sf-include>
```

## Zustände

### Laden

`lines` • Standardwert `3` • [Referenz](#attribute)

Während des Ladens zeigt die Komponente einen [Ladeplatzhalter](/de/smart/feedback/skeleton/) mit `lines` Zeilen. Er hat 1 bis 20 Zeilen, standardmäßig 3. Die letzte Zeile ist kürzer. Ohne Adresse bleibt der Platzhalter sichtbar. Inhalt im Slot `placeholder` ersetzt den eingebauten Ladeplatzhalter.

Bei einem erneuten Ladevorgang erscheint der Platzhalter wieder. Wenn die Höhe des Fragments bekannt ist, geben Sie sie mit `--sf-include-min-block-size` an. So verschiebt sich die Seite beim Einfügen des Fragments nicht.

:::example {id="smart-components/include/state-loading" label="Ladeplatzhalter mit vier Zeilen"}
:::

### Fehler

Bei einem Netzwerkfehler, einer CORS-Ablehnung oder einem HTTP-Status außerhalb von 200–299 erscheint eine Zeile mit Symbol, dem Hinweis „Dieser Teil der Seite konnte nicht geladen werden.“ und der Schaltfläche „Erneut versuchen“. Die Schaltfläche ruft `refresh()` auf.

:::example {id="smart-components/include/state-error" label="Adresse ohne Antwort"}
:::

## Verhalten

### Ladezeitpunkt

`load` bestimmt, wann die Anfrage gesendet wird:

- `now` (Standardwert) startet sofort, sobald sich das Element auf der Seite befindet.
- `view` startet einmal, sobald sich der Block bis auf 200 px an den sichtbaren Bereich nähert. Kann der Browser die Sichtbarkeit nicht verfolgen, lädt das Fragment sofort.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Eingefügter Inhalt

Die Komponente liest die Antwort als Text und fügt sie als HTML ein. Bei einem vollständigen Dokument verwendet sie `<body>`.

- **Skripte werden nicht ausgeführt.** Code in `<script>`, Ereignisattribute wie `onclick` und Adressen mit `javascript:` werden entfernt. Nur JSON mit Einstellungen bleibt erhalten (`<script type="application/json" data-sf-settings>`). Die Komponenten des Fragments lesen daraus ihre Daten. Legen Sie interaktives Verhalten in den Komponenten ab.
- **Komponenten starten automatisch.** Smart-Komponenten, Komponenten auf Basis von CSS-Klassen und Utility-Klassen werden genauso geladen und angewendet wie auf der übrigen Seite.
- **Die Komponente setzt vertrauenswürdiges HTML voraus.** Das Fragment soll Markup der eigenen Website enthalten. Bereinigen Sie HTML aus nicht vertrauenswürdigen Quellen mit [`SF.sanitizeHtml`](/de/guide/functions/text/sanitize-html/).

### Anfrage

Die Komponente ruft `fetch(src)` mit `credentials: 'same-origin'` und dem Header `Accept: text/html` auf. Anfragen an den Ursprung der Website enthalten die Cookies der Seite. Andere Ursprünge müssen die Anfrage per CORS erlauben und erhalten keine Cookies. Es läuft immer nur eine Anfrage. Ein neues `src`, `refresh()` oder das Entfernen des Elements bricht die laufende Anfrage ab. Der Server prüft die Zugriffsberechtigung und liefert das Markup oder einen ablehnenden Statuscode.

### Erneut laden

`refresh()` lädt das Fragment erneut und gibt ein Promise zurück. Das Ergebnis lautet `{outcome: 'applied'}`, `{outcome: 'refused', reason}` mit dem Grund `no-src`, `network` oder `http`, oder `{outcome: 'cancelled'}`, wenn eine andere Anfrage startet oder das Element entfernt wird. Eine Schaltfläche auf der Seite kann die Methode ohne Skript über `data-sf-action="<id>.refresh"` aufrufen.

### Ereignisse

- `sf-include-loaded` – `{src, status}`. Das Fragment steht bereits auf der Seite. Ein Listener findet es im Element.
- `sf-include-load-failed` – `{src, status, reason}`. `reason` ist `network` (`status` ist `null`) oder `http` (`status` enthält den HTTP-Statuscode).

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Nachrichten konnten nicht geladen werden', event.detail.status);
});
```

## Barrierefreiheit

- Während des Ladens hat der Bereich `aria-busy="true"`.
- Die Fehlermeldung steht in einem höflichen Live-Bereich, damit ein Screenreader sie ankündigt.
- Lag der Fokus auf „Erneut versuchen“, bleibt er beim erneuten Laden im Bereich der Komponente.
- Überschriften und Landmarken des Fragments müssen die Gliederung der Seite fortsetzen. Das Fragment wird wie gewöhnliches Markup eingefügt.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `src` | Zeichenfolge | leer | — | Adresse des Fragments, das der Server als HTML liefert. Standardmäßig wird derselbe Ursprung verwendet. Ein anderer ist möglich, wenn der Server CORS erlaubt. Eine neue Adresse lädt ein anderes Fragment. Eine leere Adresse löst keine Anfrage aus und der Platzhalter bleibt sichtbar. |
| `load` | Zeichenfolge | `now` | `now`, `view` | Bestimmt den Ladezeitpunkt. Mit `now` sofort, sobald sich das Element auf der Seite befindet. Mit `view` einmal, sobald sich das Fragment bis auf 200 px an den sichtbaren Bereich nähert (per IntersectionObserver, andernfalls sofort). |
| `lines` | ganze Zahl | `3` | 1 bis 20 | Zeilen des Ladeplatzhalters, wenn die Seite keinen eigenen vorgibt. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `refresh()` | Objekt | Lädt `src` unabhängig von `load` sofort erneut. Das Ergebnis ist `applied` bei Erfolg, `refused {reason: no-src \| network \| http}`, wenn die Adresse fehlt oder die Anfrage fehlschlägt, und `cancelled`, wenn ein anderes `src` gesetzt, `refresh()` erneut aufgerufen oder das Element entfernt wird. Die Schaltfläche „Erneut versuchen“ ruft die Methode im Fehlerzustand auf. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | Das Fragment steht auf der Seite. `src` ist die übergebene Adresse und `status` der HTTP-Status. Das Ereignis folgt auf das Einfügen, damit Listener das Markup im Element finden. |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | Das Fragment fehlt. `reason` ist `network` bei einem Netzwerk- oder CORS-Fehler, mit `null` als Status, oder `http`, wenn der Server einen Status außerhalb von 200–299 liefert. Das Element zeigt den Fehler mit „Erneut versuchen“ an. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-include>`, Vertrag `smart.include`, Version `1.2.4` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft, in Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Beim Laden des Komponentencodes ist ein blockförmiger Platzhalter sichtbar (der Server setzt `data-sf-skeleton="block"`). Solange die Daten fehlen, zeigt die Komponente ihren eigenen Platzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Keine eigene Rolle für Screenreader. Die Komponente vergibt den Namen selbst. Bei einem Fehler gelangt der Fokus mit `Tab` zu „Erneut versuchen“. `Enter` oder die Leertaste aktivieren die Schaltfläche. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/include` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-include` |

## Siehe auch

- [Ladeplatzhalter](/de/smart/feedback/skeleton/) – Standardplatzhalter.
- [Animationstyp](/de/utilities/animation/animation-type/) – Einblenden des Blocks beim Erscheinen im sichtbaren Bereich.
