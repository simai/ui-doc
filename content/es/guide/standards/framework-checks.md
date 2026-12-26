---
title: "Cómo se verifica Framework"
description: "Qué comprobaciones supera cada distribución de Framework y qué garantizan al proyecto que la utiliza."
---

# Cómo se verifica Framework

Cada distribución publicada supera varias capas de comprobaciones. Cada una detecta fallos que las demás no ven. Este apartado explica qué se comprueba y qué garantías obtiene el proyecto.

| Capa | Qué comprueba | Cómo se ejecuta |
| :--- | :--- | :--- |
| Pruebas de contrato | Mecanismos: esquemas, reglas CSS, manifiestos, estándares y registro de cambios | `npm run test:unit`, incluido en `npm test` |
| Verificación de contratos Smart | Manifiestos y registro | `npm run contract:verify` |
| Pruebas en el navegador | Resultado obtenido con los bytes compilados: geometría, foco, eventos y ciclo de vida | `node scripts/run-browser-probes.mjs <directorio-de-compilación>` |
| Reproducibilidad de la compilación | Dos compilaciones de la misma versión producen exactamente los mismos archivos | Comprobación de reproducibilidad del compilador de Framework |
| Control de la documentación | Concordancia entre el contrato público y la documentación | `npm run test:public-docs`, incluido en `npm test`, y las pruebas del sitio de documentación |
| Verificación del sitio publicado | El navegador recibe la distribución prevista al visitar el sitio | Pruebas del proyecto ([Cómo verifica un proyecto su uso de Framework](/es/guide/standards/project-checks/)) |

## Control del responsable

El **control del responsable** reúne todas las capas de comprobación de la tabla por las que pasa un cambio en Framework. Ningún comando las ejecuta todas.

El núcleo del control es `npm test`, ejecutado en el código fuente de Framework. Incluye:

- Todas las pruebas de contrato (`npm run test:unit`, archivos `tests/*.test.mjs`).
- La comprobación de la documentación pública (`npm run test:public-docs`) frente a la revisión exacta fijada del sitio de documentación. No se usa una carpeta de trabajo vecina ni una rama móvil.

GitHub Actions ejecuta esa parte del control con cada cambio. La comprobación de manifiestos (`npm run contract:verify`), las pruebas en navegador y la comprobación de reproducibilidad se ejecutan por separado de `npm test`.

Una **prueba de contrato** lee el código fuente o un contrato y verifica una regla: esquema de un manifiesto, herencia de estándares, entradas del registro, tokens declarados, contraste calculado a partir de primitivos o claves de un puerto. Es rápida y determinista; comprueba el mecanismo, sin medir la imagen resultante.

## Pruebas en el navegador

Una **prueba en el navegador** abre una página real y mide el resultado renderizado: distancias, alturas, ejes, contraste, foco, número de eventos por acción y comportamiento al añadir, retirar y volver a añadir un elemento.

Reglas para ejecutar las pruebas:

- Las pruebas se ejecutan sobre el **candidato compilado**. Probar el código fuente o una distribución ya publicada no demuestra el comportamiento de lo que se va a publicar.
- Por defecto, las pruebas que leen la distribución utilizan la publicada. Antes de publicar hay que indicar expresamente los directorios raíz del candidato.
- El ejecutor común `scripts/run-browser-probes.mjs` determina los argumentos que necesita cada prueba. Si no los reconoce, la ejecución falla igual que si hubiera fallado la prueba. Enumera por nombre y motivo las pruebas que requieren una instalación aparte.

También se utilizan páginas de prueba dedicadas. Muestran a la vez todos los tipos, tamaños y estilos del componente y sus vecinos: un campo junto a una lista, botones junto al campo o una casilla de verificación junto al campo.

## Reproducibilidad de una distribución

La distribución `ui` se genera a partir del código fuente con el compilador de Framework. No se modifica a mano.

- Antes de la publicación se compila **dos veces** a partir de una copia limpia del código fuente.
- Solo se permite publicar si ambas compilaciones producen archivos idénticos byte a byte en toda la distribución: Core, componentes, utilidades y componentes inteligentes.
- Un paquete de producto también se compila dos veces, sobre la revisión de las fuentes de Framework con la que se generó la distribución indicada en su comprobante.

Así cualquiera puede reproducir la distribución a partir del código fuente y obtener los mismos bytes.

La distribución recibe un identificador del tipo `ui-<revisión>` y la compilación de cada paquete de producto genera un comprobante. El proyecto fija la distribución completa y cada paquete mediante su comprobante (véanse [Distribución y registro de la versión](/es/guide/connection/delivery/#versión-y-registro-de-versión) y [Versiones: cómo fijar una distribución](/es/guide/connection/versions/)).

## Control de la documentación

El **control de la documentación** exige actualizarla **en la misma distribución** cada vez que cambie un token público, un comportamiento del componente, un contrato, un nombre anterior o un estado admitido.

Secuencia de actualización:

1. Se modifica el contrato legible por máquina en el código fuente de Framework.
2. A partir de él se genera una proyección para la documentación con el hash de su contenido.
3. Se copia la proyección sin modificaciones al código fuente del sitio de documentación y se actualizan las explicaciones, los ejemplos y las notas de compatibilidad.
4. Una prueba en el código fuente de Framework verifica la vigencia de la proyección frente a una revisión exacta del sitio de documentación.
5. El sitio de documentación pasa sus propias pruebas.

Reglas:

- La documentación no mantiene una segunda tabla de valores escrita a mano.
- Un valor presente en otra fila de la tabla o en el texto no satisface la comprobación.
- **Si la documentación no se actualiza, la distribución no se puede publicar.**

El sitio de documentación también comprueba que existan las clases de utilidades, los atributos de componentes inteligentes, los ejemplos y los tokens citados, además de la coherencia de los enlaces y del contenido para IA ([Fuentes legibles por máquina](/es/guide/standards/ai/#fuentes-legibles-por-máquina)).

## Qué garantiza una distribución publicada

Una distribución publicada ha superado todas las capas de comprobación y tiene un identificador y un registro de publicación. Superar las pruebas es necesario, pero por sí solo no basta para publicarla.

Una distribución publicada garantiza:

- Que ha superado el control del responsable, incluida la comprobación de manifiestos y registro.
- Que las pruebas de navegador se ejecutaron sobre sus bytes compilados.
- Que dos compilaciones produjeron resultados idénticos byte a byte.
- Que la documentación se actualizó en la misma distribución.

De ello se derivan estas reglas:

- Las pruebas se aceptan a partir de sus resultados, no de un informe sobre el trabajo realizado.
- Que un proyecto supere sus pruebas no demuestra compatibilidad general.
- Solo se declara que una versión está preparada para producción tras la aceptación conjunta de todos los consumidores requeridos.
- Ni `main` ni `latest` identifican una distribución publicada. La distribución debe tener su propio identificador.

## Véase también

- [Principios de calidad de Framework](/es/guide/standards/quality-principles/) explica los principios que respaldan las pruebas.
- [Cómo verifica un proyecto su uso de Framework](/es/guide/standards/project-checks/) delimita las responsabilidades del proyecto.
- [Qué es una distribución](/es/guide/connection/delivery/) y [Versiones: cómo fijar una distribución](/es/guide/connection/versions/) describen la distribución y cómo fijarla.
- [Comprobaciones](/es/guide/smart-components/quality/) trata las pruebas de los componentes inteligentes.
