---
title: "Profilauswahl"
description: "Profile auswählen, erstellen, umbenennen, löschen und zurücksetzen. Die Anwendung verwaltet Profile und Berechtigungen."
---

# Profilauswahl

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

In der Profilauswahl verwalten Sie Menüprofile, Datensatzansichten und andere benannte Profile an einer Stelle. Geschlossen sieht sie wie ein Feld mit dem Wert „Profil: Standard“ aus. Im geöffneten Auswahlfenster können Sie Profile direkt verwalten. Das Administrationsmenü und die Eigenschaftenansicht von Larena verwenden diese Komponente.

## Beispiel

:::example {id="smart-components/profile-picker/overview" label="Profile"}
:::

## Markup

Geben Sie Beschriftung und aktuelles Profil im Markup an. Die Profilliste und Berechtigungen setzt die Anwendung per Code:

```html
<sf-profile-picker label="Profil" current="regular" resettable></sf-profile-picker>
```

Mit `label` legen Sie fest, wie ein Profil in diesem Kontext heißt, beispielsweise „Profil“ oder „Ansicht“. Standard ist „Profil“ in der Seitensprache. `current` bezeichnet das ausgewählte Profil. Mit `resettable` erscheint unten die Aktion „Auf Standard zurücksetzen“. In `message` können Sie erklären, warum die Anwendung die letzte Aktion abgelehnt hat.

Setzen Sie folgende Eigenschaften per Code:

- `profiles` enthält Objekte der Form `{id, label, shared, builtin, editable}`. Ein Profil mit `editable: false` lässt sich auswählen, aber nicht ändern. Ein mit `builtin` gekennzeichnetes Standardprofil lässt sich weder umbenennen noch löschen.
- `rights.create` legt mit `{personal, shared}` fest, welche Profiltypen erstellt werden dürfen. Pro Person ist ein persönliches Profil vorgesehen. Besteht es schon, übergibt die Anwendung `personal: false`.

## Varianten

### Größe

`size` akzeptiert `1/2` (in diesem Beispiel voreingestellt) oder `1`.

:::example {id="smart-components/profile-picker/sizes" label="Größe"}
:::

## Zustände

### Deaktiviert

Mit `disabled` sperren Sie die Profilauswahl.

:::example {id="smart-components/profile-picker/state-disabled" label="Deaktiviert"}
:::

## Verhalten

### Im Auswahlfenster

- Jede Zeile zeigt ein Symbol für den Profiltyp (Person oder Gruppe), den Namen und den Zusatz „Persönlich“ oder „Gemeinsam“. Ein Häkchen kennzeichnet das aktuelle Profil.
- Umbenennen und Löschen stehen direkt in der Zeile. Dort bestätigen Sie auch das Löschen. Ein gesperrtes Profil trägt ein Schlosssymbol. Beim Standardprofil fehlen diese Aktionen.
- „Neues Profil …“ öffnet in der Liste ein Formular für den Namen und die Auswahl zwischen persönlich und gemeinsam. Das neue Profil übernimmt zunächst die Einstellungen des aktuellen Profils.
- Mit `resettable` erscheint unten die Aktion „Auf Standard zurücksetzen“.

Per Code steuern Sie das Fenster mit `open()`, `close()` und `toggle()`.

### Profile und Berechtigungen in der Anwendung

Die Auswahl meldet die gewünschte Aktion und wartet auf aktualisierte Daten. Die Anwendung übergibt die neuen Werte für `profiles` und `current` oder erklärt eine Ablehnung in `message`.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Standard', shared: true, builtin: true},
  {id: 'editors', label: 'Redaktion', shared: true},
  {id: 'mine', label: 'Mein Profil', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Ereignis | `detail` | Gewünschte Aktion |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | Profil auswählen. |
| `sf-profile-picker-create` | `{label, shared, from}` | Profil durch Kopieren von `from` erstellen. |
| `sf-profile-picker-rename` | `{id, label}` | Profil umbenennen. |
| `sf-profile-picker-delete` | `{id}` | Profil löschen. |
| `sf-profile-picker-reset` | `{id}` | Profil auf den Standard zurücksetzen. |

Frühere Ereignisnamen finden Sie im [Namensverzeichnis](/de/guide/smart-components/names/).

## Barrierefreiheit

- Mit den Pfeiltasten, Pos1 und Ende navigieren Sie zwischen den Zeilen. Eingabe wählt aus, F2 benennt um und Entf löscht.
- Escape schließt zuerst das Formular und anschließend das Auswahlfenster.
- Die Standardbeschriftungen folgen der Seitensprache.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | — | — | Kontextabhängige Benennung, etwa „Profil“ oder „Ansicht“. Standard ist „Profil“ in der Seitensprache. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Größenstufe für Auslöser, Zeilen und Auswahlfenster. Standard ist `1`. In kompakten Administrationsoberflächen senkt `data-sf-density` die Größe, auf Smartphones die responsive Größenskala (C22). Sie können auch ausdrücklich `1/2` setzen. |
| `resettable` | boolesch | nein | — | Zeigt unten die Aktion zum Wiederherstellen der gemeinsamen Standardeinstellungen. |
| `message` | Zeichenfolge | leer | — | Erklärt im Auswahlfenster, warum die Anwendung die letzte Aktion abgelehnt hat. |
| `disabled` | boolesch | nein | — | — |
| `current` | Zeichenfolge | leer | — | ID des aktuellen Profils. |
| `profiles` | Liste | — | — | Profile der Anwendung als `[{id, label, shared, builtin, editable}]`. Ein `builtin`-Profil lässt sich weder löschen noch umbenennen. Profile mit `editable: false` sind auswählbar, aber schreibgeschützt. Die Anwendung verwaltet die Liste. |
| `rights` | Objekt | — | — | Erlaubte Profiltypen beim Anlegen: `{create: {personal, shared}}`. Ist kein Typ erlaubt, erscheint die Aktion zum Anlegen nicht. Die Rücksetzaktion steuert `resettable` unabhängig davon. |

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
| `open()` | Objekt | Öffnet die Auswahl. |
| `close()` | Objekt | Schließt die Auswahl. |
| `toggle()` | Objekt | Öffnet oder schließt die Auswahl. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-profile-picker>`, Vertrag `smart.profile-picker`, Version `1.9.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Wird als Menü angekündigt. Vergeben Sie einen Namen mit `label` oder `aria-label`. Tastatur: Pfeiltasten nach oben und unten, Pos1, Ende, Eingabe, Leertaste, F2, Entf und Escape. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/profile-picker` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-profile-picker` |

## Siehe auch

- [Eigenschaftenansicht](/de/sets/view/properties/)
- [Administrationsmenü](/de/sets/admin/admin-menu/)
