---
title: "Transparencia"
description: "La transparencia permite superponer elementos sin conocer de antemano el color de la superficie."
---

# Transparencia

La transparencia permite superponer elementos sin conocer de antemano el color de la superficie. Una escala común hace que los estados, los fondos de contenedores y los bordes se distingan sobre distintos fondos.

## Para qué sirve un color translúcido

El color de un contenedor de estado, el resaltado de una fila bajo el puntero, el borde de un campo o la etiqueta deshabilitada se obtienen al superponer un tono a la superficie con distintos grados de opacidad. Aclarar un color sólido produce un efecto diferente.

**Un rol translúcido se adapta a distintos fondos. Un color opaco se elige para un fondo concreto.** Un campo relleno conserva una separación visual comparable respecto a una página blanca, un fondo gris o un panel elevado. Un gris sólido puede desaparecer sobre un fondo y destacar demasiado sobre otro.

Por eso el framework utiliza colores translúcidos para estados, contenedores y bordes, y colores opacos para el texto principal.

## Una escala común

El nivel indica el porcentaje de **opacidad** y forma parte del nombre: `--sf-primary-50--alfa-12` corresponde al tono 50 con un 12 % de opacidad.

Todo el framework utiliza **once niveles: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64 y 80**. El contrato `alpha-scale` detecta tanto niveles ajenos a esta escala como diferencias entre el nombre y la opacidad real del primitivo.

Hasta 32, los niveles aumentan de cuatro en cuatro. Después hay tres saltos mayores. Por debajo de 32 importa **cuánto tono se aprecia sobre el fondo**. Una diferencia de cuatro puntos resulta visible. Por encima de 32 importa **lo bien que se distingue una línea**. Cuatro puntos no cambian esa percepción de forma significativa.

## Tres familias

Cada nivel pertenece a una de tres familias. Para elegir el nivel de un nuevo rol, identifica primero qué función cumple la transparencia.

**Capa de estado: 4, 8 y 12.** Indica la respuesta de la superficie al puntero.

| Uso | Nivel | Función |
|:---|:---|:---|
| Puntero encima | 4 | `--sf-{rol}-state-hover` |
| Selección | 8 | `--sf-{rol}-state-select` |
| Pulsado | 12 | `--sf-{rol}-state-active` |

El nivel es el mismo en ambos temas. Cambia el tono: 50 en el claro y 90 en el oscuro.

**Relleno: de 12 a 32.** Corresponde al fondo del contenedor en el tono del rol y a sus estados.

| Uso | Tema claro | Tema oscuro | Función |
|:---|:---|:---|:---|
| Contenedor | 12 | 24 | `--sf-{rol}-container` |
| Contenedor bajo el puntero | 16 | 28 | `--sf-{rol}-container-hover` |
| Contenedor pulsado | 20 | 32 | `--sf-{rol}-container-active` |

Se aplican dos reglas:

- **Añade cuatro puntos** al relleno en cada estado.
- **Añade doce puntos para el tema oscuro** respecto al claro. El mismo tono se aprecia menos sobre una superficie oscura y esos doce puntos recuperan una intensidad comparable.

Con estas reglas puedes calcular el nivel de un nuevo rol.

**Trazo: 48, 64 y 80.** Estos valores permiten leer un elemento o localizarlo.

| Uso | Tema claro | Tema oscuro | Función |
|:---|:---|:---|:---|
| Borde del control | 80 | 48 | `--sf-outline` |
| Texto e icono deshabilitados | 80 | 48 | `--sf-on-surface-disabled` |
| Borde deshabilitado | 48 | 48 | `--sf-outline-disabled` |

Los niveles se eligen según el **umbral de contraste**, que se comprueba mediante mediciones. Consulta [Contraste](/es/guide/colour/contrast/). Por ejemplo, `--sf-neutral-50` opaco alcanza 4,47 : 1 sobre blanco. Al 80 %, la línea baja a 3,1 : 1 y mantiene el contraste necesario con una apariencia menos intensa. En el tema oscuro, el borde se dibuja con el tono 90 al 48 % y alcanza 4,1 : 1 sobre la página.

## Superficies neutras

Las superficies neutras translúcidas cambian de tono con el tema: `neutral-50` en el claro y `neutral-90` en el oscuro. El tema claro añade gris a la superficie y el oscuro añade un tono casi blanco. En ambos casos se sigue percibiendo la superficie original con un ligero matiz. Por eso se conservan los mismos niveles:

| Uso | Nivel | Función |
|:---|:---|:---|
| Puntero encima | 4 | `--sf-surface-state-hover` |
| Selección | 8 | `--sf-surface-state-select` |
| Pulsado | 12 | `--sf-surface-state-active` |
| Contenedor | 16 | `--sf-surface-container` |
| Contenedor bajo el puntero | 20 | `--sf-surface-container-hover` |
| Contenedor pulsado | 24 | `--sf-surface-container-active` |
| Superposición de superficie | 32 | `--sf-surface-container-strong` |

Cada rol ocupa un nivel propio para que puedan distinguirse a simple vista. El fondo del contenedor comienza en 16 para diferenciarse de la superficie pulsada, que usa 12. La superposición tiene más intensidad que el contenedor más marcado, porque el contenedor **descansa sobre** la página y la superposición **la cubre**.

La excepción es el **velo** `--sf-surface-veil`, negro puro en el tema claro y blanco puro en el oscuro, al 8 %. Atenúa lo que hay debajo sin teñir la superficie. Bajo los diálogos y paneles modales se utiliza el **oscurecimiento** `--sf-scrim-color`, negro 64 en ambos temas. Consulta [Oscurecimiento y cristal](/es/guide/colour/surfaces/#oscurecimiento-y-cristal).

El borde de una región, `--sf-outline-variant`, tiene un 24 % en ambos temas.

## Escala neutra de transparencia

A veces solo necesitas una ligera diferencia de intensidad respecto al fondo, sin la semántica de un rol. Utiliza `--sf-alpha-*`. Sus niveles parten de `--sf-alpha-base`, que toma negro en el tema claro y blanco en el oscuro. Este ejemplo aplica una superposición ligera al fondo de un panel:

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

La escala define el **grado de contraste**, así que la misma declaración funciona en ambos temas. Solo se declaran los niveles usados: **4, 8, 12 y 16**. Si el color representa un estado, un contenedor o un borde, utiliza el rol correspondiente en lugar de `--sf-alpha-*`.

## Cómo elegir el nivel de un nuevo rol

1. Identifica la función del color: indicar una interacción, crear el fondo de un contenedor o permitir leer o localizar un elemento.
2. Elige un nivel de esa familia. Para una capa de estado, conserva el mismo en ambos temas. Para un contenedor, añade doce puntos al nivel claro para obtener el oscuro.
3. Para un trazo, mide el contraste sobre la superficie y comprueba el umbral.
4. Si falta una combinación de tono y opacidad, añade el primitivo utilizando un nivel de la escala.

## Qué evitar

- **Evita atenuar texto o iconos mediante opacidad.** Un icono translúcido parece deshabilitado y deja ver el fondo. Utiliza `--sf-on-surface-variant`, que es opaco, para el contenido secundario. Reserva el rol translúcido `--sf-on-surface-disabled` para el contenido deshabilitado.
- **Evita superponer dos roles translúcidos para obtener un tercer tono.** El resultado no tiene un nombre estable ni un contrato verificable.
- **Utiliza roles distintos para bordes y contenido de lectura.** Un tema debe poder modificar sus bordes sin cambiar el texto.

## Véase también

- [Nombres de los primitivos](/es/guide/colour/palettes/#nombres-de-los-primitivos) explica cómo nombrar los primitivos translúcidos.
- [Roles de color](/es/guide/colour/colour-roles/) describe los roles construidos con estos niveles.
- [Contraste](/es/guide/colour/contrast/) indica los umbrales del trazo.
- [Comprobaciones](/es/guide/colour/themes/#comprobaciones) describe el contrato `alpha-scale`.
