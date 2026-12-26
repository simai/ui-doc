---
title: "Patrón de fondo"
description: "Rellena el fondo del elemento con un patrón pequeño a partir de una imagen incorporada — sin archivos separados."
---

# Patrón de fondo

Las clases `pattern-1` … `pattern-9` rellenan el fondo del elemento con un patrón pequeño de rayas, cuadros o puntos. El patrón está integrado en el CSS y no necesita archivos. Úsalas para dar textura a una superficie, un marcador de posición o una franja decorativa.

## Ejemplo

### Patrones

Nueve motivos en una funda clara. Debajo de cada ejemplo — clase de motivo.

:::example {id="utilities/background/background-pattern" label="pattern-1 … pattern-9"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el patrón cambia al alcanzar `md` y de nuevo al alcanzar `xl`.

:::example {id="utilities/background/background-pattern-responsive" label="Patrón por ancho de la pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `pattern-dots` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); :where(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-grain, .pattern-hatch, .pattern-checker) { position: relative; isolation: isolate }; a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: radial-gradient(circle at center, #000 0 var(--sf-px), transparent calc(var(--sf-px) * 1.6)); --sf-pattern--size: var(--sf-space-1); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%); :is(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-grain, .pattern-hatch, .pattern-checker)::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit }; :is(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-hatch, .pattern-checker)::before { background-color: var(--sf-pattern--color); mask-image: var(--sf-pattern--tile), var(--sf-pattern--fade); mask-size: var(--sf-pattern--size) var(--sf-pattern--size), 100% 100%; mask-repeat: repeat, no-repeat; mask-position: center, 0 0; mask-composite: intersect }` | — |
| `pattern-grid` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M0 8H16M8 0V16%27 stroke=%27%23000%27 stroke-width=%271%27 vector-effect=%27non-scaling-stroke%27 shape-rendering=%27crispEdges%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-4); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-cross` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M5 8H11M8 5V11%27 stroke=%27%23000%27 stroke-width=%271%27 vector-effect=%27non-scaling-stroke%27 shape-rendering=%27crispEdges%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-5); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-grain` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27180%27 height=%27180%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix values=%270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.2 -0.9%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url%28%23n%29%27/%3E%3C/svg%3E"); --sf-pattern--size: auto; --sf-pattern--fade: linear-gradient(#000, #000); .pattern-grain::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit }; .pattern-grain::after { background-color: var(--sf-pattern--color); mask-image: var(--sf-pattern--tile), var(--sf-pattern--fade); mask-size: var(--sf-pattern--size) var(--sf-pattern--size), 100% 100%; mask-repeat: repeat, no-repeat; mask-position: center, 0 0; mask-composite: intersect }; .pattern-grain::before { background-image: radial-gradient(120% 90% at 15% 0%, var(--sf-pattern--glow), transparent 60%), radial-gradient(90% 80% at 100% 100%, var(--sf-pattern--glow-weak), transparent 55%); mask-image: var(--sf-pattern--fade) }` | — |
| `pattern-hatch` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 8 8%27%3E%3Cpath d=%27M-1 1L1 -1M0 8L8 0M7 9L9 7%27 stroke=%27%23000%27 stroke-width=%271.25%27 vector-effect=%27non-scaling-stroke%27 stroke-linecap=%27square%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-1/2); --sf-pattern--fade: linear-gradient(#000, #000)` | — |
| `pattern-checker` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); a partir del ancho lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: conic-gradient(#000 0,#000 25%, transparent 0,transparent 50%, #000 0,#000 75%, transparent 0); --sf-pattern--size: var(--sf-space-2); --sf-pattern--fade: linear-gradient(#000, #000); --sf-pattern--tile: conic-gradient(#000 0 25%, transparent 0 50%, #000 0 75%, transparent 0)` | — |
| `pattern-color-neutral` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` | — |
| `pattern-color-{valor}` | `--sf-pattern--color-8: light-dark(var(--sf-{valor}-50--alfa-8), var(--sf-{valor}-50--alfa-16)); --sf-pattern--color-12: light-dark(var(--sf-{valor}-50--alfa-12), var(--sf-{valor}-50--alfa-20)); --sf-pattern--color-16: light-dark(var(--sf-{valor}-50--alfa-16), var(--sf-{valor}-50--alfa-24)); --sf-pattern--color-24: light-dark(var(--sf-{valor}-50--alfa-24), var(--sf-{valor}-50--alfa-32)); --sf-pattern--glow: light-dark(var(--sf-{valor}-50--alfa-16), var(--sf-{valor}-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-{valor}-50--alfa-8), var(--sf-{valor}-50--alfa-16))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` |
| `pattern-strength-{valor}` | `--sf-pattern--color: var(--sf-pattern--color-{valor})` | `8`, `12`, `16`, `24` |
| `pattern-size-{valor}` | `--sf-pattern--size: var(--sf-space-{valor})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `pattern-fade-none` | `--sf-pattern--fade: linear-gradient(#000, #000)` | — |
| `pattern-fade-spot` | `--sf-pattern--fade: radial-gradient(ellipse 70% 70% at 50% 40%, #000 0%, transparent 75%)` | — |
| `pattern-fade-clear` | `--sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-fade-down` | `--sf-pattern--fade: linear-gradient(to bottom, #000 0%, transparent 85%)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:pattern-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-neutral-50--alfa-8` | `rgba(118,119,124,0.07843)` |
| `--sf-neutral-90--alfa-8` | `rgba(227,226,231,0.07843)` |
| `--sf-neutral-50--alfa-12` | `rgba(118,119,124,0.12157)` |
| `--sf-neutral-90--alfa-12` | `rgba(227,226,231,0.12157)` |
| `--sf-neutral-50--alfa-16` | `rgba(118,119,124,0.16078)` |
| `--sf-neutral-90--alfa-16` | `rgba(227,226,231,0.16078)` |
| `--sf-neutral-50--alfa-24` | `rgba(118,119,124,0.23922)` |
| `--sf-neutral-90--alfa-24` | `rgba(227,226,231,0.23922)` |
| `--sf-primary-50--alfa-16` | `rgba(0,115,237,0.16078)` |
| `--sf-primary-50--alfa-24` | `rgba(0,115,237,0.23922)` |
| `--sf-primary-50--alfa-8` | `rgba(0,115,237,0.07843)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-primary-50--alfa-12` | `rgba(0,115,237,0.12157)` |
| `--sf-primary-50--alfa-20` | `rgba(0,115,237,0.2)` |
| `--sf-primary-50--alfa-32` | `rgba(0,115,237,0.32157)` |
| `--sf-secondary-50--alfa-8` | `rgba(108,119,145,0.07843)` |
| `--sf-secondary-50--alfa-16` | `rgba(108,119,145,0.16078)` |
| `--sf-secondary-50--alfa-12` | `rgba(108,119,145,0.12157)` |
| `--sf-secondary-50--alfa-20` | `rgba(108,119,145,0.2)` |
| `--sf-secondary-50--alfa-24` | `rgba(108,119,145,0.23922)` |
| `--sf-secondary-50--alfa-32` | `rgba(108,119,145,0.32157)` |
| `--sf-tertiary-50--alfa-8` | `rgba(151,101,160,0.07843)` |
| `--sf-tertiary-50--alfa-16` | `rgba(151,101,160,0.16078)` |
| `--sf-tertiary-50--alfa-12` | `rgba(151,101,160,0.12157)` |
| `--sf-tertiary-50--alfa-20` | `rgba(151,101,160,0.2)` |
| `--sf-tertiary-50--alfa-24` | `rgba(151,101,160,0.23922)` |
| `--sf-tertiary-50--alfa-32` | `rgba(151,101,160,0.32157)` |
| `--sf-error-50--alfa-8` | `var(--sf-red-50--alfa-8)` |
| `--sf-error-50--alfa-16` | `var(--sf-red-50--alfa-16)` |
| `--sf-error-50--alfa-12` | `var(--sf-red-50--alfa-12)` |
| `--sf-error-50--alfa-20` | `var(--sf-red-50--alfa-20)` |
| `--sf-error-50--alfa-24` | `var(--sf-red-50--alfa-24)` |
| `--sf-error-50--alfa-32` | `var(--sf-red-50--alfa-32)` |
| `--sf-warning-50--alfa-8` | `var(--sf-amber-50--alfa-8)` |
| `--sf-warning-50--alfa-16` | `var(--sf-amber-50--alfa-16)` |
| `--sf-warning-50--alfa-12` | `var(--sf-amber-50--alfa-12)` |
| `--sf-warning-50--alfa-20` | `var(--sf-amber-50--alfa-20)` |
| `--sf-warning-50--alfa-24` | `var(--sf-amber-50--alfa-24)` |
| `--sf-warning-50--alfa-32` | `var(--sf-amber-50--alfa-32)` |
| `--sf-success-50--alfa-8` | `var(--sf-green-50--alfa-8)` |
| `--sf-success-50--alfa-16` | `var(--sf-green-50--alfa-16)` |
| `--sf-success-50--alfa-12` | `var(--sf-green-50--alfa-12)` |
| `--sf-success-50--alfa-20` | `var(--sf-green-50--alfa-20)` |
| `--sf-success-50--alfa-24` | `var(--sf-green-50--alfa-24)` |
| `--sf-success-50--alfa-32` | `var(--sf-green-50--alfa-32)` |
| `--sf-info-50--alfa-8` | `var(--sf-blue-50--alfa-8)` |
| `--sf-info-50--alfa-16` | `var(--sf-blue-50--alfa-16)` |
| `--sf-info-50--alfa-12` | `var(--sf-blue-50--alfa-12)` |
| `--sf-info-50--alfa-20` | `var(--sf-blue-50--alfa-20)` |
| `--sf-info-50--alfa-24` | `var(--sf-blue-50--alfa-24)` |
| `--sf-info-50--alfa-32` | `var(--sf-blue-50--alfa-32)` |
| `--sf-red-50--alfa-8` | `rgba(223,54,47,0.07843)` |
| `--sf-red-50--alfa-16` | `rgba(223,54,47,0.16078)` |
| `--sf-red-50--alfa-12` | `rgba(223,54,47,0.12157)` |
| `--sf-red-50--alfa-20` | `rgba(223,54,47,0.2)` |
| `--sf-red-50--alfa-24` | `rgba(223,54,47,0.23922)` |
| `--sf-red-50--alfa-32` | `rgba(223,54,47,0.32157)` |
| `--sf-orange-50--alfa-8` | `rgba(194,87,19,0.07843)` |
| `--sf-orange-50--alfa-16` | `rgba(194,87,19,0.16078)` |
| `--sf-orange-50--alfa-12` | `rgba(194,87,19,0.12157)` |
| `--sf-orange-50--alfa-20` | `rgba(194,87,19,0.2)` |
| `--sf-orange-50--alfa-24` | `rgba(194,87,19,0.23922)` |
| `--sf-orange-50--alfa-32` | `rgba(194,87,19,0.32157)` |
| `--sf-amber-50--alfa-8` | `rgba(178,99,0,0.07843)` |
| `--sf-amber-50--alfa-16` | `rgba(178,99,0,0.16078)` |
| `--sf-amber-50--alfa-12` | `rgba(178,99,0,0.12157)` |
| `--sf-amber-50--alfa-20` | `rgba(178,99,0,0.2)` |
| `--sf-amber-50--alfa-24` | `rgba(178,99,0,0.23922)` |
| `--sf-amber-50--alfa-32` | `rgba(178,99,0,0.32157)` |
| `--sf-yellow-50--alfa-8` | `rgba(147,115,0,0.07843)` |
| `--sf-yellow-50--alfa-16` | `rgba(147,115,0,0.16078)` |
| `--sf-yellow-50--alfa-12` | `rgba(147,115,0,0.12157)` |
| `--sf-yellow-50--alfa-20` | `rgba(147,115,0,0.2)` |
| `--sf-yellow-50--alfa-24` | `rgba(147,115,0,0.23922)` |
| `--sf-yellow-50--alfa-32` | `rgba(147,115,0,0.32157)` |
| `--sf-lime-50--alfa-8` | `rgba(109,127,0,0.07843)` |
| `--sf-lime-50--alfa-16` | `rgba(109,127,0,0.16078)` |
| `--sf-lime-50--alfa-12` | `rgba(109,127,0,0.12157)` |
| `--sf-lime-50--alfa-20` | `rgba(109,127,0,0.2)` |
| `--sf-lime-50--alfa-24` | `rgba(109,127,0,0.23922)` |
| `--sf-lime-50--alfa-32` | `rgba(109,127,0,0.32157)` |
| `--sf-green-50--alfa-8` | `rgba(25,138,39,0.07843)` |
| `--sf-green-50--alfa-16` | `rgba(25,138,39,0.16078)` |
| `--sf-green-50--alfa-12` | `rgba(25,138,39,0.12157)` |
| `--sf-green-50--alfa-20` | `rgba(25,138,39,0.2)` |
| `--sf-green-50--alfa-24` | `rgba(25,138,39,0.23922)` |
| `--sf-green-50--alfa-32` | `rgba(25,138,39,0.32157)` |
| `--sf-teal-50--alfa-8` | `rgba(0,135,109,0.07843)` |
| `--sf-teal-50--alfa-16` | `rgba(0,135,109,0.16078)` |
| `--sf-teal-50--alfa-12` | `rgba(0,135,109,0.12157)` |
| `--sf-teal-50--alfa-20` | `rgba(0,135,109,0.2)` |
| `--sf-teal-50--alfa-24` | `rgba(0,135,109,0.23922)` |
| `--sf-teal-50--alfa-32` | `rgba(0,135,109,0.32157)` |
| `--sf-cyan-50--alfa-8` | `rgba(0,132,141,0.07843)` |
| `--sf-cyan-50--alfa-16` | `rgba(0,132,141,0.16078)` |
| `--sf-cyan-50--alfa-12` | `rgba(0,132,141,0.12157)` |
| `--sf-cyan-50--alfa-20` | `rgba(0,132,141,0.2)` |
| `--sf-cyan-50--alfa-24` | `rgba(0,132,141,0.23922)` |
| `--sf-cyan-50--alfa-32` | `rgba(0,132,141,0.32157)` |
| `--sf-sky-50--alfa-8` | `rgba(0,128,173,0.07843)` |
| `--sf-sky-50--alfa-16` | `rgba(0,128,173,0.16078)` |
| `--sf-sky-50--alfa-12` | `rgba(0,128,173,0.12157)` |
| `--sf-sky-50--alfa-20` | `rgba(0,128,173,0.2)` |
| `--sf-sky-50--alfa-24` | `rgba(0,128,173,0.23922)` |
| `--sf-sky-50--alfa-32` | `rgba(0,128,173,0.32157)` |
| `--sf-blue-50--alfa-8` | `rgba(51,117,217,0.07843)` |
| `--sf-blue-50--alfa-16` | `rgba(51,117,217,0.16078)` |
| `--sf-blue-50--alfa-12` | `rgba(51,117,217,0.12157)` |
| `--sf-blue-50--alfa-20` | `rgba(51,117,217,0.2)` |
| `--sf-blue-50--alfa-24` | `rgba(51,117,217,0.23922)` |
| `--sf-blue-50--alfa-32` | `rgba(51,117,217,0.32157)` |
| `--sf-indigo-50--alfa-8` | `rgba(104,106,222,0.07843)` |
| `--sf-indigo-50--alfa-16` | `rgba(104,106,222,0.16078)` |
| `--sf-indigo-50--alfa-12` | `rgba(104,106,222,0.12157)` |
| `--sf-indigo-50--alfa-20` | `rgba(104,106,222,0.2)` |
| `--sf-indigo-50--alfa-24` | `rgba(104,106,222,0.23922)` |
| `--sf-indigo-50--alfa-32` | `rgba(104,106,222,0.32157)` |
| `--sf-violet-50--alfa-8` | `rgba(140,95,210,0.07843)` |
| `--sf-violet-50--alfa-16` | `rgba(140,95,210,0.16078)` |
| `--sf-violet-50--alfa-12` | `rgba(140,95,210,0.12157)` |
| `--sf-violet-50--alfa-20` | `rgba(140,95,210,0.2)` |
| `--sf-violet-50--alfa-24` | `rgba(140,95,210,0.23922)` |
| `--sf-violet-50--alfa-32` | `rgba(140,95,210,0.32157)` |
| `--sf-purple-50--alfa-8` | `rgba(168,86,186,0.07843)` |
| `--sf-purple-50--alfa-16` | `rgba(168,86,186,0.16078)` |
| `--sf-purple-50--alfa-12` | `rgba(168,86,186,0.12157)` |
| `--sf-purple-50--alfa-20` | `rgba(168,86,186,0.2)` |
| `--sf-purple-50--alfa-24` | `rgba(168,86,186,0.23922)` |
| `--sf-purple-50--alfa-32` | `rgba(168,86,186,0.32157)` |
| `--sf-pink-50--alfa-8` | `rgba(190,78,143,0.07843)` |
| `--sf-pink-50--alfa-16` | `rgba(190,78,143,0.16078)` |
| `--sf-pink-50--alfa-12` | `rgba(190,78,143,0.12157)` |
| `--sf-pink-50--alfa-20` | `rgba(190,78,143,0.2)` |
| `--sf-pink-50--alfa-24` | `rgba(190,78,143,0.23922)` |
| `--sf-pink-50--alfa-32` | `rgba(190,78,143,0.32157)` |
| `--sf-brown-50--alfa-8` | `rgba(162,106,71,0.07843)` |
| `--sf-brown-50--alfa-16` | `rgba(162,106,71,0.16078)` |
| `--sf-brown-50--alfa-12` | `rgba(162,106,71,0.12157)` |
| `--sf-brown-50--alfa-20` | `rgba(162,106,71,0.2)` |
| `--sf-brown-50--alfa-24` | `rgba(162,106,71,0.23922)` |
| `--sf-brown-50--alfa-32` | `rgba(162,106,71,0.32157)` |
| `--sf-gray-50--alfa-8` | `rgba(119,119,119,0.07843)` |
| `--sf-gray-50--alfa-16` | `rgba(119,119,119,0.16078)` |
| `--sf-gray-50--alfa-12` | `rgba(119,119,119,0.12157)` |
| `--sf-gray-50--alfa-20` | `rgba(119,119,119,0.2)` |
| `--sf-gray-50--alfa-24` | `rgba(119,119,119,0.23922)` |
| `--sf-gray-50--alfa-32` | `rgba(119,119,119,0.32157)` |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/2)`.

## Uso

| Clase | Estampado |
| :--- | :--- |
| `pattern-1` | líneas verticales a través de un píxel |
| `pattern-2` | bandas horizontales por píxel |
| `pattern-3` | puntos con paso de 2 píxeles |
| `pattern-4` | casilla de ajedrez en píxeles |
| `pattern-5` | seis puntos en la tesela 4×4 de píxeles |
| `pattern-6` | puntos raros con paso de 4 píxeles |
| `pattern-7` | Cuadros de 2×2 con paso de 4 píxeles |
| `pattern-8` | Figuras de 3×3 formadas por líneas con paso de 4 píxeles |
| `pattern-9` | Cuadros de 3×3 con paso de 4 píxeles |

El patrón se dibuja en negro sobre lo que se encuentra debajo del elemento. Establezca el fondo en el padre: la clase del patrón elimina el color de fondo de su elemento.

```html
<div class="bg-surface-card radius-1 overflow-hidden">
  <div class="pattern-4 h-e0"></div>
</div>
```

## Limitaciones

- El color del patrón no se ajusta y no cambia con el tema; el patrón no es visible en una fondo oscuro.
- La clase define la propiedad `background` de forma completa, por lo que el color del fondo de ese mismo elemento no es visible.
- Esta familia no admite prefijos de estado.

## Véase también

- [Franjas](/es/utilities/stripes/stripes/)
- [Repetición del fondo](/es/utilities/background/background-repeat/)
