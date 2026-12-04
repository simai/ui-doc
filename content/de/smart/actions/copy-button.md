---
title: "Kopierschaltfläche"
description: "Kopiert einen Wert oder Elementtext in die Zwischenablage und meldet das Ergebnis mit Symbol und zugänglicher Rückmeldung."
---

# Kopierschaltfläche

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

Mit einer Kopierschaltfläche legen Sie etwa einen Schlüssel, Befehl oder Link in die Zwischenablage. Das Symbol wechselt kurz zu einem Häkchen. Screenreader geben das Ergebnis aus.

Die [Klassen zum Kopieren](/de/components/actions/clipboard/) beschreiben statisches Markup ohne Smart-Komponente.

## Beispiel

Aktivieren Sie die Schaltfläche neben einem Wert. Das Symbol wechselt kurz zu einem Häkchen. Im Protokoll unter dem Beispiel sehen Sie, welcher Text kopiert wurde.

:::example {id="smart-components/copy-button/overview" label="Verbindungsdaten" preview=sandbox log_console=true log_open=false}
:::

Geben Sie die Textquelle und einen Namen an, wie in dieser Befehlszeile:

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Befehl kopieren"></sf-button-copy>
```

## Geeignete Einsatzfälle

- **Wert zur Weiterverwendung.** Schlüssel, Kennungen, Befehle oder Links zu Datensätzen müssen häufig an anderer Stelle eingefügt werden.
- **Langer oder schwer markierbarer Text.** Eine Schaltfläche erleichtert die vollständige Auswahl.
- **Eindeutige Beschriftung.** Geben Sie mehreren Schaltflächen unterscheidbare Namen wie „Befehl kopieren“.

## Alternativen

- **Ein Ziel öffnen.** Verwenden Sie einen [Link](/de/smart/content/reference-link/) oder eine [Schaltfläche mit URL](/de/smart/actions/buttons/).
- **Kurzer Text.** Eine Zahl, ein Name oder ein einzelnes Wort lassen sich meist direkt markieren.
- **Inline-Code.** Aktivieren Sie das Kopieren am Container mit `data-sf-code-copy`. Eine eigene Schaltfläche ist überflüssig. Siehe [Inline-Code kopieren](/de/guide/functions/actions/code-copy/).

## Häufige Aufgaben

### Quelle auswählen

`value`, `target` • [Attributreferenz](#attribute)

Wählen Sie genau eine Quelle: `value` enthält den zu kopierenden Text. `target="#id"` verweist auf ein Feld oder ein Element mit dem Text. Das Beispiel oben verwendet für alle drei Werte `target`, sodass Anzeige und Zwischenablage übereinstimmen. Wenn die Seite den vollständigen Wert nicht zeigt, verwenden Sie `value`:

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Kopieren" label="Befehl kopieren"></sf-button-copy>
```

Die Komponente liest die Attribute bei jedem Kopiervorgang neu. Sie können die Quelle daher auch nach dem Rendern ändern.

### Gesamten Feldwert kopieren

`target` • [Attributreferenz](#attribute)

Platzieren Sie die Schaltfläche am Ende eines Feldes und verweisen Sie mit `target="#id"` auf dessen Kennung. Die Komponente kopiert den vollständigen Feldwert, selbst wenn nur ein Teil auf den Bildschirm passt. Unter dem Beispiel sehen Sie den kopierten Text.

:::example {id="smart-components/copy-button/field" label="Feldwert" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Codeblock ohne Zeilennummern

`target` • [Attributreferenz](#attribute)

Verweist `target` auf einen Codeblock, gelangt nur der Code in die Zwischenablage. Sichtbare Zeilennummern bleiben auf der Seite. Dieses Beispiel blendet den Blockkopf mit `data-chrome="none"` aus und platziert die Schaltfläche über dem Code. Darunter erscheint das Kopierergebnis.

:::example {id="smart-components/copy-button/code" label="Codeblock" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

Ein Codeblock mit eigenem Kopf enthält bereits eine Schaltfläche „Code kopieren“. Verwenden Sie in diesem Fall die vorhandene Schaltfläche.

### Mehrere Kopierschaltflächen

`label` • [Attributreferenz](#attribute)

Geben Sie jeder Schaltfläche einen eindeutigen Namen. Über die Schaltflächenliste eines Screenreaders lässt sich dann erkennen, welcher Wert jeweils kopiert wird.

:::example {id="smart-components/copy-button/names" label="Schaltflächennamen" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bestehende Schaltfläche erweitern

`data-sf-copy`, `data-sf-copy-target`

Auch ein natives `<button>`, ein `sf-button` oder ein `sf-button-icon` kann kopieren. Setzen Sie `data-sf-copy="Text"` oder `data-sf-copy-target="#id"`. Eine zusätzliche Klasse ist nicht erforderlich. Wie bei der Kopierschaltfläche erscheinen für zwei Sekunden ein Häkchen und die Ansage „Kopiert“. Verweigert der Browser den Zugriff, wird der Text mit einem Tastaturhinweis markiert. Diese Attribute eignen sich für vorhandene Schaltflächen, etwa eine beschriftete Aktion in der Werkzeugleiste oder ein Symbol in einer Tabellenzeile.

:::example {id="smart-components/copy-button/attribute" label="Kopierattribute" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Bestellnummer kopieren" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Installationsbefehl kopieren" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

Die Schaltfläche meldet Erfolg über `sf:copy-success` (`text`, `method`) oder einen Fehler über `sf:copy-error` (`code`). Das Beispiel protokolliert beide Ereignisse. Der Name der Schaltfläche sollte auch hier den zu kopierenden Inhalt erkennen lassen.

Das [Rezept zum Kopieren](/de/recipes/notify/copy/) zeigt Beispiele für Felder, Tabellen und Codeblöcke.

## Darstellung

### Darstellung der Schaltfläche

`appearance` • Standardwert `ghost` • [Attributreferenz](#attribute)

Die Darstellungsform bestimmt, wie stark die Schaltfläche neben dem Wert hervortritt.

:::example {id="smart-components/copy-button/appearance" label="Darstellungsformen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `ghost` | Im Ruhezustand ohne Füllung oder Rahmen. Passt neben Werte in einer Zeile, Tabelle oder Kopfzeile. |
| `outline` | Neben einem Eingabefeld. |
| `tonal` | Für eine eigenständige, gut sichtbare Aktion. |

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Stimmen Sie die Größe auf das benachbarte Feld oder den Text ab. Größe `1` ergibt dieselbe Höhe wie ein Eingabefeld oder eine Schaltfläche dieser Stufe. Die Rahmen im Beispiel machen die Höhen sichtbar.

:::example {id="smart-components/copy-button/sizes" label="Größen" preview=inline}
:::

In einem kompakten Bereich (`data-sf-density="compact"`) wird die Schaltfläche automatisch eine Stufe kleiner. Die Dichteanpassung übernimmt der Bereich.

### Symbol und Beschriftung

`icon`, `success-icon`, `text` • Standardwert `icon="content_copy"` • [Attributreferenz](#attribute)

Das Symbol lässt erkennen, was kopiert wird. Eine sichtbare Beschriftung kann die Aktion ergänzen. Aktivieren Sie eine Schaltfläche, um das Erfolgssymbol zu sehen.

:::example {id="smart-components/copy-button/icons" label="Symbol und Beschriftung" preview=inline}
:::

| Attribut | Wirkung |
|:---|:---|
| `icon` | Symbol im Ruhezustand, etwa `link` für einen Link oder `key` für einen Schlüssel. |
| `success-icon` | Symbol nach erfolgreichem Kopieren. Standard ist `check`. |
| `text` | Sichtbare Beschriftung neben dem Symbol. |

## Zustände

### Ergebnis

`success-text`, `error-text`, `duration` • Standardwert `duration="2000"` • [Attributreferenz](#attribute)

Nach dem Kopieren wechselt das Symbol vorübergehend, und Screenreader melden das Ergebnis. Probieren Sie die Schaltflächen im Beispiel aus.

:::example {id="smart-components/copy-button/result" label="Ergebnis" preview=sandbox log_console=true log_open=false}
:::

Mit `success-text` und `error-text` legen Sie eigene Meldungen fest. `duration` bestimmt in Millisekunden, wie lange das Ergebnis sichtbar bleibt. Erneute Aktivierungen während eines Kopiervorgangs bleiben ohne Wirkung.

Verweigert der Browser den Zugriff auf die Zwischenablage, etwa in einem Frame ohne Schreibberechtigung, markiert die Schaltfläche den Text und zeigt „Markiert – drücken Sie Strg+C“ (⌘C auf dem Mac). Der Hinweis bleibt für die eingestellte Dauer sichtbar, ohne benachbarte Inhalte zu verschieben. Screenreader geben ihn bei nächster Gelegenheit aus. Siehe [Beispiel bei verweigertem Zugriff](/de/recipes/notify/copy/#der-browser-verweigert-die-zwischenablage).

## Mit JavaScript verwenden

### Ereignisse

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [Ereignisreferenz](#ereignisse)

Die Schaltfläche meldet den kopierten Text oder den Fehlergrund. Im Protokoll unter dem [Beispiel](#beispiel) können Sie die Ereignisse verfolgen.

| Ereignis | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` enthält den kopierten Text, `method` das verwendete Verfahren. |
| `sf-button-copy-copy-failed` | `code`: `empty_source`, `missing_target`, `ambiguous_source` oder `denied`. |

Mit `copy()` starten Sie den Vorgang per JavaScript wie bei einer Aktivierung der Schaltfläche.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Barrierefreiheit

Geben Sie über `label` an, was kopiert wird. Der Standardname lautet „Kopieren“. Mit mehreren Schaltflächen helfen spezifische Namen, etwa „Schlüssel kopieren“ und „Befehl kopieren“.

Bei sichtbarer Beschriftung in `text` soll der zugängliche Name dieselben Wörter enthalten, damit die Sprachsteuerung funktioniert. Steht auf der Schaltfläche „Kopieren“, kann der Name etwa „Kopieren: Befehl“ lauten.

Bei einer reinen Symbolschaltfläche zeigt ein Tooltip von SIMAI Framework den Namen aus `label`, sobald der Zeiger darüber steht oder die Schaltfläche Tastaturfokus hat. Aktivierung oder Escape schließt ihn. Auf Touchgeräten fehlt der Tooltip, verwenden Sie daher `text`, wenn eine sichtbare Beschriftung nötig ist. Das Ergebnis wird ohne Unterbrechung vorgelesen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `value` | Zeichenfolge | leer | — | Zu kopierender Text. |
| `target` | Zeichenfolge | leer | — | ID-Selektor (`#id`) für ein Feld oder ein Element. Kopiert den Feldwert oder den Elementtext, bei Codeblöcken ohne Zeilennummern. Nur als Alternative zu `value` verwenden. |
| `text` | Zeichenfolge | leer | — | Sichtbare Beschriftung neben dem Symbol. Ohne Angabe erscheint nur das Symbol. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name für den Kopiervorgang, etwa „Befehl kopieren“. Standard ist „Kopieren“. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe nach C22. Die Standardgröße 1 entspricht benachbarten Feldern und Schaltflächen. Bei Text der Größe `1/2` ergibt dieselbe Stufe eine 32 px hohe Schaltfläche mit 20-px-Symbol. Stufe 1 ergibt 40 px mit 24-px-Symbol. In Feldern und Aktionsreihen deren Stufe übernehmen. Die Dichte betrifft Zeile und Schaltfläche gemeinsam (C103). |
| `appearance` | Zeichenfolge | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost` ohne Füllung im Ruhezustand, daneben `outline`, `tonal` und `plain`. Für Kopiersymbole in Codeblöcken oder Wertzeilen verwendet `plain` in allen Zuständen keinen Hintergrund (C201). Die Symbolfarbe wechselt von `on-surface-variant` zu `on-surface` beim Überfahren und `primary` beim Drücken. Mit sichtbarer Beschriftung wird `plain` als `ghost` dargestellt. Der frühere Name `link` entspricht bis zum 1. Januar 2027 `ghost` (C15). |
| `icon` | Zeichenfolge | `content_copy` | — | Symbol vor Aktivierung, etwa `link` oder `key`. |
| `success-icon` | Zeichenfolge | `check` | — | Erfolgssymbol für die Dauer aus `duration`. |
| `success-text` | Zeichenfolge | leer | — | Eigene Erfolgsmeldung. Standard ist „Kopiert“. |
| `error-text` | Zeichenfolge | leer | — | Eigener Fehlertext. |
| `duration` | Ganzzahl | `2000` | ab 0 | Anzeigedauer des Ergebnisses in Millisekunden. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `copy()` | Objekt | Startet den Kopiervorgang wie eine Aktivierung der Schaltfläche. Weitere Aktivierungen während des Kopierens bleiben ohne Wirkung. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | Der Text wurde kopiert. `text` enthält den Inhalt. `method: native` bezeichnet den direkten Browserzugriff, `legacy` das Ersatzverfahren. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | Der Vorgang ist fehlgeschlagen: `empty_source` bei fehlendem Text, `missing_target` bei fehlendem Zielelement, `ambiguous_source` bei simultanem `value` und `target`, `denied` bei verweigertem Zugriff. In letzterem Fall markiert die Schaltfläche den Text zum manuellen Kopieren. |

### CSS-Variablen

Die Namen der öffentlichen CSS-Variablen sind stabil. Setzen Sie die Werte am Element oder an einem übergeordneten Element.

| Variable | Wirkung |
|:---|:---|
| `--sf-copy-button-display` | Anordnung der Schaltfläche in der Zeile (`display`). |
| `--sf-copy-button-vertical-align` | Ausrichtung zur Textzeile (`vertical-align`). |
| `--sf-copy-button-pending-opacity` | Deckkraft während des Kopierens. |
| `--sf-copy-button-success-color` | Symbol- und Textfarbe bei Erfolg. |
| `--sf-copy-button-error-color` | Symbol- und Textfarbe bei Fehlern. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-button-copy>`, Vertrag `smart.button-copy` in Version `1.7.8` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Schaltfläche erkennbar. Beschriftung oder `aria-label` empfohlen. Tastatur: Tabulator, Eingabe, Leertaste. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## Siehe auch

- [Rezept zum Kopieren](/de/recipes/notify/copy/) für Schlüsselfelder, Codeblöcke, Tabellenzeilen und verweigerten Zugriff.
- [Kopieren in die Zwischenablage](/de/components/actions/clipboard/) für die Klassen ohne Smart-Komponente.
- [Schaltflächen](/de/smart/actions/buttons/)
- [Symbolschaltflächen](/de/smart/actions/icon-buttons/)
