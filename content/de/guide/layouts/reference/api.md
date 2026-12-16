---
title: "API für Aufbau und Darstellung"
description: "Im Browser steht die API unter `SF.Composition` bereit. In der Auslieferung `ui` ist sie als ESM-Modul verfügbar."
---

# API für Aufbau und Darstellung

Im Browser steht die gesamte API unter `SF.Composition` zur Verfügung. Die Auslieferung `ui` enthält sie als ESM-Modul (`distr/core/js/composition/index.mjs`). Das Modul exportiert die Namen aus `SF.Composition` sowie das Objekt selbst als Standardexport. Eine Serveranwendung kann daher das ausgelieferte Modul importieren, ohne das Quellrepository einzubinden. Die wichtigsten Operationen sind:

| Operation | Was tut? | Rückgabewert |
| :--- | :--- | :--- |
| `resolveRecipe(recipe, context)` | entfaltet Rezept | Versprechen: `document`, `dependencyReceipt`, `trace`, `diagnostics` |
| `validate(document, registry, options)` | prüft Dokument; synchron | `valid`, `diagnostics` |
| `normalize(document, registry, options)` | prüft und bringt in kanonische Form | Versprechen: `document`, `digest`, `dependencies` (Ressourcen und Bindungen), `diagnostics` |
| `render(document, context)` | prüft, normalisiert und zeichnet | Versprechen: `html`, `assets`, `hydration`, `digest`, `diagnostics` |
| `extendRegistry(manifests, renderers)` | erstellt eine Liste aus integrierten Typen und übergebenen Typen | Verzeichnis |
| `createRegistry(manifests, renderers)` | Sammlt die Liste ausschließlich aus den übermittelten Manifesten: die Liste ist der gesamte Register. | Verzeichnis |
| `BUILTIN_TYPE_MANIFESTS` | — | Manifeste eingebauter Typen |
| `checkPortValue(type, value)` | prüft den Portwert nach Typ ([Typen von Routen](/de/guide/layouts/reference/value-types/)) | gefrorene Kopie des Wertes oder `TypeError` |
| `VALUE_TYPES` | — | Geschlossene Liste von Werttypen: Jedes `summary`, `schema`, `check` |
| `checkFragmentDescriptor(descriptor)` | prüft die Beschreibung des Fragments ([Schnittstellen-Fragment](/de/guide/layouts/building/interface-fragments/#beschreibung-prüfen)) | Liste der Probleme; leer — Beschreibung korrekt |
| `publishEffects(effects, {origin})` | gibt die Auswirkungen der Portantwort an den Ausgängen des Seitenhosts `<sf-page-host>` ([Seitenhost](/de/guide/layouts/building/interface-fragments/#host-der-seite)) bekannt | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | erstellt ein Manifesttyp aus dem Manifest des Smart-Komponenten ([Deklarativer Vertrag](/de/guide/layouts/building/smart-component/#deklarativer-vertrag)) | Manifest-Typ |

Im Browser bestimmt das Modul selbst die Elemente `sf-composition-scope`, `sf-page-host` und `sf-fragment`. Das Modul exportiert die Funktionen, die diese Elemente definieren – `defineCompositionScope()`, `definePageHost()` und `defineFragmentBoundary()` (in `SF.Composition` ist nur die erste enthalten): Sie nehmen einen Registry-Ausgang der Elemente, standardmäßig `customElements`, und definieren das Element nicht erneut.

Der folgende Beispiel zeigt den vollständigen Weg von Recipe bis hin zu HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // Bereich der Website vom Produkt
  inputs,            // Ausschnitt simai.composition.inputs
  ports,             // {readReference, readInput} — Lesen von Quellen, umsetzt das Produkt
  registry,          // Liste der Typen, falls eigene Typen vorhanden sind
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

Was zu verstehen ist:

- `ports` — **Leseporten der Quellen**: Das Produkt implementiert sie und prüft deren Verfügbarkeit. Es handelt sich nicht um Host-Ports von Smart-Komponenteen oder um Routing-Ports (die werden separat übermittelt, wie `compositionPorts`).
- Ohne `registry` kann die Prüfung nur eingebaute Typen erkennen. Ein Dokument mit eigenem Typ oder Smart-Node wird überprüft und dargestellt mit einem Register aus `extendRegistry([...])`: Es enthält eingebaute Typen sowie hinzugefügte. Das Register aus `createRegistry(Liste)` enthält ausschließlich diese Liste; falls darin keine eingebauten Typen vorhanden sind, werden `layout.page` und die übrigen als unbekannt (`type_unknown`) markiert. Die eingebauten Manifeste liegen in `SF.Composition.BUILTIN_TYPE_MANIFESTS`; `extendRegistry(Liste)` ist das Gleiche wie `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...Liste])`.
- `render()` initiert die Prüfung und Normalisierung; falls der Dokument falsch ist, ist `html` leer, und der Grund liegt in `diagnostics`. Ein separates Aufrufen von `validate()` und `normalize()` davor ist nicht erforderlich.
- `render()` betrachtet `digest` über `crypto.subtle`. Im Browser ist er nur im geschützten Kontext vorhanden – auf der Seite mit `https` oder mit `localhost`; auf der Seite mit normaler `http` und anderem Pfad `render()` wirft er einen Fehler `composition_crypto_unavailable` aus. Wenn für den Knoten kein Renderer vorhanden ist, wird der Knoten mit dem Code `renderer_unavailable` übersprungen; das Ergebnis mit jeder Diagnose wird nicht veröffentlicht.
- `assets` als Ergebnis von `render()` listet die Ressourcen auf, von denen der HTML abhängt: `smart/<Name>` für smarte Knoten und `composition/layout` für Spalten. Wenn auf der Seite ein Loader läuft, ist eine manuelle Verbindung nicht erforderlich: Der Loader lädt die smarten Komponenten automatisch anhand der Tags. Ohne Loader entspricht `smart/<Name>` dem Verzeichnis `distr/smart/<Name>/` der Bereitstellung. Die Datei `composition/layout` ist in der Bereitstellung nicht enthalten: Die Spaltennetze werden von den SIMAI Framework-Hilfsklassen aus `core.css` generiert (vgl. [Was generieren die integrierten Render-Engine](/de/guide/layouts/introduction/levels/#integrierte-typen)).
- `ports` in `resolveRecipe()` implementiert das Produkt: Es liest Eingänge und genaue Versionen von Mustern nach Zugriffsüberprüfung. Der Renderer erhält die Daten nicht erneut.

## Kontext `render()`

Der zweite Argument `render(document, context)` ist ein Objekt mit den Schlüsseln:

| Schlüssel | Was übermittelt |
| :--- | :--- |
| `registry` | Liste der Typen aus `extendRegistry()` oder `createRegistry()`; ohne ihn sind nur die integrierten Typen bekannt |
| `options` | Einstellungen für Prüfung und Normalisierung: `limits` – eigene Grenzen anstelle der Standardwerte, `supportedExtensions` – erforderliche Erweiterungen, die der Handler verarbeitet, `ports` – Portmanifeste für Routing für `layout.scope`, `unknown` – wie ein Knoten mit nicht registriertem Typ erkannt wird: `'refuse'` (Standard: `type_unknown` macht das Dokument ungültig) oder `'placeholder'` (für den Zeichner-Canvas: `type_unknown` wird zu einem Hinweis, der Knoten wird mit einer Leerrahmen `.sf-composition-unknown` dargestellt, mit dem Namen des Typs, ohne seine Daten und Bereiche), `embedded` – `true`, wenn das Dokument innerhalb einer Seite gezeichnet wird, die bereits eine eigene Hauptregion hat, z. B. auf dem Zeichner-Canvas: `layout.page` und die Haupt-`layout.region` werden als normale Elemente mit `data-sf-composition-landmark="main"` dargestellt, damit auf der Seite nur eine `<main>` bleibt; Standardwert ist `false`, kein logisches Wert – Fehler |
| `resolveBinding` | optionale Funktion `(binding, {document, node})`: ihr Ergebnis wird im `resolvedBindings` über das Feld `target` der Bindung vom Renderer übergeben |
| `resolveSource` | optionale Funktion `(src, {node})` für den Host, der die Bilder selbst speichert: in `content.figure` und `content.media` enthält der Dokumentname (z. B. `media:<id>`), während die Funktion bei der Darstellung die Adresse zurückgibt. Die Adresse wird gemäß den Regeln für Dokumentadressen überprüft; zusätzlich ist eine `blob:`-Adresse vom Quellpunkt der Seite erlaubt. Ungültige Adressen werden nicht dargestellt und werden in `diagnostics` als `unsafe_url` gespeichert. |
| `media` | Optionale Funktion `(ref, {node, field})` für Medienverweise des Dokument-Ports: In `src` bei `content.figure` und `content.media` oder in `href` bei `content.file` enthält das Dokument einen Verweis der Form `media:<id>`, und ein solches Dokument ist auch ohne Funktion gültig. Beim Darstellen liefert die Funktion eine Adresse, die nach derselben Adressregel geprüft wird. Ohne Funktion oder ohne Adresse wird der Block als Platzhalter dargestellt: ein Bild als leeres Feld in seinem Seitenverhältnis (16:9, wenn keines angegeben ist), eine Datei als Zeile mit ihrem Namen ohne Link; eine Datei ohne Namen wird auf der Seite gar nicht dargestellt (im Editor als Zeile mit leerem Namen). Der Verweis selbst wird nie anstelle des Namens ausgegeben. In `diagnostics` erscheint `media_unresolved`, und die Seite wird vollständig dargestellt |

Die Seite-Sprache für Smart-Node-Elemente ist im Kontext nicht erforderlich: Der selbst der Komponente auf der Seite bestimmt sie. Die gleichen `registry` und `options` nehmen `validate(document, registry, options)` und `normalize(document, registry, options)` auf.

## Lässt sich `result.html` einfügen?

Die eingebauten Renderer und die Smart-Node-Renderer schützen Texte und Attributwerte, während die Vorverarbeitung vor der Rendern gefährliche Linkadressen (`unsafe_url`) sowie Felder wie `html` und `script` ausschließt. Daher können `result.html` aus den eingebauten Typen und Smart-Node-Elementen als Struktur in eine Seite eingefügt werden, beispielsweise über `innerHTML`. Der Code enthält keine Skripte; die Smart-Elemente werden vom Loader aktiviert.

HTML des eigenen Typs erstellt den Renderer des Projekts: das Abtrennen der Knotendaten – dies ist seine Aufgabe ([eigenen Typ](/de/guide/layouts/reference/custom-type/)). Die Content-Security-Politik (CSP) der Seite bleibt die Aufgabe des Projekts.
