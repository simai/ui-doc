---
title: "Reglas de interacción entre componentes"
description: "El estándar `simai.interaction-rules` define cómo se carga y se renderiza cada componente inteligente y cómo se comunica con sus vecinos, para que otros componentes puedan integrarse sin introducir convenciones propias."
---

# Reglas de interacción entre componentes

El **estándar de interacción** (`simai.interaction-rules`) define cómo se cargan los componentes inteligentes, simples o compuestos, cómo se comunican entre sí y cómo se renderizan. Rige tanto las relaciones verticales entre un componente compuesto y sus partes como las horizontales entre componentes de una página. Gracias a estas reglas, un componente nuevo se integra sin convenciones especiales: cada acción produce un renderizado, la carga mantiene un aspecto uniforme y el fallo de un componente no inutiliza los demás.

Este estándar no hereda de otros y se aplica a los componentes, incluidos los compuestos, de Framework y sus paquetes. Las páginas de un producto, como las de administración, se construyen sobre estas reglas siguiendo el estándar de ese producto.

## Acción y renderizado

| Requisito | Nivel | Descripción |
| :--- | :--- | :--- |
| `one-action-one-render` | obligatorio | Una acción del usuario emite como máximo una intención al anfitrión y genera un renderizado de lo que cambia. Después solo se muestran los estados que atraviesa la solicitud (carga y respuesta). Las mediciones posteriores modifican los estilos directamente sin solicitar otro renderizado. |
| `updates-coalesce` | obligatorio | El componente agrupa sus actualizaciones en un solo fotograma. Si se modifican varias propiedades en la misma tarea, solo se renderiza una vez. |
| `stale-answers-dropped` | obligatorio | Se descarta por número de secuencia o época cualquier respuesta que ya no corresponda a la solicitud más reciente. Solo se renderiza la respuesta vigente. |

[Modelo del componente](/es/guide/smart-components/model/) explica cómo se programa el renderizado, y [Esqueleto](/es/guide/smart-components/first-paint/#esqueleto) explica cómo se selecciona la última respuesta.

## Estados

| Requisito | Nivel | Descripción |
| :--- | :--- | :--- |
| `five-states` | obligatorio | Toda solicitud atraviesa uno de cinco estados: cargando, con datos, vacío, sin acceso o error. Todos los componentes y puertos utilizan los mismos términos. |
| `loading-is-a-skeleton` | obligatorio | Durante la carga se muestra un esqueleto con la forma final del componente. El componente comienza en ese estado: desde el primer fotograma muestra el esqueleto, sin sustituirlo por texto ni por una respuesta vacía. |
| `empty-states-by-one-component` | obligatorio | `sf-empty-state` representa los estados vacío, sin acceso y error. Aparece como una fila en listas y menús y como un bloque en una página. En caso de error ofrece reintentar. |
| `pending-not-unavailable` | obligatorio | Si el anfitrión aún no está preparado, mantiene pendiente la solicitud. No responde `unavailable` mientras se espera: ese valor indica que la operación ha fallado y se mostrará un error al usuario. |
| `no-flash-of-wrong-state` | obligatorio | El componente solo muestra su estado real. No muestra «vacío» antes de la primera respuesta, «sin acceso» antes de identificar el registro, ni contenido sin formato antes de cargar los estilos. |

Consulta los estados, esqueletos previos a la carga del código y estados vacíos en [Datos del servidor](/es/guide/smart-components/data/) y la espera del anfitrión en [Datos del servidor](/es/guide/smart-components/data/).

## Relaciones entre componentes

| Requisito | Nivel | Descripción |
| :--- | :--- | :--- |
| `vertical-props-events-port` | obligatorio | El componente compuesto pasa datos a sus partes mediante propiedades y atributos y escucha sus eventos. Ninguna parte accede al componente padre ni a otra parte vecina. Solo el componente compuesto exterior se comunica con el anfitrión, mediante el puerto declarado. |
| `horizontal-through-routes` | obligatorio | Los componentes vecinos se comunican únicamente a través de puertos de composición y rutas declarados (`simai.interface-fragment`). No se buscan entre sí en el DOM. |
| `page-state-through-preferences` | obligatorio | Las preferencias de visualización del usuario que afectan a más de un componente pasan por `SF.Preferences`. Los objetos globales no sirven para compartir otros estados. |

Para la comunicación vertical, consulta [Ensamblajes](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/). Para la horizontal, [Roles y conexiones](/es/guide/smart-components/assemblies/#roles-y-conexiones) y [Fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/). Las preferencias de visualización se explican en [Vista personal](/es/guide/smart-components/view-preferences/).

## Marcado, recursos y geometría

| Requisito | Nivel | Descripción |
| :--- | :--- | :--- |
| `repeats-are-light-markup` | obligatorio | Los elementos que se repiten muchas veces, como celdas, filas de listas y etiquetas dentro de una celda, se renderizan con el marcado y las clases de Framework. Los elementos inteligentes se reservan para la interacción y para los elementos con estado propio. |
| `assets-asked-together` | obligatorio | La página solicita juntos y una sola vez los estilos y scripts que necesita. El código del componente no descubre las partes una a una al renderizar ni vuelve a solicitar un recurso ya presente. |
| `stable-geometry` | obligatorio | Nada debe desplazarse bajo el puntero. El panel conserva su anchura al cambiar el contenido, la lista mantiene la altura de sus filas durante la carga y la caja del esqueleto difiere de la del contenido cargado como máximo en un nivel de la escala. |
| `motion-respects-the-person` | obligatorio | Con `prefers-reduced-motion` se detienen la animación y la pulsación: el esqueleto permanece inmóvil y se omite la transición. |

Véanse [Componente y equivalente inteligente](/es/guide/components/smart-twin/) para su convivencia, [Cómo funciona Loader](/es/guide/connection/loader/) para la carga, [Geometría: estándar y comprobación](/es/guide/size-and-type/geometry/) para las medidas y [Movimiento](/es/guide/size-and-type/motion/) para la animación.

## Fallos y comprobaciones

| Requisito | Nivel | Descripción |
| :--- | :--- | :--- |
| `failure-is-contained` | obligatorio | Si un componente falla al renderizar, emite `sf-component-error` y su límite de error muestra el estado correspondiente con opción de reintento. El resto de la página sigue funcionando. |
| `work-runs-without-a-frame` | obligatorio | El trabajo programado por el componente o por Loader debe ejecutarse incluso cuando no hay fotogramas de animación, por ejemplo en un marco fuera de la vista o en una pestaña oculta. Para ello se utiliza un temporizador de respaldo breve. |
| `enforced-by-checks` | obligatorio | El proceso de compilación verifica cada regla: renderizados por acción, cinco estados, ausencia de accesos a otros componentes mediante el DOM, geometría del esqueleto, elementos por celda y reducción del movimiento. Un componente que incumple estas pruebas no supera el control. |

Véanse [Comportamiento ante errores](/es/guide/smart-components/quality/#gestión-de-errores) y [Límite del fragmento](/es/guide/layouts/building/interface-fragments/#límite-del-fragmento), así como [Pruebas en el navegador](/es/guide/standards/framework-checks/#pruebas-en-el-navegador) para las mediciones.

El autor muestra manualmente cómo cumple el componente cada requisito. Las pruebas de Framework en el navegador miden los resultados observables: renderizados por acción, fotogramas iniciales sin estilos, peso de una fila de tabla y estabilidad de la anchura del panel.

## Véase también

- [Mapa de estándares](/es/guide/standards/map/) sitúa este estándar entre los demás.
- [Datos del servidor](/es/guide/smart-components/data/) trata los estados, esqueletos y estados vacíos.
- [Ensamblajes](/es/guide/smart-components/assemblies/) describe las relaciones verticales y horizontales.
- [Calidad](/es/guide/smart-components/quality/) recoge el comportamiento ante errores y las pruebas de componentes inteligentes.
