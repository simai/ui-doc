---
title: "Choice cards"
description: "Select one or more options with a price, delivery time, or description, such as shipping, payment, plans, modules, or templates."
---

# Choice cards

Use cards when choosing a shipping or payment method, plan, site template, or installation module. Each option has a price, time estimate, or explanation. Put the price and time next to the name and make the whole card clickable.

## Example

Try checkout in a pump store. Select a shipping method to update the total below. Select Place order without choosing a payment method to see the error and move focus to the group.

:::example {id="recipes/choice-cards/overview" label="Shipping and payment" preview=sandbox log="change" log_console=true log_open=false}
:::

## When to use it

| If | Layout |
|:---|:---|
| Two to six options, each with a description, price, or time estimate | Rows with `layout="list"`: one border, separators between rows, and a radio indicator at the start. Suitable for shipping and payment. |
| Compare two to four offers | Tiles with `layout="tile"`: a radio indicator in the top right and a price below a divider. Suitable for plans and modules. |
| Choose by appearance | Use `layout="picture"` with an edge-to-edge image and a label below, for example for site templates. |
| Allow several selections | Use `multiple` to display checkboxes inside the cards. |
| More than six options | Display the first six and a “Show all N” button below. |
| Short options with no explanation | Use [radio buttons](/en/smart/forms/radio/), a [segmented control](/en/smart/actions/segmented/), or a [dropdown](/en/smart/navigation/dropdown/). |

## Variants

### Tiles and pictures

Use tiles with the price below a divider for plans. Use pictures for site templates.

:::example {id="recipes/choice-cards/variants" label="Plan and template" preview=sandbox log="change" log_console=true log_open=false}
:::

### Many options

The Larena installer offers nine modules. It shows the first six and a “Show all 9” button. A selected module remains visible even if it would otherwise be hidden.

:::example {id="recipes/choice-cards/variants-2" label="Modules" preview=sandbox log="change" log_console=true log_open=false}
:::

## States

:::example {id="recipes/choice-cards/states" label="Selection states" preview=sandbox}
:::

## On phones

Open the examples at phone width. List rows remain rows, tiles stack vertically, and picture cards turn into rows with the picture on the left and the label on the right.

## Density

The store uses regular density. The Larena installer and admin area use compact density, with padding and text one step smaller.

:::example {id="recipes/choice-cards/density" label="Regular and compact density" preview=sandbox}
:::

## UI copy

- Give the group a label that names the choice: “Shipping,” “Payment,” or “Plan.”
- Keep option names short. Use the description to distinguish them: “Over 2,000 pickup locations. Held for 7 days.”
- Put price and time in separate fields at the edge: “₽150,” “1–2 days.” Write “Free” for a free option.
- Explain why an option is unavailable: “Temporarily unavailable for pumps over 20 kg.”
- State the next action in an error: “Choose a payment method.”
- Include the number of options in the button label: “Show all 9.”

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Group | [Choice cards](/en/smart/forms/input-choice/) | Place `label` above the cards. Choose `list`, `tile`, or `picture` for `layout`. Set `multiple` to allow several selections. |
| Card | [Choice cards](/en/smart/forms/input-choice/) | An `items` entry: `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image`, `disabled`. |
| Hint and error | [Choice cards](/en/smart/forms/input-choice/) | `hint`, `required`, `invalid`, and `error-message` |
| Show all | [Button](/en/smart/actions/buttons/) | Use `appearance="ghost"` and `scheme="on-surface"` below the cards. The page shows the first six and any selected cards. |
| No options | [Alert](/en/smart/feedback/alert/) | Use `status="warning"` and explain the reason and next action. |
| Loading | [Skeleton](/en/smart/feedback/skeleton/) | Match the row dimensions. |

## Accessibility

Keyboard navigation:

1. Tab enters the group at the selected card or the first card if none is selected. Arrow keys move and select, skipping disabled options.
2. In `multiple` mode, each card is a Tab stop. Space toggles selection.
3. “Show all 9” is a regular button. After activation, focus moves to the first newly revealed card.
4. Submitting without a payment method focuses the group and announces the error as its description.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Group | “Shipping, group, Delivery times start at payment” | `label`, `hint` |
| Card | “Pickup point, Best value, ₽150, 1–2 days, selected” | `label`, `badge`, `price`, `term` |
| Disabled card | “Postal delivery, unavailable, Temporarily unavailable…” | `disabled`, `caption` |

## Implementation guidelines

:::example {id="recipes/choice-cards/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Make the whole card clickable.** Give pointer and touch users a larger target than the radio indicator.
- **Show selection with a border, a light fill, and the radio indicator.** Keep the indicator visible alongside the fill.
- **Limit the initial set to six cards.** “Show all N” keeps a long list of options from overwhelming the form.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Choice cards, release ui-1ed6b6c9a040.
Rules:
1. Use sf-input-choice with a label for options with a description, price, or time estimate. Use layout="list" for shipping and payment, layout="tile" for plans and modules, layout="picture" for visual choices such as templates, and multiple for more than one selection.
2. Each card is an items entry with value, label, caption, price, term, badge, icon, image, and disabled. Explain why an option is disabled in its caption.
3. Use required for a required group. On error, set invalid and error-message and focus the group.
4. For more than six options, show the first six and all selected cards. Place an sf-button with appearance="ghost" and scheme="on-surface" labeled “Show all N” below. After activation, focus the first newly revealed card.
5. If there are no options, use sf-alert status="warning" to state the reason and next action. While loading, use an sf-skeleton sized to the rows.
6. For short options without explanations, use sf-radio, sf-segmented, or sf-dropdown. -->
<sf-input-choice name="delivery" label="Shipping" layout="list" value="pickup" hint="Delivery time starts when payment is received." items='[
  {"value":"courier","label":"Courier delivery","caption":"Choose a delivery window. We will call an hour before arrival.","price":"₽350","term":"2–3 days"},
  {"value":"pickup","label":"Pickup location","caption":"Over 2,000 locations, with seven-day pickup","price":"₽150","term":"1–2 days","badge":"Best value"},
  {"value":"post","label":"Russian Post","caption":"Temporarily unavailable for pumps over 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Payment" layout="list" required error-message="Choose a payment method." items='[
  {"value":"card","label":"Pay by card online","caption":"Mir, Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"Faster Payments System","caption":"Scan the QR code in your banking app","icon":"qr_code_2"}]'></sf-input-choice>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena and Bitrix stores | Checkout: shipping and payment |
| Larena installer | Site template and modules |
| simai.io portal | Plan |

## Implementation notes

The page supplies the loading skeleton for choice cards because the field has none of its own. It also implements the six-card limit and “Show all N.”

## See also

- [Choice cards](/en/smart/forms/input-choice/) — all settings
- [Radio buttons](/en/smart/forms/radio/) — short choices without descriptions
- [Settings form](/en/recipes/edit/settings-form/) — choices within a larger form
