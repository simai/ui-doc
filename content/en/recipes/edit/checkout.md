---
title: "Checkout"
description: "Guide shoppers through the cart, delivery, payment, and confirmation. Show prices and delivery times, restrict delivery dates, include the country calling code, and keep the total in the primary button on phones."
---

# Checkout

Shoppers review their cart, choose a delivery method and date, enter their phone number and address, select payment, and confirm. They need to see the remaining steps, return to completed steps without losing input, compare prices and delivery times in each row, and select only available delivery dates. Keep the total visible in a right-hand column on desktop and in the primary button on phones.

## Example

Select Next to advance or select a completed step to revisit it. Choose a different delivery method to recalculate the total. Narrow the example to phone width. The total moves from the side column into the Next button.

:::example {id="recipes/checkout/overview" label="Tea shop" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## When to use it

| Situation | What to use |
|:---|:---|
| Shoppers place their own orders on the store website | This recipe |
| Two to six delivery and payment methods differ in price and timing | Rows in one frame with a price and time in each row |
| Delivery is unavailable on some dates | A date picker with bounds |
| One-click reorder of a previous order | One button and confirmation |
| A manager enters the order in the admin interface | [Saving and form errors](/en/recipes/edit/save-and-errors/) |
| Steps track the order after payment | [Order status](/en/recipes/progress/order-status/) |

## Cart

Put a checkbox beside each item, a manufacturer checkbox above that manufacturer’s items, and Select all above the cart. Remove selected removes all checked items. The quantity control also removes a single item: at a quantity of one, the minus button becomes a trash button. Removing items from the shopper’s own cart is reversible, so apply it immediately and offer Undo in a toast.

Select a manufacturer to select its items. Deselect an item to put both the manufacturer and Select all checkboxes into their mixed state. Select Remove selected, then Undo in the toast.

:::example {id="recipes/checkout/cart" label="Cart" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## States

:::example {id="recipes/checkout/states" label="Checkout states" preview=sandbox}
:::

## On phones

The step row becomes “Step 2 of 4.” Fields form one column. The total moves from the summary column into the primary button, for example “Next · ₽5,070.” Open the full-screen example and select phone width.

:::example {id="recipes/checkout/phone" label="Phone" preview=sandbox}
:::

## Density

Store checkout uses standard density. Use compact density only when a manager makes the same choices in the admin interface.

:::example {id="recipes/checkout/density" label="Density" preview=sandbox}
:::

## UI text

- **Cart.** Use “Select all” and “Remove selected.” Name what was removed in the toast, for example “2 items removed from cart” or “Removed from cart: Tea bowl, 80 ml.” Include Undo.
- **Method.** Describe the service the shopper receives, for example “Courier delivery,” “Pickup point,” or “Postal service.” Add a short explanation such as “Delivered during your chosen time slot.”
- **Timing.** Use phrases such as “2–3 days” or “tomorrow.” **Price.** Use an amount such as “₽350” or “Free.”
- **Error.** Explain what to do, for example “Choose a payment method” or “Enter the full phone number.”
- **Primary button.** On the final step, use “Place order.” On phones, include the total, for example “Next · ₽5,070.”

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Select an item, a manufacturer’s items, or all items | [Checkbox](/en/smart/forms/checkbox/) | `checked`. Use `indeterminate` for partial selection. |
| Remove all selected items | [Button](/en/smart/actions/buttons/) | Remove selected uses `appearance="ghost"`, `scheme="on-surface"`, and `icon-start="delete"`. Set `disabled` when nothing is selected. |
| Change quantity or remove an item | [Quantity](/en/smart/forms/quantity/) | `min="1"`, `removable`, and `remove-label="Remove from cart"`. The page removes the row on `sf-input-quantity-remove`. |
| Undo after removal | [Toast](/en/smart/feedback/toast/) | `SF.notify({action: {label: 'Undo', onSelect}})` |
| Show progress and revisit completed steps | [Steps](/en/smart/navigation/steps/) | `navigation="visited"` and `current`. On phones, use `layout="count"`. |
| Delivery and payment options in one frame, with price and time at the end of each row | [Choice cards](/en/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Choose only an available date | [Date picker](/en/smart/forms/datepicker/) | `min-date`, `max-date` |
| Warehouse holiday or day off in the calendar | [Date picker](/en/smart/forms/datepicker/) | `holidays` as `{date, kind, name?}`: the day is marked with a dot, and its name appears as a line below the grid |
| Telephone field with country flag and calling code | [Phone](/en/smart/forms/country-code/) | `iso2="ru"`, `preferred` |
| Single-column fields | Page grid | `max-w-g8` |
| Back at the start, Next at the end | [Button](/en/smart/actions/buttons/) | Back uses `appearance="ghost"` and `scheme="on-surface"`. Next is primary. |
| Order total on the right or in the primary button on phones | Page card | `bg-surface-card` column and button text showing “Next” and the order total |
| Summary before placing the order | [Description list](/en/smart/content/list-description/) | `items[].label`, `value` |

## Accessibility

- Name each item checkbox after its item and each manufacturer checkbox after the manufacturer. Screen readers announce a partial selection as mixed.
- The trash button in the quantity field has its own Tab stop and the name “Remove from cart.” Entering 0 and pressing Enter also removes the item.
- After removal, move focus to Select all. The toast with Undo uses a polite announcement.

- Present methods as a labeled radio group. Up and Down select a method. Tab moves to the next field.
- Present steps as a numbered list. Mark the current step and make completed steps buttons so users can return to them.
- Let users open the calendar from the keyboard. Unavailable days cannot be selected and are announced as unavailable.
- Name the order summary region “Your order.” Announce the total on confirmation, without repeating it on every change. On phones, the button’s accessible name includes the total, for example “Next, ₽5,070.”

## Implementation guidelines

- **Show price and timing in the method row.** Shoppers can compare methods without opening each one.
- **Explain unavailable options.** Keep a method that cannot deliver to the address in the list, disabled and with a reason.
- **Keep the total visible.** On a narrow screen, put it in the primary button, where users can see it without expanding a panel.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Checkout, release ui-1ed6b6c9a040.
Rules:
1. Show progress with sf-steps navigation="visited" and items for Cart, Delivery, Payment, and Confirmation. Use layout="count" on narrow screens.
2. Use sf-input-choice layout="list" for delivery and payment options. Include label, caption, price, term, and badge. Mark unavailable options disabled and explain why in caption.
3. Use sf-input-date with min-date and max-date for the delivery date. Use sf-input-country with iso2="ru" for the phone number.
4. Arrange fields in one column no wider than max-w-g8. Place Back at the start with ghost and on-surface styling, and the primary button at the end. Label the final action “Place order.”
5. Put the order summary in a right-hand column. Below 44rem, omit that column and show the total in the primary button, for example “Next · ₽5,070.”
6. In the cart, place an sf-checkbox labeled with the product name to the left of each item. Add a manufacturer sf-checkbox above each manufacturer’s items and “Select all” above the cart. Use indeterminate for a partial selection. For “Remove selected,” use sf-button with ghost, on-surface, and icon-start="delete". Set disabled when nothing is selected.
7. Use sf-input-quantity with min="1", removable, and remove-label="Remove from cart". The page removes the row on sf-input-quantity-remove.
8. Remove cart items immediately without confirmation. Then call SF.notify with an “Undo” action that restores the items to their original positions. -->
<sf-steps aria-label="Checkout" navigation="visited" current="1"
  items='[{"label":"Cart"},{"label":"Shipping"},{"label":"Payment"},{"label":"Confirmation"}]'></sf-steps>
<sf-input-choice layout="list" label="Shipping method" name="delivery" required items='[
  {"value":"courier","label":"Courier delivery","caption":"Choose a convenient delivery window","price":"₽350","term":"2–3 days"},
  {"value":"pickup","label":"Pickup location","caption":"Over 2,000 locations","price":"₽150","term":"1–2 days","badge":"Best value"}]'></sf-input-choice>
<sf-input-date label="Delivery date" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Phone" iso2="ru" required></sf-input-country>
<sf-button id="next" text="Next"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Next · ₽5,070' : 'Next');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Where it is used

Larena stores and customer sites with shopping carts.

## Considerations

Use `min-date` and `max-date` for unavailable date boundaries and `weekend` for weekends.

## See also

- [Order or request status](/en/recipes/progress/order-status/)
- [Choice cards](/en/smart/forms/input-choice/), [Date picker](/en/smart/forms/datepicker/), [Phone](/en/smart/forms/country-code/)
- [Steps](/en/smart/navigation/steps/)
