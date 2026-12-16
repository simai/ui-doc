const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Botón"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Contenido",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Texto",
          "value": "Más información",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "Enlace",
          "value": "https://simai.ru",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "Descuento",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Nota",
          "value": "",
          "hint": "Según la marca: Gracias, por acompañarnos"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Diseño",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Tono",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— ninguno —"
            },
            {
              "value": "accent",
              "text": "Destacado"
            },
            {
              "value": "muted",
              "text": "Neutro"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "Ancho completo",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "Imagen",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "Imagen",
          "value": {
            "value": "a1",
            "label": "cover-01-16x9.svg",
            "mime": "image/svg+xml",
            "size": 337,
            "href": "assets/cover-01-16x9.svg"
          },
          "accept": ".png,.jpg,.jpeg,image/png,image/jpeg",
          "choices": [
            {
              "value": "a2",
              "text": "logo.png"
            }
          ],
          "chooseLabel": "Elegir entre las imágenes del correo"
        },
        {
          "kind": "image",
          "path": "/logo",
          "label": "Logotipo",
          "value": {
            "value": "a1",
            "label": "cover-01-16x9.svg",
            "mime": "image/svg+xml",
            "size": 337,
            "href": "assets/cover-01-16x9.svg"
          },
          "required": true,
          "accept": ".png,.jpg,.jpeg,image/png,image/jpeg"
        }
      ]
    },
    {
      "key": "button:price",
      "title": "Precio",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Precio",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Precio",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Precio anterior",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Moneda",
                "value": "₽"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Unidad",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Nota sobre el precio",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Elementos",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Elementos",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "Básico",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "Título",
                  "value": "Básico"
                }
              ]
            },
            {
              "label": "Avanzado",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Título",
                  "value": "Avanzado"
                }
              ]
            },
            {
              "label": "Equipo",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Título",
                  "value": "Equipo"
                }
              ],
              "problem": true
            }
          ]
        }
      ]
    }
  ]
});
