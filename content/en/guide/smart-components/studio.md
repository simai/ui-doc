---
title: "Studio"
description: "Explore the visual assembly editor, its parts, data, and rules, and how Studio preserves manifest files when editing or renaming members."
---

# Studio

Studio is a visual assembly editor. It presents the model stored in the manifest through named controls instead of JSON. This reference maps concepts from the standard to the Studio interface.

## Three concepts

Studio presents the model in three parts:

| Concept | What it represents |
|:---|:---|
| **Parts** | The roles filled by components and the assembly’s own interface |
| **Data** | Assembly keys. Studio calls keys used by rules variables. |
| **Rules** | When / Only if / Do |

## Screens and editor

- **Screens.** Open an assembly from **My assemblies** to work in the assembly editor.
- **Editor layout:**
  - On the left, the part tree shows the assembly’s structure.
  - In the center, switch between the **View**, **Diagram**, and **Rules** tabs.
  - On the right, the inspector shows the selected part’s settings, values, events, and actions.
  - At the bottom, the test panel includes a log and a **Reset** button. Tests run against a copy of the demo data.

## Dialogs

- **Rule dialog.** Under **When / Only if / Do**, choose the trigger, condition, and steps from lists that Studio builds from the parts’ interfaces.
- **Assembly interface dialog.** Edit the settings, values, events, and actions the assembly exposes.

## Assembly interface

- To create an assembly event, add an **Emit event** step or use the **Emit event…** shortcut on a part’s event.
- An assembly action appears inside the assembly as an **External request: …** trigger.
- The diagram shows the assembly as a frame, with actions and settings on its left edge and values and events on its right. From outside, the frame collapses into a single part.
- A rule appears as two connection points joined by one line. The output is on the part that emits the triggering event. The input is on the part that receives the first step’s request.

## Slots in the part tree

| Item | How it appears |
|:---|:---|
| Plain slot | A dashed node labeled “Space for page content,” with no connection points |
| Slot with `accepts` | A container labeled with the interface name. Parts inside it have the usual connection points. |
| Refused content | Shown in red with the reason |
| Slot with `accepts` on the diagram | A single input point on the edge of the frame |

## Labels and matching

- Studio reads the labels for parts, settings, events, and keys from language files.
- Studio fills a step parameter from an event payload field with the same glossary term and marks it as **Matched**.
- Names entered in Studio are saved in the assembly’s language file.
- Bindings established by connectors appear in gray and are marked **Auto**.

## Open, edit, and save

Studio opens the manifest, its language file, and the layouts, then saves them in the format defined by the standard. See [Component directory and manifest](/en/guide/smart-components/folder/#manifest-file-format). Untouched content stays byte-for-byte identical. This includes `x-` fields (canvas positions are in `x-studio`), `$comment`, rule order, `id`, `version`, `family`, role names, and the **Auto** marker on connectors. Studio writes assembly strings to the assembly’s language file.

## Renaming

- Renaming an interface member changes the interface. This includes a setting (its `parent`-owned key), a value, an event, an action, or a parameter. Studio bumps the major component `version`.
- Other renames preserve the interface.
- Studio updates every affected binding, step, read, `data.<key>` trigger, language file, and layout. The rule keeps its `id`.

AI tools also preserve untouched content by applying a patch to the manifest. See [AI tools](/en/guide/smart-components/ai/#patch-a-manifest).

## Advanced options

Use **Advanced** to access these less common features:

- Adding connection points manually
- Connectors
- Optimistic keys

## See also

- [Assemblies](/en/guide/smart-components/assemblies/) describes parts, data, and bindings.
- [Rules](/en/guide/smart-components/rules/) explains the model behind the rule dialog.
- [Language](/en/guide/smart-components/language/) describes the files that supply Studio’s labels.
