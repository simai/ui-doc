# Reference page standard

One structure per catalogue page type — utility, component, Smart component —
so a reader finds the same thing in the same place on every page, and so the
parts that restate the release are generated from it instead of copied by
hand. It replaces `utility-page-reference.md` and
`component-page-reference.md`; pages did not follow those, because nothing
checked them.

`scripts/audit-reference-pages.mjs` enforces it (part of `docs:check`) for
every page enrolled in `config/reference-pages.json`; migrated pages are
enrolled and the list only grows. `scripts/build-reference-sections.mjs`
writes the generated sections of enrolled utility and component pages.

Model: MDN and Tailwind for utilities, Vue and MDN for components. A
catalogue page is reference, not a lesson: it answers «what is it, what does
it look like, what exactly can I write». Lessons stay in the guide and link
here.

## Every page

- Front matter: `title` (the Russian name), `description` (one sentence: what
  it does for the reader). No badges in the body: the generated sections
  carry the facts badges repeated. The one exception is generated: on a
  Smart page `scripts/build-smart-reference.mjs` writes one line under the
  H1 with the tag and the version of every component the page documents
  (owner remark R007, 2026-11-07): one composite badge per component, the
  tag with the version as its value (`:badge[sf-button]{value=1.4.1 …}`,
  owner decisions C317-C318), outline on-surface
  (`{variant=outline scheme=on-surface size=1/2}`, owner decision C140:
  a mark beside a title is outline). A class component page gets the same
  line from `scripts/build-reference-sections.mjs`: its `sf-` block and the
  version of the component's passport (dispatcher call on D01,
  2026-11-10). The audit fails either page without it
  (`version_badges_missing`) or with a version left in its prose
  (`version_in_prose`).
- A component page shows only what to write today: no earlier names, no
  retired attributes, variables or appearances, no «работает до …». Earlier
  names live in one place, the generated «Прежние имена по компонентам» of
  the names guide (`content/ru/guide/smart-components/names.md`); the audit
  fails a page that still carries them (`earlier_names_on_page`), unless the
  page documents an alias as its subject (`alias_of` in
  `config/reference-pages.json`). Owner remark R006, 2026-11-07.
- `# <title>`, then one or two sentences: what it does and when to choose
  it. No «Модификатор …», no CSS property lists here — that is the classes
  section.
- `## Пример` with one live `:::example`, right after the introduction.
- Section names are exactly the ones below, in that order. Optional sections
  may be left out; nothing else may be added at H2. Detail goes into H3
  inside the sections listed.
- Language rules of the guide: Russian, present tense, plain; no history
  («раньше», «теперь», «было», «стало», «в новой версии», «с версии»), no
  plans («будет», «появится»), no versions in prose.
- Every class in an example or code block exists in the release
  (`docs:example-classes:check`); every fact is read from the pinned release.

## Utility page — `content/ru/utilities/**`

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| 1 | `## Пример` | yes | hand: live `:::example` blocks, see below |
| 2 | `## Классы` | yes | generated from `distr/utility/<family>/` |
| 3 | `## Переменные` | when the family reads tokens | generated: the theme tokens it reads and their default values |
| 4 | `## Применение` | yes | hand: how to choose, common combinations, short snippets |
| 5 | `## Ограничения` | no | hand: what does not work, direction (LTR/RTL), accessibility |
| 6 | `## См. также` | no | hand: links |

`## Классы` is a table
`| Класс | CSS | Значения |`, one row per class (the logical rule over its
LTR/RTL fallbacks); a run of classes that differ in one value is one row
`name-{значение}` once the family has more than twenty classes. One line
under the table names the conditions the family supports: screen-width
prefixes (`sm:` … `xxl:`, by name only — the widths are the guide's to
state) and state prefixes (`hover:`, `focus:` …), or «нет». The
families a page documents are named in its `config/reference-pages.json`
entry.

Examples are visual, as in Tailwind: the reader sees what each value does.
`## Пример` holds one live example per group of values (a scale shown as a
row of samples labelled with their class; a responsive prefix shown with a
note to resize; a state prefix shown on an element to hover or focus).
Every example labels each sample with the class it demonstrates.

## Component page — `content/ru/components/**`

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| 1 | `## Пример` | yes | hand: the component in its most common form |
| 2 | `## Разметка` | yes | hand: the minimal correct markup and which parts are required |
| 3 | `## Варианты` | when the component has them | hand: one H3 per modifier axis (вид, схема, статус, размер, иконки …), each a short description and a live example showing every value of that axis |
| 4 | `## Состояния` | when it has them | hand: one H3 per state (недоступна, загрузка, активна …) with a description and a live example |
| 5 | `## Применение` | no | hand: one H3 per everyday task the component solves (a language switch, a user menu), each with a live example and the reason for the choice (owner, 2026-11-06) |
| 6 | `## Доступность` | yes | hand |
| 7 | `## JavaScript` | when it has a public runtime API | hand now; generated from `public-js-api.json` once the release ships it |
| 8 | `## Классы` | yes | generated from `distr/component/<name>/css` |
| 9 | `## Переменные` | when it has its own variables | generated: each `--<block>…` property, its default, what it sets |
| 10 | `## См. также` | no | hand |

`## Классы` groups the component's public classes: the block, its parts
(`sf-x-…`) and modifiers (`sf-x--…`) and sizes apart. Modifiers the change journal keeps only for
compatibility are left out (D03): the names guide lists them.
A component that ships only a script (theme, hide-show) is enrolled with
`"css": false`: it has no «Классы» or «Переменные».
`## Переменные` shows what the look is built from. When the release's
`core/contracts/public-variables.v1.json` lists the component, the section
splits in two: `### Настройка` — the public variables (stable, renamed only
through the change journal), each with its summary from
`config/public-variables.ru.json`, its default token and what it varies
with, plus a one-rule override example; and `### Устройство` — every other
`--<block>…` property, internal wiring a project does not set. A component
without public variables keeps the single table, described as internal
wiring. A public variable summary without a translation fails the generator.

## Smart component page — `content/ru/smart/**`

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| 1 | `## Пример` | yes | hand |
| 2 | `## Применение` | yes | hand: when to use it, the decisions a reader makes; one H3 per topic |
| 3 | `## Доступность` | yes | hand: the scenario (labels, focus, keys in context) |
| 4 | `## Справочник API` | yes | generated (`scripts/build-smart-reference.mjs`) |
| 5 | `## См. также` | no | hand |

A page for a component the release does not ship is removed and its address
redirected; a catalogue does not describe what a reader cannot load.

### Smart component page, standard 2

The owner asked (2026-10-23) for Smart pages laid out like component pages,
because an interface is built from Smart components, not from classes: the
reader expects the same «what does it look like, what can I write» before the
scenarios. A page moves to it with `"standard": 2` in its
`config/reference-pages.json` entry; the audit then holds it to this list and
requires a live example under every H3 of «Варианты» and «Состояния», as on a
component page. Pages move one by one, and new Smart pages start here.

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| 1 | `## Пример` | yes | hand: the component in its most common form |
| 2 | `## Разметка` | yes | hand: the minimal correct tag, the attributes it cannot work without, the slots and what goes in them |
| 3 | `## Варианты` | when it has visual axes | hand: one H3 per axis (вид, схема, размер, иконка, форма …), a short description and a live example showing every value |
| 4 | `## Состояния` | when it has states | hand: one H3 per state (недоступен, загрузка, ошибка, только чтение …) with a live example |
| 5 | `## Применение` | yes | hand: when to choose it, the decisions a reader makes, behaviour and events; one H3 per topic |
| 6 | `## Доступность` | yes | hand: the scenario (labels, focus, keys in context) |
| 7 | `## Справочник API` | yes | generated (`scripts/build-smart-reference.mjs`) |
| 8 | `## См. также` | no | hand |

### Smart component page, standard 3

The owner asked (2026-11-02) for the Smart page to read like the class page
it builds on, with the reference a reader scans rather than reads. A page
moves to it with `"standard": 3` in its `config/reference-pages.json` entry;
Buttons (`smart/actions/buttons.md`) is the prototype. The catalogue lives at
`/ru/smart/` (moved from `/ru/smart-components/` the same day, with a
redirect for every page).

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| — | introduction | yes | hand; when a class twin exists, a line «То же на классах — …» links it |
| 1 | `## Пример` | yes | hand |
| 2 | `## Разметка` | yes | hand: the minimal tag, how the label and slots are given |
| 3 | `## Варианты` | when it has visual axes | hand: the class page's H3 names with the attribute they describe («Вид `appearance`», «Размер `size`» …), each with a specimen grid (below) |
| 4 | `## Состояния` | when it has states | hand: one H3 per state with a live example |
| 5 | `## Поведение` | no | hand: events, methods and JavaScript in context; one H3 per topic |
| 6 | `## Применение` | no | hand: one H3 per everyday task the component solves, each with a live example and the reason for the choice; it replaces a separate «Решения» section (owner, 2026-11-06) |
| 7 | `## Доступность` | yes | hand |
| 8 | `## Справочник` | yes | generated: attributes (the ones every Smart component has — `template`, `root-class`, `root-style` — last, under «Общие для всех компонентов»), methods and events as tables (events without their aliases), then «О компоненте» (tag and contract, delivery, readiness, accessibility facts, layout node, source) |
| 9 | `## См. также` | no | hand |

The generated «Минимальная разметка» and «Свойства в документе макета» are
not repeated here: the page's «Разметка» shows the markup, and the layout
document's value rule is in its guide, linked from «О компоненте».

Rules that come with it:
- **The name is the base component's name.** A Smart page carries the Russian
  title of the component page it builds on («Переключатель», «Боковая
  панель»), never the tag's English name; the section «Смарт-компоненты»
  tells the two apart. A Smart component with no class component gets a
  Russian name of its own.
- **Every example can be seen at full width.** An example whose layout
  depends on the window (panels, sheets, menus, tables) is rendered in the
  sandbox (`preview="sandbox"`), which gives the full-width viewer.
- An axis is shown by values, not by prose: a size axis is one example with
  every size side by side, labelled; a state is the component in that state.
- **One specimen grid for every axis** (owner remark R002, 2026-11-07). The
  values sit in equal cells, each specimen centred in its cell, with one
  small muted line under it that holds the value alone — no attribute name
  and no code chip, since the H3 already names the attribute. The grid is
  utilities only, so the example stays inline (`preview=inline` on its
  `:::example` keeps the container query from forcing a sandbox):

  ```html
  <div class="query-container">
    <div class="grid grid-col-2 cq-sm:grid-col-3 cq-md:grid-col-5 gap-4">
      <div class="flex flex-col items-cross-center gap-2">
        <div class="flex flex-1 items-cross-center"><sf-button text="Сохранить" appearance="tonal"></sf-button></div>
        <span class="text-1/2 color-on-surface-variant wrap-none">tonal</span>
      </div>
      …
    </div>
  </div>
  ```

  Columns follow the example's own width, not the window's: two on a
  phone, three from 32rem, five from 44rem. A grid of fewer values uses
  fewer columns at the widest step, and a grid whose largest specimen is
  wider than its cell (a size scale up to `3`) uses one column on a phone
  and three above: a specimen never leaves its cell.
- **A live example says what it sends.** An example that reacts — a form,
  a toggle, a shortcut, a choice — shows its events in the shared event
  log under it: `examples/shared/event-log.js`, copied into the example's
  `index.js` by `composer docs:example-helpers:sync` and checked by
  `docs:check` (owner remark R011, 2026-11-07).

### Smart component page, standard 4 (draft, R022)

A rewrite of the third standard from three critics' review of Buttons
(2026-11-07), pending the owner's acceptance; Buttons is the only page on it.
A page moves to it with `"standard": 4`. The reference is the third
standard's, generated the same way.

| # | Section | Required | Written by |
|:--|:---|:---|:---|
| — | introduction | yes | hand, as in the third standard |
| 1 | `## Пример` | yes | hand: the live example and the minimal tag |
| 2 | `## Когда брать` | no | hand: the choices a reader makes before writing it |
| 3 | `## Когда не брать` | no | hand: the alternatives, each with a link to what to take instead (owner, 2026-11-09) |
| 4 | `## Частые задачи` | no | hand: one H3 per everyday task, with code that copies as is |
| 5 | `## Внешний вид` | when it has visual axes | hand: one H3 per axis, each with a live example |
| 6 | `## Состояния` | when it has states | hand: one H3 per state, each with a live example |
| 7 | `## Сочетание клавиш` | no | hand: when the component draws and listens for a shortcut |
| 8 | `## Работа из кода` | no | hand: events (which fires when), properties; methods link the reference |
| 9 | `## Доступность` | yes | hand, with code for each point |
| 10 | `## Справочник` | yes | generated, as in the third standard; a hand-written `### Для разработчика` after the tables (the traps) is kept by the generator; the component's places (slots) and public variables are tables there once `config/smart-reference.json` describes them |
| 11 | `## См. также` | no | hand |

Section rules: a heading is up to three plain Russian words, no code; under a
feature heading one line names the attribute, its default and links the
reference («`appearance` · по умолчанию `default` · справочник»); the first
sentence says why, without values; three values or more are a table
«Значение | Когда брать»; «Учтите:» at most once per section and only for a real trap; tables carry
no «(по умолчанию)» — the attribute line says it; example tabs are named in
two or three words; a code block that repeats the example's HTML tab is left
out.

## Generated sections

A generated section is rewritten whole by its generator and checked by
`--check`; editing it by hand fails the check. To change its content, change
the release (manifest, CSS) or the generator.
