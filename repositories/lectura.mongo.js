const lectura = require('../models/lectura.model');/* taremos el archivo del modelo */

const ejemplos = [
  { fecha: '2026-10-19', sensor: 'Temperatura', valor: 22 },
  { fecha: '2026-10-20', sensor: 'Temperatura', valor: 26 },
  { fecha: '2026-10-21', sensor: 'Temperatura', valor: 28 },
  { fecha: '2026-10-22', sensor: 'Temperatura', valor: 25 },
  { fecha: '2026-10-23', sensor: 'Temperatura', valor: 30 },
  { fecha: '2026-10-24', sensor: 'Temperatura', valor: 27 },
  { fecha: '2026-10-25', sensor: 'Temperatura', valor: 23 },
  { fecha: '2026-10-19', sensor: 'Humedad', valor: 65 },
  { fecha: '2026-10-19', sensor: 'Luz', valor: 820 },
  { fecha: '2026-10-19', sensor: 'CO2', valor: 410 },
];/* ejemplos de lecturas como de la entrega 2 para utilizar */


const limpiar_lectura = (doc) => doc && {
  id: doc.id,
  fecha: doc.fecha,
  sensor: doc.sensor,
  valor: doc.valor
};