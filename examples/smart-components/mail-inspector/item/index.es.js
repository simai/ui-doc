const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Botón"
    },
    {
      "text": "Avanzado"
    }
  ],
  "notice": {
    "text": "El motivo de la suscripción y el enlace de baja — están en la configuración del correo.",
    "action": "Abrir la configuración del correo"
  },
  "sections": [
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
          "open": 1,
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
