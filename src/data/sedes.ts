// Única fuente de horarios y precios: se usa en Intro, Precios, Footer y Contacto.
export const sedes = [
  {
    nombre: 'Chorrillos',
    lugar: 'Playa Agua Dulce',
    dias: 'Lun · Mié · Vie',
    hora: '6:30 – 8:30 a. m.',
    planes: [
      { veces: 3, precio: 230 },
      { veces: 2, precio: 190 },
      { veces: 1, precio: 150 },
    ],
  },
  {
    nombre: 'Surco',
    lugar: 'Jr. Progreso 576',
    dias: 'Mar · Jue',
    hora: '5:00 – 7:00 p. m.',
    planes: [
      { veces: 2, precio: 230 },
      { veces: 1, precio: 180 },
    ],
  },
];
