---
title: "The framework and your project"
description: "See how SIMAI Framework handles presentation and interaction, and which decisions belong to your project."
---

# The framework and your project

The framework **renders the interface and manages interactions**. Your project **retrieves and saves data, checks permissions, and carries out actions**.

| Framework responsibilities | Project responsibilities |
|:---|:---|
| Appearance, themes, sizing, and layout | Page content and copy |
| Whether a menu is open, which value is selected, and which tab is active | The cart, the order, and the database record |
| Displaying loading, empty, and error states | Server requests, authorization, and access tokens |
| Keyboard interaction, focus, and accessible names | User roles and permissions |
| Emitting an event when someone selects a value | Deciding how to use the selected value |
| Page layout structure | The data the layout references |

Consider a product catalog:

| The framework displays | The project handles |
|:---|:---|
| Filter fields and selected values | Retrieving filter options and applying the query |
| Product cards, a loading state, and an error message | Fetching products and reporting the result |
| The Add to cart button and its states | Checking permissions and stock, then saving the cart |

When someone clicks Add to cart, the button shows its pressed state and emits an event. The project checks stock and permissions, saves the cart, and passes the updated state back to the interface. Stock levels and purchase eligibility are project decisions.

Two rules follow from this division:

- **The framework is independent of the backend.** It contains no code specific to a CMS or server, so the same distribution works across projects.
- **Extend the framework in your project.** Keep custom styles in your own layer and local components alongside the framework. Fix gaps in the framework itself in `ui-source` and pick up the fix in the next release.
