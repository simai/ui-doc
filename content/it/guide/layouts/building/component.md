---
title: "Componente"
description: "Un componente ordinario entra nel layout come tipo registrato, con un manifest e un renderer."
---

# Componente

Un [componente](/it/guide/components/what-is/) ordinario entra nel layout come **tipo registrato**. Il manifest del tipo definisce i dati, le impostazioni e le varianti ammesse. Il renderer del tipo genera l’HTML del componente. Nel JSON basta quindi descrivere il nodo. Usa un componente per un pulsante, una scheda, un campo o un menu senza una gestione complessa dello stato. Per gli elementi con stato, vedi [Componenti smart in un layout](/it/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Poltrona", "price": "12.900 RUB"},
  "presentation": {"preset": "catalog"}
}
```

Prima di usare il nodo, registra il manifest e il renderer di `project.product-card`. Vedi [Tipi personalizzati](/it/guide/layouts/reference/custom-type/). La validazione rifiuta le proprietà e le varianti sconosciute prima del rendering. Per i parametri, consulta il riferimento del componente. Qui interessa la sua posizione nell’albero.
