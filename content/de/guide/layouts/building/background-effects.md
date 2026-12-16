---
title: "Hintergrundeffekte"
description: "Animierte Hintergründe für einen Seitenbereich: Manifest `effect.json`, Farbschema und Theme-Modus, Effektmodul mit `mount`, Katalog mit Integritätsprüfung und Einbindung per Markup oder `SF.Effects`."
---

# Hintergrundeffekte

Ein **Hintergrundeffekt** zeichnet eine Animation in einem abgegrenzten Seitenbereich, etwa neben dem Anmeldeformular, hinter einem großen Inhaltsblock oder als gemeinsame Szene hinter mehreren Karten. Er besteht aus dem Manifest `effect.json` und einem JavaScript-Modul. Anhand des Manifests kann ein Produkt den Effekt auflisten, beschreiben und ein Einstellungsformular erzeugen, bevor sein Code ausgeführt wird. Die Regeln definiert der Standard [`simai.effect` 1.5.0](#anforderungen-des-standards). Das Framework liefert das Manifestschema, `SF.Effects` im Kern und die Prüfungen. Fertige Effekte finden Sie im [Effektkatalog](#effektkatalog). Das Produkt installiert und aktiviert sie und speichert ihre Einstellungen.

## Manifest

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"ru": "Punkte", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"ru": "Wie viele Punkte?"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"ru": "Geschwindigkeit"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"ru": "Formular"}, "default": "round",
      "options": [{"value": "round", "label": {"ru": "Runde"}}, {"value": "square", "label": {"ru": "Quadrat"}}]}
  ],
  "needs": {"network": false}
}
```

| Feld | Pflichtig | Was bestimmt |
| :--- | :--- | :--- |
| `schema` | ja | Der Formatname `simai.effect` zusammen mit `"schema_version": 1`; die Schema nimmt die Marke `simai.effect.v1` auf, wobei `schema_version` nicht erforderlich ist |
| `schema_version` | ab `simai.effect` | `1` |
| `id` | ja | Name des Effekts: lateinische Kleinbuchstabe, gefolgt von 1 bis 40 kleinem Buchstaben, Ziffern oder Bindestrichen |
| `version` | ja | Version des Effekts `<ältere>.<jüngere>.<Beeinflussung>` |
| `label` | ja | Unterschrift nach Sprachen: `{"ru": "…", "en": "…"}`, bis 200 Zeichen |
| `author` | nein | Autor, bis zu 200 Zeichen |
| `homepage` | nein | Seite, auf der der Autor den Effekt zeigt: die Adresse `http` oder `https` ohne Login und Passwort |
| `interactive` | nein | `true`: Der Effekt reagiert auf den Zeiger – die Navigation, das Klicken, das Rad und das Berühren gelangen bis zu seinen Knoten dort, wo keine Inhalte der Seite vorhanden sind. Ohne Feld oder mit `false` nimmt die Bereich des Zeigers keine Akzeptanz auf. |
| `entry` | ja | Datei des Moduls neben dem Manifest, `.js` oder `.mjs` |
| `styles` | nein | bis acht Dateien `.css` neben dem Manifest |
| `preview` | nein | Bild für die Liste: `.png`, `.jpg`, `.jpeg` oder `.webp`; zeigt die Heimansicht |
| `surfaces` | ja | Bereichen der Seiten, für die ein Effekt ausgewählt werden kann, z. B. `sign-in` |
| `schemes` | nein | Themen, für die der Effekt dargestellt wurde: `dark`, `light` oder beide; die erste — **Heim-Schema**. Ohne Feld zeigt der Effekt beide an. |
| `pair` | nein | Effekt einer anderen Schema in derselben Rolle — siehe [Paar](#effektpaar) |
| `capabilities` | nein | `["windows"]`: Das Effekt kann im [Modus Fenster](#fenstermodus) gezeichnet werden |
| `settings` | ja | bis 40 Einstellungen; kann eine leere Liste sein |
| `needs` | ja | genau `{"network": false}`: der Effekt wird nicht in das Netz übertragen |

Andere Felder gibt es nicht. Die Manifest-Schema-Version ist 1.3.0, es befindet sich in der Lieferung `ui` (`distr/core/contracts/effect.v1.schema.json`); ein Manifest ohne `schemes`, `pair` und `capabilities` wird es ebenfalls erfolgreich durchlaufen.

### Effektpaar

`pair` bezeichnet den Effekt einer anderen Schema, der dieselbe Rolle spielt. Er wird nur als Effekt eines einzigen Schemas bezeichnet. Das Paar wird genauso streng überprüft wie der Effekt selbst:

- Die Identifikator wird im gleichen Katalog gesucht und vor dem Start mit dem SHA-256-Fingerprint aus seinem Index verglichen;
- Der Adresse `https://…/effect.json` im nicht zugewiesenen Katalog – ein fremder Effekt: Er funktioniert nur im [isolierten Frame](#externe-effekte-in-einem-isolierten-frame) und nie direkt auf der Seite. Wenn fremde Effekte deaktiviert sind (`foreign: 'refuse'`), verschwindet die Anordnung, die eine solche Kombination benötigt, mit der Ursache `foreign-pair-needs-sandbox` und sendet `sf-effect-refused`.

Der vertrauenswürdige Effekt zieht eine nicht vertrauenswürdige Paar niemals auf die Seite.

## Einstellungen

Jeder Einstellung gehört eine `key` (Lateinische Buchstabe, danach bis zu 40 Buchstaben und Ziffern), `type`, `label` und `default` mit der eigenen Prüfung der Einstellung. Pflichtfelder sind `hint`, `unit` und `step`.

| `type` | Was speichert | Was unbedingt ist |
| :--- | :--- | :--- |
| `choice` | eine Wert aus `options` | `options` — Liste von `{value, label}` |
| `integer` | ganze Zahl im Bereich bis | `min` und `max` |
| `number` | Zahl im Bereich bis | `min` und `max` |
| `boolean` | Ja oder nein | — |
| `string` | Zeile ohne Zeilenumbruch | `max` — größte Länge |
| `text` | mehrfachiger Text | `max` — größte Länge |
| `color` | Farbe `#rgb`, `#rrggbb` oder `#rrggbbaa` | — |
| `file` | Datei der Website: Adresse oder Identifikator, der vom Produkt bereits überprüft wurde, oder leer | nichts; optional `accept` nennt Dateiarten, beispielsweise `image/webp` |

Werte außerhalb der Grenzen werden nicht abgeschnitten, sondern gelten als ungültig. Speicherwerte werden nur dort gespeichert, wo der Sinn offensichtlich ist: numerische Zeichenkette für eine Zahl, `"1"`, `"0"`, `"true"`, `"false"` für ein logisches Wert. Die Einstellungsformel des Produkts wird aus `settings` durch seine Darstellung der Aufzeichnung erstellt und wird nicht manuell für jeden Effekt geschrieben.

### Bedingte Einstellungen

Ab Version `simai.effect` 1.3 ist die Einstellung sichtbar und lesbar, solange eine andere Einstellung desselben Effekts ein von der Liste genanntes Wert hält:

```json
{"key": "trail", "type": "boolean", "label": {"ru": "Nächster"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"ru": "Länge der Spur"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` nennt eine andere Einstellung, nicht selbst; `when.is` – ein Wert oder mehr, jeweils gültig für diese Einstellung (für `choice` – ein der möglichen Varianten). Bedingungen können in Kette folgen, jedoch nicht in Schleife. Der Rest ausschließt `checkEffectManifest`, und damit auch die Menge der Prüfungen.
- Solange die Bedingung falsch ist, wird die Konfiguration nicht gelesen: `effectSettings` liefert ihren Schlüssel nicht, zieht das gespeicherte Wert und den Standardwert nicht heran und nennt sie nicht in `invalid`. Der Effekt erhält sie weder in `mount` noch in `update`.
- Die Einstellform zeigt genau die Schlüssel, die `effectSettings` für die Werte in der Form übermittelt, und fragt erneut, wenn einer von ihnen geändert wird. Der Wert der verborgenen Einstellung speichert das Produkt: Er wird erneut gelesen, sobald die Bedingung erfüllt ist.

## Farbschemata, Farbe und Kontrast

Jede Effekt-Schema wird für seinen Hintergrund erstellt: dunkel für dunkel, hell für hell, nicht als umgedrehte Version eines anderen Schemas. Der Bereich, in dem der Effekt dargestellt ist, erhält die Klasse dieses Schemas (`theme-dark` oder `theme-light`), unabhängig von der Seitesthematik; daher übernehmen Text und Steuerelemente über dem Effekt die Rolle der Seitenthematik. Zusammen mit der Themenklasse erhält der Bereich zusätzlich die Klasse `sf-effect-area`: das Kernsystem bestimmt die Textfarbe des Farbschemastik (`color: var(--sf-on-surface)`), weshalb der Text über einem dunklen Effekt auf einer hellen Seite hell ist, ohne zusätzliche Klassen. Der Farb-Helper auf dem Bereich bleibt weiterhin entscheidend. Der Hintergrund, der sichtbar ist, während der Effekt geladen oder ausgeblendet wird, wird vom Bereich selbst festgelegt, beispielsweise `bg-surface` ([Abschnitt einer anderen Thematik](/de/guide/colour/themes/#ein-anderes-farbschema-für-einen-teilbereich)).

Der Effekt zeichnet in **Tonpaletten** – beispielsweise `--sf-<Palette>-<Ton>`, beispielsweise `--sf-primary-40` oder `--sf-neutral-98`. Die Töne sind in allen Themen identisch und tragen die Farben des Projekts; der Ton für jede Schema-Option wählt der Effekt selbst. Rollen der Themen (`--sf-surface`, `--sf-on-surface` und andere) werden vom Effekt nicht gezeichnet: Sie werden entsprechend der Theme-Änderung synchronisiert und sind auf der Seite ohne Framework-Tabelle nicht vorhanden. Die Töne werden über einen kurzen, temporären Testelement gelesen, damit die Ketten `var()` und `light-dark()` ausgewertet werden können, ein Sicherheitsfarbreservierung für Seiten ohne Framework-Tabelle wird gehalten und die Töne werden bei Änderung der Theme oder der Projektfarben erneut gelesen ([Farbprimitive und Paletten](/de/guide/colour/palettes/)).

Kontrast des Textes über dem Effekt bei den Standardeinstellungen auf dem helleren Frame:

| Text | Rolle | Kontrast nicht unter |
| :--- | :--- | :--- |
| hauptlicher | `--sf-on-surface` | 4.5:1 |
| verdünnt | `--sf-on-surface-variant` | 3:1 |

Der gedämpfte Text über dem Effekt ist daher nur groß – 24px, oder fett 18,66px, wie WCAG erlaubt bei einem Verhältnis von 3:1. Der kleinere Text über dem Effekt übernimmt die Hauptrolle. Wer die Einstellung über den Standardwert hinaus erhöht, ist für den erzielten Kontrast verantwortlich: die Versprechung des Effekts – seine Standardwerte.

Bei den Standardeinstellungen zeichnet der Effekt immer dasselbe: ohne `Math.random` ohne Struktur. Die Zufälligkeit wird entweder mit konstanter Struktur oder mit Struktur aus den Einstellungen gewählt; sonst liefern die Kontrastprüfungen und die Musterregelung unterschiedliche Ergebnisse von Lauf zu Lauf.

## Effektmodul

Der Modul exportiert eine Funktion `mount(host, settings, context)` und gibt ein Objekt mit den Methoden `update(settings, context)`, `pause()`, `resume()` und `destroy()` zurück. `context` enthält:

| Feld | Was bedeutet das? |
| :--- | :--- |
| `reducedMotion` | Der Mensch bat um weniger Bewegung. |
| `locale` | Sprach der Seite |
| `scheme` | Schema, in dem der Effekt aktuell zeichnet: `dark` oder `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* zeichnet Frame nach values Einheiten der Schema scheme mit Dichte ratio */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

Der Effekt zeichnet ausschließlich innerhalb von `host` – er fügt dort einen `canvas` oder `video` hinzu – und beeinflusst den Rest der Seite nicht. Die Pixeldichte wird auf zwei begrenzt. Bei `reducedMotion` zeichnet er einen einzigen festen Frame und verlangt keine weiteren Frames. Neue Einstellungen und Änderungen der Schema kommen in `update(settings, context)` ohne erneute Montage, und nach `destroy` bleiben keine Knoten, keine Frames, keine Observer oder keine Listener übrig.

## Effektkatalog

Offizieller Katalog – [effects.simai.io](https://effects.simai.io/): Galerie von Effekten, ihre Schemata und Einstellungen. Quellcode und Dateien des Katalogs liegen im Repository `simai/ui-effects`; die Seite verbindet den Katalog über den Commit, nicht über den Branch. Beispiele dieser Dokumentation sind an dem Commit `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e` festgehalten, Effekte ohne Paare:

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Schemata | Effekte |
| :--- | :--- |
| beide | `constellation-net`, `hex-conduits`, `glyph-tide` (Wohnzimmer — dunkel); `contour-map`, `halftone-tide` (Wohnzimmer — hell) |
| nur dunkel | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| nur helle | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

Alle 17 melden `capabilities: ["windows"]`. Die Kataloge werden bis `core.js` hinzugefügt:

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| Schlüssel `SF_BOOT_CONFIG.effects` | Pflichtig | Was bestimmt |
| :--- | :--- | :--- |
| `catalogue` | ja | Pfad des Katalogs; bindet seinen Commit an die Adresse |
| `index` | nein | Pfad des Indexes vom Katalogadresse, standardmäßig `catalogue/index.json` |
| `indexSha256` | nein | SHA-256-Prüfsumme der Datei-Index: Der Index wird ebenfalls überprüft |
| `foreign` | nein | Was mit einem fremden Effekt zu tun ist: `sandbox` (Standard) — im [isolierten Frame](#externe-effekte-in-einem-isolierten-frame), `refuse` — ablehnen |

Jede Effektdatei (`effect.json`, das Modul und die Stylesheets aus `styles`) wird einmal geladen. Vor der Ausführung vergleicht der Kern ihren SHA-256-Wert mit dem Katalogindex (`effects[].files[].sha256`). Er führt die bereits geprüften Modulbytes aus, ohne die Datei erneut abzurufen. Die Prüfung benötigt `crypto.subtle` und damit einen sicheren Kontext wie `https` oder `localhost`. Für Effekte von einer Adresse außerhalb des festgelegten Katalogs verwendet der Kern ausschließlich einen [isolierten Frame](#externe-effekte-in-einem-isolierten-frame).

## Externe Effekte in einem isolierten Frame

Ein Effekt aus einem nicht festgelegten Katalog – der Adresse eines anderen `effect.json` oder eines Paares, das der Katalogeffekt als Adresse bezeichnet – wird nie direkt auf der Seite ausgeführt. Das Kernsystem startet ihn in einem separaten Frame:

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // Standardmäßig; 'refuse' ablehnt fremde Effekte
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **Kein Index vorhanden, daher ist die Konfidenzgrenze ein Frame.** Die Seite lädt den Manifest sowie die in ihm angegebenen Dateien einmal, ohne Cookie und ohne Seitenadresse, jedoch kann sie diese nicht überprüfen. Der Manifest wird dennoch `checkEffectManifest` durchlaufen, und der Modultext auf der Seite wird nicht ausgeführt. Der Servereffekt muss CORS unterstützen, und `connect-src` der Seite muss dies erlauben. Die Adresse muss `https` oder die Adresse der Seite selbst sein und mit `/effect.json` enden; ansonsten wird die Ladenabfrage mit dem Grund `invalid-reference` abgelehnt.
- **Frame.** `<iframe sandbox="allow-scripts">` Größe wie der Effektbereich, ohne `allow-same-origin`: Der Frame hat einen nicht durchsichtigen Quellpunkt, weshalb er keine Cookies, Speicher oder Zugriff auf die Seiten-Dokumente besitzt. Ohne `allow-top-navigation`, `allow-popups`, `allow-forms` und `allow-modals`: Der Übergang des oberen Fensters wirft einen Fehler, `window.open` gibt `null` zurück, Dialoge und Formulare funktionieren nicht. Der Frame befindet sich außerhalb des Zugriffsbäums und nimmt den Mauszeiger nicht auf.
- **Frame-Politik.** Der Frame-Dokument erlaubt ausschließlich den Kernel-Executor-Skript (nur mit gültiger Signatur), dem Effect-Modul aus `blob:`, eingebetteten Styles und Bildern sowie Sound- und Schriftarten aus `data:` und `blob:`. Anfragen, Workers, eingebettete Frames, externen Bildern, Skripten und Styles sind nicht erlaubt (`connect-src 'none'`, `default-src 'none'`).
- **Nachrichten.** Die Seite übermittelt dem Frame ein `MessagePort`. Daraufhin fließen `mount` (Modultext, Stile, Einstellungen, bereits überprüfte `effectSettings`, Kontext, Größen und Farbtonwerte), `update`, `size`, `pause`, `resume` und `destroy`. Der Frame ist für `mounted` und `error` verantwortlich und die Seite liest diese als Daten.
- **Regeln sind identisch.** Der statische Bildrahmen bei reduzierter Bewegung, Pause in der versteckten Registerkarte und außerhalb des Bildschirms, leere Zone nach `destroy`.
- **Thema:** Der `<html>`-Frame erhält `theme-dark` oder `theme-light` sowie `color-scheme` der gezeichneten Schema, die äußere Region – das Thema, unabhängig von der Anordnung. In dem Frame gibt es keine Tabelle Framework: die Seite übermittelt die Farbpaletten (`--sf-<Palette>-<Ton>`), die aus der Region gelesen wurden, weshalb der Effekt so aussieht wie auf der Seite.
- **Fenster.** Bei der Gruppe wird der fremde Effekt nur dann gezeichnet, wenn `capabilities: ["windows"]` angekündigt wird; der Frame bedeckt die Gruppe, und der Schichtabschnitt wird an den Fenstern abgeschnitten, wie bei einem Effekt aus dem Katalog.
- **Paare.** Ein Paar eines Katalogeffekts, das anhand einer Adresse angegeben ist, wird für den Frame geladen und wird auf der Seite nicht ausgeführt. Ein fremder Effekt, der anhand eines Identifikators angegeben ist, wird in einem festgelegten Katalog nicht angezeigt: Er wird nicht geladen (`sf-effect-refused` mit der Ursache `pair-of-foreign-effect`).

Seite mit ihrer Sicherheitsrichtlinie für Inhalt. Der Frame `srcdoc` erbt die Richtlinie der Seite. Wenn die Seite `script-src` festlegt, fügen Sie den Signatur des Ausführers und `blob:` hinzu; sonst wird weder der Ausführer noch der Effekt ausgeführt:

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Wert des Fingerspurs – Zeichenfolge `SF.Effects.SANDBOX_RUNNER_SHA256` Ihrer Ausgabe; bei Aktualisierung des Frameworks überprüfen Sie den Wert erneut.

Was der Rahmen nicht schließt:

- Der Frame kann immer selbst auf eine andere Adresse wechseln, und diese Aktion wird nicht verboten. Der Kernel entfernt den Frame, dessen Dokument geändert wurde, und sendet `sf-effect-error` mit `phase: 'sandbox'`. Dieser Antrag kann nur das enthalten, was der Frame erhalten hat: Einstellungen, Größe, Schema und Töne;
- Der Frame kann eine Nachricht an die Seite senden (`parent.postMessage`). Die Seite, die `message` wahrnimmt, überprüft `event.source` und `event.origin`;
- Der Frame arbeitet im Prozess der Seite; da der Browser isolierte Frames nicht separat ausführen kann, kann dies zu einem Verbrauch von Prozessorzeit führen.

Bei `foreign: 'refuse'` wird der fremde Effekt durch die Ursache `foreign-effect-needs-sandbox` abgewiesen, die Platzierung mit der fremden Paar wird durch die Ursache `foreign-pair-needs-sandbox` versteckt, und fremde Adressen werden nicht angefragt. Jeder Wert außer `'sandbox'` führt zur Abweichung: ein Fehler in der Konfiguration schließt, nicht öffnet. Der aktuelle Modus wird zurückgegeben auf `SF.Effects.foreignMode()`.

## Einbindung im Markup

Der Bereich mit dem Attribut `data-sf-effect` erhält den Effekt aus dem Katalog nach der Seitenladung, während das Kernmodul das Layout entfernt, sobald der Bereich die Seite verlässt. Ob das Kernmodul später hinzugefügte Bereiche überwacht, entscheidet es einmalig beim ersten Besuch: ja, falls bis dahin `SF_BOOT_CONFIG.effects.catalogue` festgelegt ist oder bereits zuvor auf der Seite ein Bereich mit Effekt vorhanden war. Kataloge, die nach der Ladung festgelegt wurden, werden nicht überwacht, daher legt die Seite, die später Bereiche hinzufügt, den Katalog in den Einstellungen vor `core.js` oder platziert sie über `placeEffect`. Ein Effekt ohne Katalog wird mit der Ursache `no-catalogue` abgelehnt.

| Attribut | Weiterführende Kapitel | Was bestimmt |
| :--- | :--- | :--- |
| `data-sf-effect` | Gebiet | Identifikator des Effekts im Katalog oder seine Adresse im Katalog `effect.json`; Adresse außerhalb des Katalogs – [außerhalb des Katalogs](#externe-effekte-in-einem-isolierten-frame) |
| `data-sf-effect-settings` | Gebiet | Einstellungen – Objekt JSON; fehlerhafte JSON-Daten werden durch Standardwerte ersetzt, wobei eine Warnung in der Konsole angezeigt wird. |
| `data-sf-effect-theme` | Gebiet | [Themenmodus](#farbschemamodus): `auto` (Standard), `dark` oder `light` |
| `data-sf-effect-windows` | Gruppe | Effekt für den [Modus Fenster](#fenstermodus), anstelle von `data-sf-effect` |
| `data-sf-effect-window` | Gruppenkarte | Karte – Fenster, durch das die Szene sichtbar ist |

Der Effekt zeichnet auf dem Schicht `[data-sf-effect-layer]`, die das Kern als erster Kind der Bereichsfläche platziert. Die statische Fläche erhält `position: relative` und jede – `isolation: isolate` – daher bleibt die Schicht unter dem Inhalt. Das Layout-Zustand der Fläche wird durch Attribute dargestellt:

| Attribut | Werte |
| :--- | :--- |
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | warum der Effekt verborgen oder abgelehnt ist; tritt nur bei `hidden` und `refused` auf |

:::example {id="guide/background-effects/declarative" label="Effekt aus Katalog mit Markierung"}
:::

### Farbschemamodus

Das Layout bietet ein Themenmodus: `auto` – wie bei den Seiten, `dark` – immer dunkel, `light` – immer hell. Was gezeichnet wird, wird nacheinander entschieden:

1. der selbsteffekt, falls er die erforderliche schematik zeichnet;
2. sein Partner, falls er die erforderliche Schema zeichnet;
3. In `auto` hat ein Effekt mit einer Schema die Schema: Nur der dunkle bleibt dunkel auf der hellen Seite, nur der helle bleibt hell auf der dunklen Seite, und der Bereich erhält die Klasse dieses Schemas;
4. sonst handelt es sich um einen konstanten Modus, der weder Effekt noch Paar darstellt – der Effekt ist verborgen: die Region erhält die Klasse der benötigten Theme und zeigt eine normale Oberfläche.

In `auto` wird die Anordnung hinter der Seite platziert: hinter der Themenklasse `<html>`, hinter dem Ereignis `sf-theme-change` und hinter `prefers-color-scheme`. Der gleiche Effekt wechselt die Schema über `update` ohne erneute Montage. Der Editor bietet nur jene konstanten Modi an, die der Effekt oder dessen Paar zeichnen können (`allowedModes`).

| Ursache der Verdeckung | Wenn |
| :--- | :--- |
| `mode-not-drawable` | steter Modus, der weder Effekt noch Paar darstellt |
| `foreign-pair-needs-sandbox` | Ein paar ist erforderlich, es wurde von einem fremden Adressat definiert, während fremde Effekte deaktiviert sind (`foreign: 'refuse'`) oder das Pärchenmodul wurde nicht über `loadEffect` übermittelt. |
| `pair-refused` | Ein paar wurden nicht ausgegeben: die Ladenablage wurde abgelehnt |
| `pair-not-loaded` | Ein paar benötigt man, aber das Platzierungssignal wurde nicht übermittelt, oder ein falscher Manifest oder ein Manifest eines anderen Effekts wurde übermittelt. |
| `pair-without-windows` | Im Modus der Fenster braucht man ein paar, und sie deklariert `windows` nicht. |
| `unknown-theme-mode` | Modus nicht `auto`, `dark` oder `light` |

:::example {id="guide/background-effects/theme-modes" label="dunkel, hell und versteckter Effekt"}
:::

### Fenstermodus

Im Fenstertreibungsmodus wird ein Effekt einmal gerendert – in einer Schicht, die der Gruppe entspricht – und ist nur durch Fenstergläser sichtbar, weshalb die Szene von Fenster zu Fenster kontinuierlich erscheint. Das Fenstermaskierung wird durch das Kernmodul bei Änderung der Größen, Scrollen oder beim Hinzufügen, Entfernen oder Markieren von Karten neu berechnet. Nur Fenster erhalten das Effektthema; die übrigen Karten behalten das Thema der Seite. Der Hintergrund der Fenster wird nicht gerendert. Der Modus ist nur für den Effekt mit `capabilities: ["windows"]` verfügbar; andere Effekte erhalten `refused` und die Ursache `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="Eine Szene durch zwei Karten"}
:::

## Einbindung per Skript

`SF.Effects` ist sofort nach der Ausführung von `core.js` verfügbar:

| Mitglied | Was tut? |
| :--- | :--- |
| `checkEffectManifest(manifest)` | Prüft den Manifest; gibt eine Liste von Problemen zurück, leere Liste – Manifest ist korrekt. |
| `checkSetting(setting, value)` | prüft einen Wert; gibt `{ok, value}` zurück |
| `effectSettings(manifest, stored)` | Wandelt gespeicherte Werte in Effekt-Einstellungen um: Jeder lesbare Manifest-Schlüssel (eine falsche Bedingung wird übersprungen), ein korrektes gespeichertes Wert oder der Standardwert; gibt `{settings, invalid}` zurück, wobei `invalid` die Schlüssel sind, deren Werte abgelehnt wurden. |
| `effectSchemes(manifest)` | Schema des Effekts; ohne `schemes` – `['dark', 'light']` |
| `pairIsForeign(manifest)` | `true`, falls das Paar durch eine Adresse und nicht durch einen Katalog-Identifikator angegeben ist |
| `pageScheme(document?)` | `'dark'` oder `'light'`: Thema-Klasse für `<html>`, ohne es – Systemkonfiguration |
| `allowedModes(manifest, {pair?, foreign?})` | Modus, die der Editor anbieten kann: immer `'auto'`, konstant – nur dann, wenn ein Effekt oder ein Paar gezeichnet wird. `pair` – Manifestierung eines Paares, falls es bekannt ist. Ein fremdes Paar wird berücksichtigt, solange fremde Effekte im Frame auftreten, und wird bei `foreign: 'refuse'` nicht berücksichtigt. |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | was zu zeichnen: `{effect: 'self' \| 'pair', scheme}` (mit `pair` für die Paarung und `sandboxed: true` für die Paarungs-Adresse) oder `{hidden: true, reason}` |
| `mountEffect(host, options)` | montiert den geladenen Modul gemäß den Regeln; mit `themeMode` – Platzierung im Thema-Modus |
| `mountWindows(group, options)` | montiert den geladenen Modul im Fenstermodus |
| `loadEffect(reference, {catalogue?, foreign?})` | Lädt den Effekt aus dem Katalog mit Integritätsprüfung, fremd – für einen isolierten Frame |
| `placeEffect(element, options)` | Lädt den Effekt und platziert ihn in der Bereich oder außerhalb der Gruppensicht. |
| `foreignMode(value?)` | `'sandbox'` oder `'refuse'`: Was mit fremden Effekten zu tun ist; ohne Argument liest `SF_BOOT_CONFIG.effects.foreign` |
| `SANDBOX_RUNNER_SHA256` | SHA-256-Prüfsumme (base64) des Ausführungs-Scripts im Frame – für `script-src` Seite mit ihrer Richtlinie |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}` — Felder des Formats, die der Schreiber `effect.json` im Manifest einsetzt |
| `EFFECT_SCHEMA` | Alte Format-Markierung `simai.effect.v1`; gilt bis 2026-12-01, verwenden Sie stattdessen `EFFECT_FORMAT` |

### `loadEffect` und `placeEffect`

`loadEffect(reference, {catalogue, foreign})` nimmt den Effekt-Identifikator oder die Adresse seines `effect.json` an; `catalogue` wird standardmäßig aus `SF_BOOT_CONFIG.effects.catalogue` entnommen, `foreign` aus `SF_BOOT_CONFIG.effects.foreign`. Es gibt ein Promise-`{id, url, manifest, module, styles, sandboxed}`: dem Effekt aus dem Katalog `sandboxed` – `false`, einem fremden – `true`, und der Modul wird nur im Frame ausgeführt. Fehler – Fehler mit dem Feld `reason`:

| `reason` | Warum |
| :--- | :--- |
| `integrity` | Der Dateiabdruck stimmt nicht mit dem Index überein; die Datei wurde in `detail.file` benannt |
| `foreign-effect-needs-sandbox` | Adresse außerhalb des zugewiesenen Katalogs, fremde Effekte deaktiviert (`foreign: 'refuse'`) |
| `invalid-reference` | Ein fremder Adresswert ist nicht `https` und nicht die Adresse der Seite oder endet nicht auf `/effect.json`. |
| `no-catalogue` | Der Katalog ist nicht festgelegt |
| `not-in-catalogue` | Effekt ist im Index nicht enthalten. |
| `file-not-in-index` | Datei ist in der Effekt-Aufzeichnung im Index nicht enthalten. |
| `invalid-index` | Der Index wird nicht gelesen oder hat den falschen Format. |
| `invalid-manifest` | Der Manifest wird die Prüfung nicht bestehen. |
| `manifest-mismatch` | Der `id` Manifest stimmt nicht mit der Indexaufzeichnung überein. |
| `fetch-failed` | Die Datei konnte nicht hochgeladen werden. |
| `module-failed` | Der Modul ist nicht ausgeführt oder exportiert `mount` |
| `no-integrity-check` | Keine `crypto.subtle`: Seite befindet sich nicht im geschützten Kontext |
| `no-effect` | Link zum Effekt ist leer |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` lädt den Effekt und seine Paar – den Katalog-Identifikator mit Integritätsprüfung, die Adresse für den Frame und zeichnet ihn in der Schicht unter dem Inhalt der Fläche. Mit `windows` (`true` oder dem Fensterselector) zeichnet er den Effekt hinter den Fenstern der Gruppe. Gibt ein Positionierungsobjekt mit dem Feld `sandboxed` oder `null` zurück, falls der Effekt abgelehnt wurde: dann hat die Fläche `data-sf-effect-state="refused"` und `data-sf-effect-reason` mit der Ursache `loadEffect`. Ein Effekt ohne `capabilities: ["windows"]` wird im Fenstermodus abgelehnt mit der Ursache `windows-not-declared`.

Wenn die Ladeoperation für eine Paar nicht erfolgreich ist, wird für diese `sf-effect-refused` mit dem Grund für die Ladeoperation gesendet, mit `pair-of-foreign-effect` (der Fremde Effekt nennt die Paar-Identifikator den Katalog-Identifikator) oder mit `pair-failed` (die Ladeoperation ist ohne Grund gescheitert), wobei der Effekt dennoch platziert wird. Falls der Themenmodus dann eine Paar erfordert, wird die Platzierung versteckt mit dem Grund aus der Tabelle [Themenmodus](#farbschemamodus).

:::example {id="guide/background-effects/catalogue" label="loadEffect und placeEffect mit Indexprüfung"}
:::

### `mountEffect` und `mountWindows`

`mountEffect` und `mountWindows` installieren den Modul, den das Produkt bereits geladen und selbst überprüft hat: der integrierte Effekt des Produkts.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| Variante `mountEffect` | Was tut? |
| :--- | :--- |
| ohne `themeMode` | Effekt zeichnet in der Schema `scheme`, wenn er es nicht kann, dann in der Heimstelle; `update(settings, {scheme})` ändert die Einstellungen und das Schema |
| ab `themeMode` | Anordnung: Die Schema und den Effekt wählt der Themenmodus; `pair` – ein Paar aus dem Katalog, bereits geladen, wie `{manifest, module}`; `area` – der Element, der die Themenklasse erhält, standardmäßig `host`; `update(settings, {themeMode})` ändert die Einstellungen und den Modus |

Der Platzhalter, außer `update`, `pause`, `resume` und `destroy`, ist mit den Feldern `effect` (`'self'`, `'pair'` oder `null`, falls der Effekt verborgen ist), `resolution` (Antwort `resolveTheme`), `scheme` (gezeichnete Schema oder `null`) und `themeMode` verbunden, wobei `sandboxed` – `true` – bleibt, solange das gezeichnete Element im Frame aktiv ist. Nach `destroy` kehrt der Bereich seine Themenklassen zurück. `mountEffect` führt den übergebenen Modul auf der Seite aus, weshalb fremder Code nur über `loadEffect` oder `placeEffect` in den Frame gelangt. Der Pair-Adresse funktioniert ausschließlich im Frame – so, wie sie von `loadEffect(Adresse)` zurückgegeben wurde; ein anderes übergebenes Pair-Modul wird nicht ausgeführt und der Platzhalter verschwindet mit dem Grund `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` erzeugt einen Effekt an den Fenstern der Gruppe; `windows` ist der Selektor der Fenster, standardmäßig `[data-sf-effect-window]`, `themeMode` standardmäßig `auto`. Der Methode `refresh()` wird die Maske neu berechnet, falls die Fenster nicht über die Annotation, beispielsweise über einer Klasse durch ihren Selektor, geändert wurden. Ein Effekt ohne `capabilities: ["windows"]` `mountWindows` wird nicht akzeptiert und wird abgewiesen `TypeError`.

`mountEffect` wirft `TypeError` aus, wenn der Manifest falsch ist oder der Modul `mount` nicht exportiert. Jedes Montieren:

- legt dem Element, in dem der Effekt (`host`; bei `placeEffect` und der Layout-Struktur – dem Layer) `aria-hidden="true"`, `pointer-events: none` und `data-sf-effect` mit dem Effektnamen „Hintergrund“ ist nicht im Screenreader erkenntlich und stört den Pointer nicht;
- übermittelt den Einstelleneffekt über `effectSettings`, weshalb ein falsches oder fehlendes Wertersetzt wird durch den Standardwert;
- aktiviert `pause()`, solange die Schaltfläche unsichtbar ist oder außerhalb des Bildschirms, und `resume()`, sobald sie wieder sichtbar ist;
- montiert den Effekt erneut, wenn der Benutzer die Bewegungsreduktion ein- oder ausgeschaltet hat – ein statischer Frame erscheint sofort;
- Nach `destroy()` bereinigt er diesen Element und entfernt seine Listener. Die Methoden können in beliebiger Reihenfolge und mehrmals aufgerufen werden.

### Ereignisse

| Ereignis | Wenn | `detail` |
| :--- | :--- | :--- |
| `sf-effect-refused` | Die Ladenung des Effekts wurde abgelehnt oder die Anordnung ist unsichtbar aufgrund einer fremden oder abgelehnten Paarung; erscheint aus dem Bereich, in der Konsole – Warnung | `{effect, reason, …}` |
| `sf-effect-error` | Der Effekt hat einen Fehler in `update`, `pause`, `resume` oder `destroy` verursacht, oder die Layout-Positionierung wurde nicht montiert (`phase: 'mount'`); tritt auf | `{effect, phase, message}`, im Effekt im Frame gibt es noch `sandboxed: true` |

Beim Effekt im Frame `phase` – `module`, wenn der Modul nicht geladen wurde oder `mount` nicht exportiert; `mount` oder der Name des Methoden, falls ein Fehler geworfen wurde; `sandbox`, wenn der Frame auf eine andere Adresse gewechselt und das Kernel ihn entfernt hat.

Das Montageproblem fängt das Produkt ab: Es zeigt anstelle des gewünschten Effekts den Standardeffekt. Den Effekt, den das Produkt nicht liefert und selbst nicht überprüft hat, startet das Kernel nur im [isolierten Frame](#externe-effekte-in-einem-isolierten-frame).

## Prüfsuite

Bevor das Produkt einen Effekt in seine Liste aufnimmt, führt es die Prüfungen mit `scripts/effect-kit.mjs` aus den Framework-Quellen (`simai/ui-source`, Stand des verwendeten Releases) aus. Das Skript benötigt Node.js und Playwright mit installiertem Chromium. Als Eingaben dienen der Effektordner mit `effect.json` und den darin genannten Dateien sowie das Wurzelverzeichnis des gebauten Frameworks aus `sf-build framework --out` (siehe [Paket bauen mit `sf-build`](/de/guide/introduction/structure/#ein-paket-bauen-sf-build)). Daraus lädt das Skript `core/core/js/core.js`. Alternativ kann `core/core` im Eingabeverzeichnis auf `distr/core` aus der Auslieferung `ui` desselben Releases verweisen.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

Der Skript druckt jede Prüfung mit dem Ergebnis (`ok` oder `FAIL` und Details) aus und beendet mit dem Rückgabecode 1, wenn mindestens eine Prüfung nicht bestanden hat. Jeder Effekt besteht aus elf Prüfungen:

| Prüfung | Geprüfter Sachverhalt |
| :--- | :--- |
| `manifest` | Der Manifest wird `checkEffectManifest`; falls dies nicht der Fall ist, werden die weiteren Prüfungen nicht ausgeführt. |
| `defaults` | Das Standardwert jeder Einstellung ist korrekt. |
| `mounts` | `mount()` gibt `update`, `pause`, `resume`, `destroy` und zeichnet in der Region |
| `no-network` | Der Effekt erfordert nichts außer seinen Dateien. |
| `still-motion` | beim Verringern der Bewegung zeigt der Effekt und bittet dann nicht mehr um Frames |
| `hidden-tab` | Solange die Registerkarte ausgeblendet ist, werden Frames nicht angefordert. |
| `pixel-ratio` | `canvas` ist nicht größer als das Doppelte der Fläche |
| `update` | `update()` mit den neuen Einstellungen montiert den Effekt nicht erneut: die Knoten der Bereiche bleiben |
| `cleanup` | Nach `destroy()` ist der Bereich leer und Frames werden nicht angefordert. |
| `remount` | Nach `destroy()` wird der Effekt erneut eingefügt. |
| `accessibility` | Gebiet außerhalb des Zugriffsbaums und nimmt keinen Pointer auf |

Die anderen Prüfungen erfolgen gemäß dem, was der Manifest deklariert:

| Prüfung | Geprüfter Sachverhalt |
| :--- | :--- |
| `scheme-<Schema>` | für jede definierte Schema: im Bereich `.theme-<Schema>` muss jeder abgegriffene Frame der gewünschten Polarität eine mittlere relative Helligkeit unter 0,18 für dunkle, nicht unter 0,18 für helle Bereiche aufweisen. |
| `contrast-<Schema>` | Bei den fünf Standard-Einstellungen liefert `--sf-on-surface` mindestens ein Verhältnis von 4,5:1, während `--sf-on-surface-variant` mindestens ein Verhältnis von 3:1 erreicht, im Vergleich zu 95 Prozent der Pixel. |
| `scheme-switch` | Der Effekt mit zwei Schaltungen wechselt über `update(settings, {scheme})` ohne erneutes Montieren, und das Bild wechselt die Polarität. |
| `windows` | Der Effekt `windows` wird einmal pro drei Fenstern unter einer Maske gezeichnet: außerhalb der Fenster ist nichts sichtbar, die Szene umfasst die gesamte Gruppe, und dies bleibt bestehen, nachdem die Gruppe verkleinert wurde. |
| `pair` | Der Pair-Adresse ist markiert, als funktionierend nur im isolierten Frame und wird auf der Seite nicht gestartet; der Pair-Identifikator – wie im Katalog gefunden und mit seinem Index verglichen. |

Mit dem Flag `--sandbox` prüft die Menge den Effekt auch als fremd:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Prüfung | Geprüfter Sachverhalt |
| :--- | :--- |
| `sandbox` | Der an der Adresse `effect.json` geladene Effekt arbeitet in einem isolierten Frame (`sandboxed`), wird ohne Fehler eingebaut, zeichnet in dem Bereich und nach `destroy()` ist der Bereich leer. |

In den Quellcode liegen Beispiele vor: `tests/fixtures/effect-sample` bestätigt alle Prüfungen, `tests/fixtures/effect-schemes` zeigt den Effekt mit zwei Schemata und Fensterverhalten auf, während `tests/fixtures/effect-bad` vier Regeln verletzt – es geht in das Netz, zeichnet bei reduzierter Bewegung und in einer versteckten Registerkarte und fordert nach `destroy` weiterhin Frames an – und bestätigt nicht `no-network`, `still-motion`, `hidden-tab` und `cleanup`.

## Anforderungen des Standards

Standard `simai.effect` 1.5.0 — zwanzig Anforderungen, alle verpflichtend.

| Vorgabe | Die Essenz |
| :--- | :--- |
| `manifest-describes-everything` | Der Effekt wird ausschließlich im Manifest beschrieben: Name, Version, Signatur, Modul, Styles, Vorschau, Bereiche, Schemata, Paar, Funktionen, Einstellungen und Anforderungen; das Produkt zeigt und konfiguriert es ohne Code-Ausführung, wobei die Einstellungsform aus dem Manifest durch die Darstellung der Einträge des Produkts erstellt wird. |
| `settings-are-typed-and-bounded` | Jeder Einstellung wird ein Schlüssel, ein Typ, ein Zeichen und ein korrektes Standardwert zugewiesen; Zahlen werden als Grenzen, Strings als Länge, Auswahl als Optionen und Dateien als Dateitypen der Webseite bezeichnet; die Bedingung `when` bezieht sich auf eine andere Einstellung und ihre korrekten Werte, ohne Klammern. |
| `values-checked-before-use` | Jedes gespeicherte Wert wird vor dem Speichern und vor der Übertragung an den Effekt überprüft; ungültige oder fehlende Werte werden durch den Standardwert ersetzt; eine Konfiguration mit falschem Bedingung wird nicht geladen. |
| `one-module-one-mount` | Der Modul exportiert `mount(host, settings, context)` und bietet die Methoden `update`, `pause`, `resume`, `destroy`; neue Einstellungen und Änderungen der Schema kommen über `update(settings, context)` ohne erneutes Montieren. |
| `draws-in-its-host-only` | Der Effekt zeichnet nur in seinem eigenen Bereich, mit einer Pixel-Dichte von nicht mehr als zwei, und berührt den Rest der Seite nicht. |
| `no-network` | Der Effekt sendet keine Anfragen: nur seine eigenen Dateien und die Website-Dateien, die seine Einstellungen nennen. |
| `reduced-motion-still` | Bei einer Verringerung der Bewegung – ein einziger statischer Frame; der Benutzer, der die Einstellung aktiviert, erhält ihn sofort. |
| `hidden-tab-idle` | In der versteckten Registerkarte zeichnet der Effekt nichts und fordert keine Frames. |
| `not-in-the-way` | Bereich außerhalb des Zugriffsbaum und nimmt keinen Pointer auf: Der Effekt erscheint unter den Seitensteuerelementen. Der Effekt mit `interactive: true` auf der Seite erhält den Pointer dort, wo keine Seiteninhalt vorhanden ist, erhält jedoch keinen Fokus und wird nicht durch Tab aktiviert; ein fremder Effekt in einem isolierten Frame erhält den Pointer niemals. Ein rechter Klick auf den Hintergrund des Effekts kann ein kleines Menü öffnen: Name des Effekts, Version, Autor, Link zur Seitenseite und Pause. |
| `clean-destroy` | Nach `destroy` bleiben keine Knoten, Frames, Observer und Zuhörer übrig, und der Effekt kann erneut montiert werden. |
| `schemes-and-pair-declared` | Der Effekt gibt seine Schemata bekannt, wobei das erste die Heim-Schema ist; jedes Schema ist für seinen Hintergrund konzipiert; ohne Schemata existieren beide. Ein Effekt mit einem Schema kann ein Paar eines anderen Schemas nennen. |
| `theme-follows-the-placement` | Im Modus der Themenanzeige `auto`, `dark` oder `light`; Auswahlreihenfolge – Effekt, Paar, dunkler Effekt auf heller Seite, sonst normale Oberfläche; der Editor bietet nur zeichnende Modi an |
| `area-takes-the-drawn-theme` | Der Bereich erhält eine Klasse für die gezeichnete Thematik; bei Standardeinstellungen beträgt der Haupttext mindestens 4,5:1, der gedämpfte mindestens 3:1 und nur der große. |
| `drawn-with-palette-tones` | Der Effekt fügt Farbtonnen hinzu und wählt sie für jede Schema, nicht für die Rolle des Farbschemastik. |
| `windows-are-mask-safe` | Der Effekt mit der Möglichkeit `windows` zeichnet eine einheitige, kontinuierliche Szene für eine Gruppe von Karten und hängt nicht von einer Maske ab; die Themen des Effekts werden nur von Fenstern erhalten. |
| `failure-falls-back` | Ein nicht montierter oder abgestürzter Effekt wird durch den Standard-Effect ersetzt, und der Fehler wird (`sf-effect-error`) gemeldet, nicht durch eine kaputte Seite angezeigt. |
| `foreign-effects-sandboxed` | Der Fremdeffekt funktioniert nur im Frame ohne `allow-same-origin` unter strenger Sicherheitspolitik für Inhalte und erhält Einstellungen über eine Nachricht. |
| `pair-under-the-same-trust` | Das Paar wird unter dem gleichen Vertrauen geladen wie der Effekt: Die Identifikator wird mit dem Katalogindex verglichen, der fremde Adresse funktioniert nur im isolierten Frame und wird sonst abgelehnt. |
| `installed-effects-checked` | Der Effekt wird nur nach der Prüfung des Pakets aktiviert – erlaubte Dateien, Größe, Manifest, Fingerprint jeder Datei – und ist deaktiviert, bis ein Benutzer ihn aktiviert. |
| `kit-before-listing` | Vor der Anzeige in der Liste durchläuft das Produkt eine Reihe von Prüfungen, einschließlich Schemen, Kontrast, Schemawechsel, Fenstermodus und Vertrauen zur Paarung,. |

Der Standard beruht auf den [Regeln zum Interaktion der Komponenten](/de/guide/standards/interaction-rules/) im Bereich Bewegung und Fehlerisolation. Die Prüfung erfolgt manuell, während die Menge der Prüfungen das Messbare im Browser abbildet.

## Siehe auch

- [Übersicht der Standards](/de/guide/standards/map/) – Einordnung des Standards und maschinenlesbare Fassungen.
- [Regeln für das Zusammenspiel der Komponenten](/de/guide/standards/interaction-rules/) – Verringerung der Bewegung und Isolierung von Störungen.
- [Themen](/de/guide/colour/themes/) – Klassen `theme-dark` und `theme-light` sowie Bereich einer anderen Thematik.
- [Farbprimitive und Farbpaletten](/de/guide/colour/palettes/) – Töne, die den Effekt zeichnet.
- [Bewegung](/de/guide/size-and-type/motion/) – systematische Einstellung der Bewegungsreduktion.
- [Build des Pakets: `sf-build`](/de/guide/introduction/structure/#ein-paket-bauen-sf-build) – wie das zusammengebaute Framework für die Prüfungsreihe zu erhalten.
