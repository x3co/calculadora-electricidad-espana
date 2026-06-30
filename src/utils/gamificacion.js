// ----------------------------------------------------------------------------
//  Capa de gamificación: Eco-Score, logros/badges y consejos dinámicos
// ----------------------------------------------------------------------------
import { MEDIA_HOGAR_KWH_ANIO } from './calculos.js'

// --- Eco-Score (0-100) -------------------------------------------------------
// Mezcla tres señales: consumo total vs media, % en valle y penalización por
// cargas poco eficientes (halógenas, secadora, calefacción/horno intensivo).
export function ecoScore(consumo, items) {
  if (!items.length || consumo.kWhAnio <= 0) return 100

  // 1) Eficiencia de consumo (50 pts): cuanto más bajo respecto a la media, mejor
  const ratio = consumo.kWhAnio / MEDIA_HOGAR_KWH_ANIO
  const puntosConsumo = clamp(60 - (ratio - 1) * 45, 0, 60) // ratio 1 => 60 base

  // 2) Uso de franja valle (30 pts)
  const totalFranja = consumo.franja.punta + consumo.franja.llano + consumo.franja.valle || 1
  const pctValle = consumo.franja.valle / totalFranja
  const pctPunta = consumo.franja.punta / totalFranja
  const puntosFranja = clamp(pctValle * 40 - pctPunta * 15, 0, 30)

  // 3) Penalización por cargas poco eficientes (hasta -20)
  const idsIneficientes = ['halogena', 'secadora']
  const penalizacion = items.reduce((p, it) => {
    if (idsIneficientes.includes(it.catalogId)) return p + 6
    return p
  }, 0)

  return Math.round(clamp(puntosConsumo + puntosFranja + 10 - penalizacion, 0, 100))
}

export function nivelEco(score) {
  if (score >= 80) return { etiqueta: 'Excelente', color: '#16a34a', emoji: '🌳' }
  if (score >= 60) return { etiqueta: 'Bueno', color: '#65a30d', emoji: '🌿' }
  if (score >= 40) return { etiqueta: 'Mejorable', color: '#f59e0b', emoji: '🌱' }
  return { etiqueta: 'Ineficiente', color: '#ef4444', emoji: '🍂' }
}

// --- Logros / Badges ---------------------------------------------------------
export function calcularLogros(consumo, items, ranking, score) {
  const totalFranja = consumo.franja.punta + consumo.franja.llano + consumo.franja.valle || 1
  const pctValle = consumo.franja.valle / totalFranja
  const ahorroAnio = ranking.length ? ranking[0].ahorroAnioVsCara : 0
  const tieneVE = items.some((i) => i.catalogId === 'vehiculo')
  const tieneSolarFriendly = pctValle > 0.4

  const defs = [
    {
      id: 'eficiente',
      nombre: 'Hogar eficiente',
      icono: '🏆',
      desc: 'Eco-Score igual o superior a 75.',
      conseguido: score >= 75,
    },
    {
      id: 'cazador',
      nombre: 'Cazador de ahorro',
      icono: '🎯',
      desc: 'Ahorro potencial de más de 150 €/año eligiendo la mejor tarifa.',
      conseguido: ahorroAnio >= 150,
    },
    {
      id: 'modovalle',
      nombre: 'Modo valle activado',
      icono: '🌙',
      desc: 'Más del 40 % del consumo en horas valle.',
      conseguido: tieneSolarFriendly,
    },
    {
      id: 'electromovilidad',
      nombre: 'Electromovilidad',
      icono: '🔌',
      desc: 'Tienes un vehículo eléctrico en tu hogar.',
      conseguido: tieneVE,
    },
    {
      id: 'minimalista',
      nombre: 'Consumo bajo',
      icono: '🪶',
      desc: 'Consumes menos que el hogar medio español.',
      conseguido: consumo.kWhAnio > 0 && consumo.kWhAnio < MEDIA_HOGAR_KWH_ANIO,
    },
    {
      id: 'constructor',
      nombre: 'Hogar completo',
      icono: '🏠',
      desc: 'Has añadido 6 o más elementos a tu hogar.',
      conseguido: items.length >= 6,
    },
  ]
  return defs
}

// --- Consejos dinámicos de ahorro -------------------------------------------
export function consejos(consumo, items) {
  const tips = []
  const has = (id) => items.some((i) => i.catalogId === id)
  const totalFranja = consumo.franja.punta + consumo.franja.llano + consumo.franja.valle || 1
  const pctPunta = consumo.franja.punta / totalFranja

  if (has('halogena'))
    tips.push({ icono: '💡', texto: 'Sustituye las bombillas halógenas por LED: consumen hasta un 80 % menos.' })
  if (has('secadora'))
    tips.push({ icono: '🌬️', texto: 'Tiende la ropa al aire libre cuando puedas y reserva la secadora para horas valle.' })
  if (has('termo'))
    tips.push({ icono: '🚿', texto: 'Programa el termo eléctrico de noche (franja valle) para calentar el agua más barata.' })
  if (has('lavadora') || has('lavavajillas'))
    tips.push({ icono: '🌙', texto: 'Pon lavadora y lavavajillas con programa ECO y en horario valle (00–08 h o fines de semana).' })
  if (has('aire') || has('calefaccion'))
    tips.push({ icono: '🌡️', texto: 'Cada grado de más en climatización supone ~7 % más de consumo. Ajusta el termostato.' })
  if (has('vehiculo'))
    tips.push({ icono: '🔋', texto: 'Carga el vehículo eléctrico en valle: el ahorro frente a punta puede superar el 50 %.' })
  if (has('nevera') || has('congelador'))
    tips.push({ icono: '❄️', texto: 'Mantén la nevera a 4–5 °C y el congelador a -18 °C; ni más frío ni menos.' })

  if (pctPunta > 0.4)
    tips.push({ icono: '⏰', texto: 'Mucho consumo en horas punta: desplaza usos a la franja valle para reducir la factura.' })

  if (!tips.length)
    tips.push({ icono: '✨', texto: 'Añade electrodomésticos a tu hogar para recibir consejos de ahorro personalizados.' })

  return tips.slice(0, 6)
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}
