// Catálogo de electrodomésticos / cargas del hogar.
// Cada elemento es un PRESET orientativo. El usuario puede editar todos los valores.
//
// Campos:
//  - id: identificador del preset
//  - nombre, icono (emoji), categoria
//  - potencia: vatios (W) que consume cuando está en marcha
//  - horasDia: horas de uso al día (para cargas 24h como la nevera, refleja horas equivalentes de compresor)
//  - diasSemana: días que se usa por semana (1-7)
//  - distribucion: reparto del consumo entre franjas 2.0TD (punta / llano / valle). Debe sumar 100.
//  - siempreEncendido: true para cargas que funcionan de forma continua (nevera, router...)

export const FRANJAS = {
  punta: { id: 'punta', nombre: 'Punta', color: '#ef4444', descripcion: 'Horas más caras (mañana y tarde-noche en días laborables)' },
  llano: { id: 'llano', nombre: 'Llano', color: '#f59e0b', descripcion: 'Horas intermedias' },
  valle: { id: 'valle', nombre: 'Valle', color: '#22c55e', descripcion: 'Horas más baratas (noche, madrugada y fines de semana)' },
}

export const CATEGORIAS = [
  { id: 'frio', nombre: 'Frío y conservación', icono: '❄️' },
  { id: 'limpieza', nombre: 'Limpieza', icono: '🧺' },
  { id: 'cocina', nombre: 'Cocina', icono: '🍳' },
  { id: 'climatizacion', nombre: 'Climatización', icono: '🌡️' },
  { id: 'agua', nombre: 'Agua caliente', icono: '🚿' },
  { id: 'electronica', nombre: 'Electrónica y ocio', icono: '💻' },
  { id: 'iluminacion', nombre: 'Iluminación', icono: '💡' },
  { id: 'movilidad', nombre: 'Movilidad', icono: '🚗' },
]

export const CATALOGO = [
  // --- Frío ---
  { id: 'nevera', nombre: 'Nevera / Frigorífico', icono: '🧊', categoria: 'frio', potencia: 150, horasDia: 8, diasSemana: 7, siempreEncendido: true, distribucion: { punta: 30, llano: 35, valle: 35 } },
  { id: 'congelador', nombre: 'Congelador arcón', icono: '🗄️', categoria: 'frio', potencia: 200, horasDia: 7, diasSemana: 7, siempreEncendido: true, distribucion: { punta: 30, llano: 35, valle: 35 } },

  // --- Limpieza ---
  { id: 'lavadora', nombre: 'Lavadora', icono: '🌀', categoria: 'limpieza', potencia: 2000, horasDia: 1.5, diasSemana: 4, distribucion: { punta: 10, llano: 30, valle: 60 } },
  { id: 'secadora', nombre: 'Secadora', icono: '💨', categoria: 'limpieza', potencia: 2500, horasDia: 1.5, diasSemana: 3, distribucion: { punta: 10, llano: 30, valle: 60 } },
  { id: 'lavavajillas', nombre: 'Lavavajillas', icono: '🍽️', categoria: 'limpieza', potencia: 1800, horasDia: 1.5, diasSemana: 5, distribucion: { punta: 10, llano: 30, valle: 60 } },
  { id: 'aspirador', nombre: 'Aspiradora', icono: '🧹', categoria: 'limpieza', potencia: 800, horasDia: 0.5, diasSemana: 3, distribucion: { punta: 20, llano: 70, valle: 10 } },

  // --- Cocina ---
  { id: 'horno', nombre: 'Horno eléctrico', icono: '🔥', categoria: 'cocina', potencia: 2200, horasDia: 0.7, diasSemana: 4, distribucion: { punta: 40, llano: 50, valle: 10 } },
  { id: 'vitroceramica', nombre: 'Vitrocerámica / Inducción', icono: '🍲', categoria: 'cocina', potencia: 2000, horasDia: 1, diasSemana: 7, distribucion: { punta: 45, llano: 45, valle: 10 } },
  { id: 'microondas', nombre: 'Microondas', icono: '📡', categoria: 'cocina', potencia: 1000, horasDia: 0.3, diasSemana: 7, distribucion: { punta: 40, llano: 50, valle: 10 } },
  { id: 'cafetera', nombre: 'Cafetera', icono: '☕', categoria: 'cocina', potencia: 1200, horasDia: 0.2, diasSemana: 7, distribucion: { punta: 50, llano: 40, valle: 10 } },

  // --- Climatización ---
  { id: 'aire', nombre: 'Aire acondicionado', icono: '🧊', categoria: 'climatizacion', potencia: 2500, horasDia: 4, diasSemana: 5, distribucion: { punta: 35, llano: 45, valle: 20 } },
  { id: 'calefaccion', nombre: 'Calefacción eléctrica', icono: '♨️', categoria: 'climatizacion', potencia: 1500, horasDia: 5, diasSemana: 7, distribucion: { punta: 35, llano: 40, valle: 25 } },
  { id: 'bombacalor', nombre: 'Bomba de calor', icono: '🌬️', categoria: 'climatizacion', potencia: 1800, horasDia: 6, diasSemana: 7, distribucion: { punta: 30, llano: 40, valle: 30 } },
  { id: 'ventilador', nombre: 'Ventilador', icono: '🪭', categoria: 'climatizacion', potencia: 60, horasDia: 6, diasSemana: 4, distribucion: { punta: 30, llano: 50, valle: 20 } },

  // --- Agua caliente ---
  { id: 'termo', nombre: 'Termo eléctrico (ACS)', icono: '🚿', categoria: 'agua', potencia: 1500, horasDia: 4, diasSemana: 7, distribucion: { punta: 5, llano: 25, valle: 70 } },

  // --- Electrónica ---
  { id: 'tv', nombre: 'Televisión', icono: '📺', categoria: 'electronica', potencia: 120, horasDia: 4, diasSemana: 7, distribucion: { punta: 45, llano: 40, valle: 15 } },
  { id: 'ordenador', nombre: 'Ordenador / Portátil', icono: '💻', categoria: 'electronica', potencia: 150, horasDia: 5, diasSemana: 5, distribucion: { punta: 40, llano: 50, valle: 10 } },
  { id: 'consola', nombre: 'Consola de videojuegos', icono: '🎮', categoria: 'electronica', potencia: 180, horasDia: 2, diasSemana: 4, distribucion: { punta: 40, llano: 40, valle: 20 } },
  { id: 'router', nombre: 'Router / WiFi', icono: '📶', categoria: 'electronica', potencia: 12, horasDia: 24, diasSemana: 7, siempreEncendido: true, distribucion: { punta: 30, llano: 35, valle: 35 } },

  // --- Iluminación ---
  { id: 'led', nombre: 'Iluminación LED', icono: '💡', categoria: 'iluminacion', potencia: 60, horasDia: 5, diasSemana: 7, distribucion: { punta: 40, llano: 35, valle: 25 } },
  { id: 'halogena', nombre: 'Iluminación halógena', icono: '🔆', categoria: 'iluminacion', potencia: 250, horasDia: 5, diasSemana: 7, distribucion: { punta: 40, llano: 35, valle: 25 } },

  // --- Movilidad ---
  { id: 'vehiculo', nombre: 'Vehículo eléctrico', icono: '🔌', categoria: 'movilidad', potencia: 7400, horasDia: 3, diasSemana: 4, distribucion: { punta: 0, llano: 10, valle: 90 } },
  { id: 'patinete', nombre: 'Patinete / Bici eléctrica', icono: '🛴', categoria: 'movilidad', potencia: 300, horasDia: 3, diasSemana: 5, distribucion: { punta: 10, llano: 30, valle: 60 } },
]

export function presetById(id) {
  return CATALOGO.find((c) => c.id === id)
}
