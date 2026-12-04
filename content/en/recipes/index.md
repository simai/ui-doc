---
title: "Recipes"
description: "Build common admin and website screens with SIMAI Framework. Explore working examples, component choices, implementation guidance, and instructions for AI agents."
---

# Recipes

Each recipe shows one way to build a common screen from Framework components. Try the working example, see when to use it, and follow the links to its components. Paired examples illustrate common mistakes. A copyable block brings the markup and rules together for an AI agent.

Recipes help developers and agents build the same screen consistently. For individual parts and settings, see [components](/en/components/) and [smart components](/en/smart/).

## Recipes by task

Choose a recipe based on what users need to do: wait for a result, find an item, make or undo a change, read an update, or navigate to another section.

### Progress and waiting

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Empty state and first action](/en/recipes/progress/empty-state/) | A section is empty or a search returned no matches. | Empty state, button, list |
| [File upload with progress](/en/recipes/progress/file-upload-progress/) | Users add files and wait for them to upload. | File upload, progress bar, progress ring, alert |
| [First paint](/en/recipes/progress/first-paint/) | Data arrives after the page layout first appears. | Skeleton, list, menu, spinner |
| [Order or request status](/en/recipes/progress/order-status/) | Show the current stage and what comes next. | Steps, timeline |
| [Long-running operation](/en/recipes/progress/long-job/) | Server work takes minutes or hours. Show progress, remaining work, and the outcome. | Task progress, alert |
| [Onboarding checklist](/en/recipes/progress/onboarding-checklist/) | Users can complete setup tasks in any order and see a count such as “3 of 5.” | List, progress bar, empty state |
| [Plan usage](/en/recipes/progress/quota-usage/) | Show usage against a plan limit for storage, sites, or users. | Progress bar, list item, table |

### Find and select

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Record list](/en/recipes/find/resource-list/) | Show all records of one type, such as sites, orders, or users. | Page header, search, segmented control, list, empty state |
| [Filters in a drawer](/en/recipes/find/filter-drawer/) | Filter by three or more criteria. | Drawer, checkboxes, radio buttons, tags, list |
| [List toolbar](/en/recipes/find/list-toolbar/) | Place search, filters, columns, and saved views above a table. | Search, segmented control, settings, data view |
| [List footer](/en/recipes/find/list-bottom/) | Show the total record count, current position, and how to continue. | Pagination, Show more, dropdown |
| [Choice cards](/en/recipes/find/choice-cards/) | Each option has a description, price, or duration. | Choice cards, radio buttons, checkboxes |
| [Email and conversation list](/en/recipes/find/mail-chat-list/) | Show the sender, subject, and unread status in an inbox or conversation list. | Feed, avatar, skeleton |
| [Report date range](/en/recipes/find/report-period/) | Display report figures for the selected dates. | Date picker with presets, segmented control |

### Edit and save

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Record details](/en/recipes/edit/record-card/) | Users view a single record and occasionally edit it. | Page header, context menu, card, description list, timeline |
| [Settings form](/en/recipes/edit/settings-form/) | Save multiple settings together. | Cards, fields, radio buttons, switches, buttons, alert |
| [Saving a form and handling errors](/en/recipes/edit/save-and-errors/) | Show a pending save, validation errors, or a conflict with another edit. | Button, alert, fields, tabs |
| [Checkout](/en/recipes/edit/checkout/) | Guide users through the cart, delivery, payment, and confirmation. | Steps, choice cards, date picker, phone input, fields |
| [Form in a dialog](/en/recipes/edit/dialog-form/) | Show a short form with two or three fields above a page. | Dialog, fields, checkbox, buttons |
| [Brand color and theme](/en/recipes/edit/brand-theme/) | Let site owners choose a brand color and theme. | Color picker, theme generator, menu |

### Delete and undo

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Delete](/en/recipes/remove/delete/) | Delete a personal or shared item, or remove an item permanently. | List, alert with Undo, confirmation, dialog |
| [Row selection and bulk actions](/en/recipes/remove/bulk-actions/) | Apply one action to several rows. | Data view, checkboxes, confirmation, alert |

### Notifications

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Dashboard with tiles](/en/recipes/notify/dashboard/) | Show issues that need attention and key metrics on the first screen. | Needs attention, metric tiles, timeline |
| [Notification list](/en/recipes/notify/notifications/) | Display events awaiting the user’s attention. | Icon button, popover, segmented control, list grouped by day |
| [Copy to clipboard](/en/recipes/notify/copy/) | Copy a key, command, number, or link for use elsewhere. | Copy button, code block, field, table |
| [Choosing a message](/en/recipes/notify/which-message/) | Choose where to display a message: in a bar, an alert, or a dialog. | Alert bar, alert, toast, confirmation |
| [System alert bar](/en/recipes/notify/system-bar/) | Announce product-wide information, such as scheduled maintenance or billing. | Alert bar, button |

### Navigation

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Admin shell](/en/recipes/navigate/admin-frame/) | Build an application with a navigation column on the left and a page header. | Menu, page header, breadcrumbs, drawer |
| [Site header](/en/recipes/navigate/site-header/) | Place the logo, sections, search, language, and theme controls in one row. | Site header, menu, search, language selector, icon buttons |

### Appearance

| Recipe | When to use it | Components |
|:---|:---|:---|
| [Website hero and promotion](/en/recipes/decorate/hero-and-promo/) | Introduce the site and direct visitors to an action on the first screen. | Heading, text, buttons |

## How recipes are selected

The catalog covers screens and actions that appear frequently in admin interfaces and websites and often vary between implementations:

- **Lists, record details, and forms** cover the three main tasks when working with records: finding, viewing, and editing.
- **Deletion and empty sections** need particular care. Users can delete the wrong item or reach an empty screen with no clear next step.
- **Filters, dashboards, and notifications** are often rebuilt from a different combination of parts each time.
- **Copying** appears on almost every screen, whether users need a key, a command, a number, or a link.

Every recipe uses components included in the Framework release pinned by this documentation.

## How to read a recipe

- **Example.** Try the controls and watch the events in the log below the example.
- **When to use it.** Check whether this recipe suits the task or whether another recipe or component fits better.
- **Components.** Follow links to the individual parts and see which settings the recipe uses.
- **States.** See the screen while loading, when empty, after an error, and in read-only mode.
- **On phones.** See which controls move into a menu or wrap onto a second row.
- **Density.** Compare regular and compact layouts side by side.
- **Accessibility.** Follow the keyboard path and check what a screen reader announces.
- **Implementation guidance.** Compare paired examples. Green borders identify the recommended pattern and red borders identify common mistakes.
- **Copy for AI.** Copy the complete block of markup and instructions into the agent’s task. The rules at the top take precedence over the example below them.
