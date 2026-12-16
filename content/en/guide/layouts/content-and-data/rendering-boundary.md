---
title: "Framework and product responsibilities"
description: "Learn which parts of a layout the framework handles and which belong to the product."
---

# Framework and product responsibilities

The framework assembles the interface. It resolves the Recipe, validates the Document, escapes text, calls type renderers, and lists the required assets. The product handles data access, permissions, routing, caching, storage, publication, and user actions.

| Framework | Product |
|:---|:---|
| Resolves the Recipe using authorized inputs | Reads data from a database, API, or content management system |
| Validates the Document and escapes text | Checks access permissions |
| Calls type renderers and lists assets | Chooses routes and URLs |
| Displays loading, empty, and error states | Caches, saves, publishes, and rolls back pages |
| Reports dependencies | Handles user actions |

Establish these responsibilities before integrating a layout with an application. This keeps passwords, database queries, and authorization logic out of JSON that a client might see.

For example, the framework displays a catalog heading, filters, and product cards. The product retrieves the items, hides restricted prices, and handles Add to cart. The layout arranges these elements. The product determines who can buy an item and how much stock is available.

The renderer receives a resolved Document with all required data. This lets the server and browser reproduce the same result. See [The renderer uses resolved data](/en/guide/layouts/introduction/document-flow/#the-renderer-uses-resolved-data).
