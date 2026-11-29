// Relaciona los nombres de fondo usados en escenas.js con los archivos reales.
// Se carga después de escenas.js y antes de game.js.
const FONDOS_ESCENA = {
  campamento: 'Campamento de la banda (noche).png',
  tienda: 'Tienda de mando.png',
  sendero: 'Sendero al amanecer.png',
  taller: 'Taller de Zuzu.png',
  frontera: 'Frontera del reino.png'
};

ESCENAS.forEach(escena => {
  const archivo = FONDOS_ESCENA[escena.fondo];
  if (archivo) escena.fondo = archivo;
});
