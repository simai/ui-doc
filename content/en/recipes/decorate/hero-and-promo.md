---
title: "Website hero and promotion"
description: "Introduce a website and its primary action in the hero, show one promotional banner within a page, and keep photo captions readable."
---

# Website hero and promotion

Use the hero to explain what the site offers and direct visitors to its primary action. Give it a large heading, one main idea, two buttons, and a subtle pattern. Inside the page, use one promotional banner for an offer. Reserve decorative heroes for websites. Admin screens and forms use a simpler treatment.

## Example

The simai.io home page hero has a promotional banner below it. Turn on Strict style to remove the pattern and text gradient while keeping the heading and buttons. The close button dismisses the banner.

:::example {id="recipes/hero-and-promo/overview" label="simai.io home page" preview=sandbox log_console=true log_open=false}
:::

## When to use it

| Context | Pattern |
|:---|:---|
| Site home page or product landing page | Hero with a `.title-9` heading |
| Sign-in, registration, or an interior site page | Shorter hero with a `.title-7` heading |
| A single offer inside a page or admin interface | Promotional banner with a tinted surface, icon, text, action, and close button |
| Text accompanying a photo | Place the caption below the photo. For text on the photo, use a soft bottom scrim or a caption plate. |
| Admin screens, tables, and forms | Use an [alert](/en/smart/feedback/alert/) with `status="info"` for informational messages. |

## Variants

### Sign-in and interior pages

Use a shorter hero on sign-in and interior pages. Reduce the heading by two steps to `.title-7`.

:::example {id="recipes/hero-and-promo/variants" label="Larena sign-in" preview=sandbox}
:::

### Text on an image

Place the caption below the image by default. If the text must sit on the photo, add a soft bottom scrim. Use a caption plate for a long caption over a busy photo.

:::example {id="recipes/hero-and-promo/variants-2" label="Captions below and on a photo" preview=sandbox}
:::

## States

:::example {id="recipes/hero-and-promo/states" label="States" preview=sandbox}
:::

## On phones

Open the first example at phone width. The `.title-9` heading automatically uses the mobile size step, and the buttons stack at full width. In the banner, the action moves below the text while the close button stays in the corner.

## Density

Website heroes use regular density. Promotional banners can also appear in Larena’s compact admin interface. There the action and close buttons are one step smaller, and the text is smaller too.

:::example {id="recipes/hero-and-promo/density" label="Regular and compact density" preview=sandbox}
:::

## Copy

- Put the product or section name above the heading, for example “SIMAI Framework 5” or “Larena.”
- Make the heading express one benefit, such as “One foundation for websites and admin apps.” Apply a gradient to just one to three words.
- Follow the heading with one sentence expanding on that idea.
- Label buttons with an action or destination, such as “Get started” and “Documentation.”
- Give the banner one offer and one action, such as “Connect your own domain” and “Connect.” Name the close button “Dismiss offer.”

## Components

| Part | Implementation | Settings |
|:---|:---|:---|
| Subtle dot pattern | Page styling | Space dots at `--sf-space-1`. Use the primary color at opacity step 24 (32 in dark mode). Fade the dots toward the center and beneath the text. |
| Text above the heading | Text | Small type, primary color, medium weight |
| Heading | `h1` with a [text size utility](/en/utilities/) | `.title-9` on home and landing pages, `.title-7` on sign-in and interior pages. The step adjusts on phones. Use `text-wrap: balance`. |
| Text gradient | Page styling | Primary to purple at tone 50, or 80 in dark mode. Apply only with `data-sf-style="expressive"`. |
| Hero style | `data-sf-style` on the section | `expressive` enables the pattern and gradient. `strict` omits them, as in an admin interface. |
| Buttons | [Button](/en/smart/actions/buttons/) | Filled primary button and a secondary button with `appearance="outline"`, with an 8 px gap |
| Promotional banner | `primary-container` surface, [button](/en/smart/actions/buttons/), [close button](/en/smart/actions/close/) | One message and one action. The close button dismisses the banner. |
| Text on a photo | [Scrim utility](/en/utilities/background/gradient/) | Use `gradient-scrim` for soft bottom shading or `gradient-scrim gradient-scrim-plate` for a plate. Set the text color to white separately. |

## Accessibility

Keyboard navigation:

1. Use the page’s `h1` for the hero so screen reader users can jump to it with heading navigation. Hide the decorative pattern with `aria-hidden`.
2. Tab moves through Get started, Documentation, Connect, and the banner’s close button.
3. Dismissing the banner returns focus to the heading.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Heading | “One foundation for websites and admin apps, heading level 1” | `h1`. The gradient leaves the text intact. |
| Banner | “Offer,” region | `aria-label` on `aside` |
| Close button | “Dismiss offer” | `aria-label` |
| Photo | “Spruce forest near the hills” | `role="img"` and `aria-label` |

## Implementation guidance

:::example {id="recipes/hero-and-promo/do-dont" label="Recommended patterns and common mistakes" preview=sandbox}
:::

- **Use one promotional banner per page.** Several banners in a row can look like ads, and users may skip all of them.
- **Place captions below images.** Put text on a photo only when necessary, with a scrim behind it.
- **Keep admin interfaces plain.** Use patterns and gradients on websites and strict component styling in admin interfaces.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Website hero and promotion, release ui-1ed6b6c9a040.
1. Use an h1 for the hero heading. Use class="title-9" on home and landing pages, class="title-7" on sign-in, registration, and interior pages, and text-wrap: balance.
2. Put the product name above the heading and one sentence below it. Use one filled sf-button and one with appearance="outline", separated by gap-1/3. Stack the buttons at full width on phones.
3. Set data-sf-style="expressive" or "strict" on the section. Only expressive mode uses the dotted pattern and a gradient on one to three words. Use system values (--sf-space-1, the opacity scale, and palette tones), and give the pattern aria-hidden. Omit the decoration in admin interfaces.
4. Use one promotional banner per page: an aside labeled as an offer, with bg-primary-container, color-on-primary-container, an icon, text, one sf-button size="1/2", and an sf-button-close labeled to dismiss the offer. Move focus to the heading after dismissal.
5. Place photo captions below the image. For text on a photo, use class="gradient-scrim" for soft bottom shading or "gradient-scrim gradient-scrim-plate" for a caption plate. Set the text to white.
6. Use flat illustrations in examples. Reserve a 16:9 surface-container area while images load. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Sites and admin interfaces <span class="hero-accent">on one foundation</span></h1>
    <p class="hero-lead">Components, themes, and recipes for Larena sites, portals, and documentation.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Get started" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Documentation" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Offer">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Connect your domain</p><p class="m-0 text-1/2">Included with the Business plan.</p></div>
  <sf-button size="1/2" text="Connect" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Hide offer"></sf-button-close>
</aside>
```

## Where it is used

| Product | Screen |
|:---|:---|
| simai.io | Home page and product pages |
| Larena websites | Home pages, landing pages, and sign-in |
| Larena admin interface | “Connect your own domain” promotional banner |

## Implementation notes

Define the subtle dot pattern in the page stylesheet using system values, as in the example.

## See also

- [Button](/en/smart/actions/buttons/) — primary and secondary actions
- [Alert](/en/smart/feedback/alert/) — informational messages in admin interfaces
- [Card](/en/components/content/card/) — other offers in the section
