---
title: "JavaScript API"
description: "Find public functions and objects on window.SF, grouped by when they become available."
---

# JavaScript API

The framework exposes its functions and objects on `window.SF`. This index groups public names by the code that makes them available and links to the relevant [function guide](/en/guide/functions/) or reference page. Each component's reference page documents its scripting API, such as `SF.Input` or `SF.Tabs`.

Public names follow the same [change lifecycle](/en/guide/connection/change-lifecycle/) as attributes. Renames and removals must go through the change log. Internal runtime names under `SF.__internal` can change in any release. Keep page code on the public API. Legacy names directly on `SF`, such as `SF.send` and `SF.litHtml`, remain available until the date in the change log. Their use is recorded in `SF.deprecations`.

Component sets (pro, view, chat, mail, editor, effects, and chart) expose their functions through `SF.package('<set>')`. Each set documents its own functions. See [Component set API](/en/guide/functions/loading/package/).

## API by layer

This index follows `core/contracts/public-js-api.json` for release `ui-87018fb0417e` and is updated with the release.

### Core

These names are available as soon as `core.js` executes.

| Name | Purpose | Reference |
|:---|:---|:---|
| `SF.aliases` | Lists legacy event, option, and attribute names for an element. | [Names and shared terminology](/en/guide/smart-components/names/) |
| `SF.Assembly` | Provides the assembly runtime. | [Assemblies](/en/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Exposes width breakpoints to scripts. | [Breakpoints](/en/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Enables click-to-copy for inline code. | [Copy inline code](/en/guide/functions/actions/code-copy/) |
| `SF.Composition` | Provides composition and block editor helpers. | [Composition API](/en/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Shows feedback for a custom copy button: a check mark, a screen reader announcement, or a hint if copying fails. | [Copy text](/en/guide/functions/actions/copy-text/) |
| `SF.copyText` | Writes text to the clipboard. | [Copy text](/en/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Reports supported legacy names and their replacements. | [Change lifecycle](/en/guide/connection/change-lifecycle/) |
| `SF.device` | Identifies the component's mobile or desktop layout and the page's pointer type. Filters items by their devices setting. | [Device layout and pointer](/en/guide/functions/screen/device/) |
| `SF.displaySettings` | Provides the user's site preferences for text size, color scheme, spacing, and motion. | [Display settings](/en/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | Starts the first request for a port declared in markup before component code loads. | [Server data](/en/guide/smart-components/data/) |
| `SF.Effects` | Legacy name for the background effects engine. Use `SF.package('effects')`. | [Background effects](/en/guide/layouts/building/background-effects/) |
| `SF.format` | Formats dates, days, numbers, and file sizes in the page language. | [Dates, numbers, and sizes](/en/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Updates one block through its links and forms without reloading the page. | [Block refresh](/en/guide/layouts/building/block-refresh/) |
| `SF.icons` | Provides a list of icons for the user to choose from. | [Icon selection](/en/guide/functions/person/icons/) |
| `SF.language` | Provides the page language and additional component translations. | [Page language](/en/guide/functions/text/language/) |
| `SF.loadRuntime` | Loads the shared smart component runtime. Loader calls this function. | [Loading and shared runtime](/en/guide/smart-components/runtime/) |
| `SF.locales` | List of SIMAI languages and selection of the system language from it. | [Page language](/en/guide/functions/text/language/) |
| `SF.longPress` | Handles touch-and-hold gestures for lists, cards, and boards. | [Long press](/en/guide/functions/screen/long-press/) |
| `SF.Mask` | Applies an input mask to a field and formats values with that mask. | [Input masks](/en/guide/functions/text/mask/) |
| `SF.menu` | Opens the page's action menu at a button or point and returns the selected item. | [Context menu](/en/smart/navigation/context-menu/#one-menu-for-the-page) |
| `SF.newTabLink` | Adds or reapplies the indicator and accessible text for links that open in a new tab. | [Links](/en/components/navigation/link/#new-tab) |
| `SF.notifications` | Exposes notification area settings and displayed messages. | [Notifications](/en/guide/functions/actions/notify/) |
| `SF.notify` | Displays a message in the page's notification area. | [Notifications](/en/guide/functions/actions/notify/) |
| `SF.package` | Returns the API registered by a component set. | [Component set API](/en/guide/functions/loading/package/) |
| `SF.pageLanguage` | Returns the effective language for a page node. | [Component text](/en/guide/functions/text/page-text/) |
| `SF.pageText` | Returns a component string in the node's language. | [Component text](/en/guide/functions/text/page-text/) |
| `SF.Position` | Keeps a popup aligned with its anchor. | [Anchor positioning](/en/guide/functions/screen/position/) |
| `SF.Preferences` | Stores user preferences such as order, width, and sorting. | [View preferences](/en/guide/functions/person/preferences/) |
| `SF.readingPosition` | Saves the reader's position in a scrollable column. | [Reading position](/en/guide/functions/screen/reading-position/) |
| `SF.ready` | Waits for Loader startup. Use it as a promise or call it as a function. | [Loader readiness](/en/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Navigates by replacing the page's content region. | [Page region navigation](/en/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Provides loading rules and registers component packages. | [Component packages](/en/guide/connection/loader/#component-packages) |
| `SF.runtimeModule` | Provides a shared runtime module for a built smart component. | [Loading and shared runtime](/en/guide/smart-components/runtime/) |
| `SF.safeHref` | Checks whether a link URL can be retained. | [External HTML](/en/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Sanitizes external HTML before insertion into a page. | [External HTML](/en/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Page keyboard shortcuts: registration, conflicts, and key display. | [Tooltip: keyboard shortcut](/en/smart/feedback/tooltip/) |
| `SF.tags` | Lists legacy tags for renamed smart components. | [Names and shared terminology](/en/guide/smart-components/names/) |
| `SF.workspace` | Controls the workspace list, main region, and panel. | [Workspace](/en/guide/layouts/building/workspace/) |

### Loader

These names become available together when Loader starts, after `sf-loader-init` or `await SF.ready`.

| Name | Purpose | Reference |
|:---|:---|:---|
| `SF.create` | Creates a component element by name. | [Create an element](/en/guide/functions/loading/create/) |
| `SF.createAsync` | Creates an element and waits for its tag to be defined. | [Create an element](/en/guide/functions/loading/create/) |
| `SF.Loader` | Loads components on demand and watches for newly inserted markup. | [On-demand loading](/en/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Loads the smart component base. | [Load the smart component base](/en/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Provides a promise for the smart component base regardless of how it loads. | [Load the smart component base](/en/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Legacy name for `SF.whenDefined`. | [Wait for an element](/en/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Waits for a smart element to be defined. | [Wait for an element](/en/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Loads the field renderer set. | [Field renderers by property type](/en/guide/smart-components/field-renderers/) |

### Smart component base

These names become available when the first smart element loads on the page or after `await SF.loadSmartBase()`.

| Name | Purpose | Reference |
|:---|:---|:---|
| `SF.html` | Template tag for rendering smart elements. | [Custom smart components](/en/guide/functions/loading/smart/) |
| `SF.nothing` | Represents an empty position in a template. | [Custom smart components](/en/guide/functions/loading/smart/) |
| `SF.render` | Renders a template into a node. | [Custom smart components](/en/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Base class for a smart element. | [Custom smart components](/en/guide/functions/loading/smart/) |
| `SF.smart` | Provides the base class and helpers for custom smart components. | [Custom smart components](/en/guide/functions/loading/smart/) |

### Component scripts

Each object becomes available when Loader loads the corresponding component from the page markup. Follow the component reference for its methods.

| Name | Reference |
|:---|:---|
| `SF.AdminMenu` | [Admin menu base](/en/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Badges](/en/components/feedback/badges/#anchored-badge) |
| `SF.ButtonGroup` | [Button group](/en/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Carousel](/en/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Checkbox](/en/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Clipboard](/en/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Editor overlay](/en/smart/editor/composition-overlay/#methods) |
| `SF.CountryCode` | [Country code](/en/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [File download](/en/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Field renderers by property type](/en/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [File upload](/en/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Flag](/en/components/content/flag/#javascript) |
| `SF.Gallery` | [Gallery](/en/smart/content/gallery/#viewer-without-a-gallery-element) |
| `SF.Highlight` | [Code highlighting](/en/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Inline editor](/en/smart/editor/inline-editor/#methods) |
| `SF.Input` | [Text inputs](/en/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Progress bar](/en/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Progress scale](/en/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Radio buttons](/en/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Range slider](/en/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Resizing](/en/smart/overlays/resizer/#methods) |
| `SF.Scrollbar` | [Scrollbar](/en/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Content slider](/en/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Drag and drop](/en/smart/editor/sortable/#methods) |
| `SF.Spinner` | [Spinner](/en/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Switch](/en/components/forms/switch/#javascript) |
| `SF.Tab` | [Tabs: legacy names](/en/components/navigation/tabs/#previous-names) |
| `SF.Tabs` | [Tabs](/en/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Text area](/en/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Color: themes in code](/en/smart/forms/color/#theme-in-code) |
| `SF.Toast` | [Toast notifications](/en/components/feedback/toast/#javascript) |
| `SF.Tree` | [Tree](/en/components/navigation/tree/#javascript) |
| `SF.Verification` | [Verification code](/en/components/forms/verification/#javascript) |

## See also

- [Functions](/en/guide/functions/) groups function examples by task.
- [How Loader works](/en/guide/connection/loader/) explains page startup and when names become available.
- [Change lifecycle](/en/guide/connection/change-lifecycle/) describes how public names are renamed and removed.
