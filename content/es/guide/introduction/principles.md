---
title: "Principios"
description: "Los principios en los que se basa el resto de la guía."
---

# Principios

Estos principios sustentan el resto de la guía.

1. **Una única fuente.** Los cambios de Framework se hacen en su código fuente, a partir del cual se generan las distribuciones. La documentación, las referencias y los contratos legibles por máquinas se derivan de esas mismas fuentes y se verifican contra ellas.
2. **Versiones fijadas.** Cada proyecto utiliza una versión concreta de Framework. Adoptar una versión nueva es una decisión explícita.
3. **Cambios previsibles.** Los nombres públicos no desaparecen sin aviso. Cada cambio que exige modificar un proyecto se registra con su fecha de retirada y sigue el [ciclo de vida de los cambios y la compatibilidad](/es/guide/connection/change-lifecycle/).
4. **Una regla para cada cuestión.** Todos los controles comparten una escala de tamaños, nombres de opciones, el evento `change` para los cambios de valor y un conjunto de roles de color. Las excepciones se tratan como defectos que corregir.
5. **Estándares web.** Framework utiliza funciones del navegador: variables CSS, capas de cascada, `light-dark()`, propiedades lógicas para escritura de izquierda a derecha y de derecha a izquierda, elementos HTML personalizados (Custom Elements) y acceso por teclado. El proyecto no necesita un compilador ni npm.
6. **Contratos legibles por máquinas.** Cada componente Smart tiene un manifiesto; los cambios, un historial; las distribuciones, un registro de versión; y los diseños, un esquema JSON. La guía para los lectores y los contratos que utilizan la IA y las comprobaciones describen el mismo comportamiento.
7. **Base abierta.** Core, Loader, utilidades, componentes, componentes Smart, estándares y adaptaciones de Framework se distribuyen con la licencia Apache 2.0, que permite el uso comercial. Esta licencia no otorga derechos sobre los nombres SIMAI y SIMAI Framework. Los [paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos) utilizan la licencia de su producto. El código de terceros conserva sus propias licencias.
8. **Extensiones mediante paquetes.** Mantener un núcleo común permite actualizar todos los proyectos de forma centralizada. Framework se amplía mediante paquetes. El núcleo, que incluye el Loader, la base de los componentes Smart y el sistema de idiomas, solo se amplía a través de los puntos declarados:
- Registro de paquetes mediante `SF.RuleLoader.registerPackage` o la declaración `SF_BOOT_CONFIG.packages`. Consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes).
- Registro de idiomas mediante `SF.language.register` y `SF.language.registerAll`. Consulta [Registrar y seleccionar un idioma](/es/guide/size-and-type/language/#registrar-y-seleccionar-un-idioma).
- Selección de tema. Consulta [Cómo se elige el tema de la página](/es/guide/colour/themes/#selección-del-tema-de-la-página) y [Tema propio del proyecto](/es/guide/colour/themes/#tema-propio-del-proyecto).
- Registro de tipos de composición. Consulta la [API de compilación y representación](/es/guide/layouts/reference/api/) y [Tipos personalizados](/es/guide/layouts/reference/custom-type/).

Un paquete de extensión reúne los componentes Smart de su responsable conforme al estándar `simai.component-package`. Consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos) y [Paquete de componentes (`simai.component-package`)](/es/guide/standards/map/#paquete-de-componentes-simai-component-package). El paquete añade funciones sin sustituir archivos de Framework ni modificar su código en la página. Su API pública supone un compromiso de compatibilidad. Los cambios se documentan según el [ciclo de vida de los cambios y la compatibilidad](/es/guide/connection/change-lifecycle/).
