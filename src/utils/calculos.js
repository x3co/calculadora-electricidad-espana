// ----------------------------------------------------------------------------
//  Motor de cálculo de consumo eléctrico y coste por tarifa (peaje 2.0TD)
// ----------------------------------------------------------------------------

// Constantes orientativas (España). Ajustables.
export const DIAS_MES = 30.44
export const DIAS_ANIO = 365
export const IMPUESTO_ELECTRICO = 0.0511 // 5,11 % sobre (potencia + energía)
export const IVA = 0.21 // 21 % (existen tipos reducidos puntuales)
export const ALQUILER_CONTADOR_MES = 0.81 // €/mes alquiler equipo de medida
export const CO2_KG_POR_KWH = 0.25 // factor de emisión mix eléctrico español (kg CO₂/kWh)
export const MEDIA_HOGAR_KWH_ANIO = 3000 // consumo medio de un hogar español
export const DESCUENTO_BONO_SOCIAL = 0.25 // 25 % sobre el término de energía

// --- Consumo de un único elemento -------------------------------------------
// Devuelve kWh medios por día (ya ponderados por días/semana) y reparto por franja.
export function consumoElemento(item) {
  const unidades = Math.max(1, item.unidades || 1)
  const kWhDiaPico = (item.potencia / 1000) * item.horasDia * unidades // día de uso
  const factorSemana = (item.diasSemana || 7) / 7
  const kWhDia = kWhDiaPico * factorSemana // media diaria a lo largo del año

  const d = item.distribucion || { punta: 33, llano: 34, valle: 33 }
  const sum = d.punta + d.llano + d.valle || 1
  return {
    kWhDia,
    franja: {
      punta: (kWhDia * d.punta) / sum,
      llano: (kWhDia * d.llano) / sum,
      valle: (kWhDia * d.valle) / sum,
    },
  }
}

// --- Consumo total del hogar -------------------------------------------------
export function consumoTotal(items) {
  const acc = {
    kWhDia: 0,
    franjaDia: { punta: 0, llano: 0, valle: 0 },
    porElemento: [],
  }
  for (const item of items) {
    const c = consumoElemento(item)
    acc.kWhDia += c.kWhDia
    acc.franjaDia.punta += c.franja.punta
    acc.franjaDia.llano += c.franja.llano
    acc.franjaDia.valle += c.franja.valle
    acc.porElemento.push({
      id: item.id,
      nombre: item.nombre,
      icono: item.icono,
      kWhDia: c.kWhDia,
      kWhMes: c.kWhDia * DIAS_MES,
      kWhAnio: c.kWhDia * DIAS_ANIO,
    })
  }
  acc.porElemento.sort((a, b) => b.kWhDia - a.kWhDia)

  return {
    kWhDia: acc.kWhDia,
    kWhMes: acc.kWhDia * DIAS_MES,
    kWhAnio: acc.kWhDia * DIAS_ANIO,
    porElemento: acc.porElemento,
    franja: {
      // kWh/mes por franja (lo que necesita el comparador de tarifas)
      punta: acc.franjaDia.punta * DIAS_MES,
      llano: acc.franjaDia.llano * DIAS_MES,
      valle: acc.franjaDia.valle * DIAS_MES,
    },
    co2KgAnio: acc.kWhDia * DIAS_ANIO * CO2_KG_POR_KWH,
  }
}

// --- Coste mensual de una comercializadora ----------------------------------
// consumo: salida de consumoTotal(). opciones: { potenciaContratada, bonoSocial }
export function costeTarifa(tarifa, consumo, opciones = {}) {
  const kW = opciones.potenciaContratada ?? 4.6
  const aplicaBono = !!(opciones.bonoSocial && tarifa.bonoSocial)

  // Término de potencia (€/kW/día punta + valle) durante el mes
  const terminoPotencia =
    (tarifa.potencia.punta + tarifa.potencia.valle) * kW * DIAS_MES

  // Término de energía por franja (€/kWh * kWh/mes)
  let terminoEnergia =
    tarifa.energia.punta * consumo.franja.punta +
    tarifa.energia.llano * consumo.franja.llano +
    tarifa.energia.valle * consumo.franja.valle

  if (aplicaBono) terminoEnergia *= 1 - DESCUENTO_BONO_SOCIAL

  const cuotaFija = tarifa.cuotaFija || 0

  // Impuesto eléctrico sobre potencia + energía
  const baseImpuesto = terminoPotencia + terminoEnergia
  const impuestoElectrico = baseImpuesto * IMPUESTO_ELECTRICO

  // Base imponible para IVA
  const baseIva =
    terminoPotencia + terminoEnergia + cuotaFija + impuestoElectrico + ALQUILER_CONTADOR_MES
  const iva = baseIva * IVA

  const totalMes = baseIva + iva

  return {
    id: tarifa.id,
    nombre: tarifa.nombre,
    tarifa: tarifa.tarifa,
    tipo: tarifa.tipo,
    color: tarifa.color,
    enlace: tarifa.enlace,
    bonoSocial: aplicaBono,
    desglose: {
      terminoPotencia,
      terminoEnergia,
      cuotaFija,
      impuestoElectrico,
      alquilerContador: ALQUILER_CONTADOR_MES,
      iva,
    },
    totalMes,
    totalAnio: totalMes * 12,
  }
}

// --- Ranking de todas las comercializadoras ---------------------------------
export function rankingTarifas(comercializadoras, consumo, opciones = {}) {
  const lista = comercializadoras.map((t) => costeTarifa(t, consumo, opciones))
  lista.sort((a, b) => a.totalMes - b.totalMes)
  const masCara = lista.length ? Math.max(...lista.map((l) => l.totalMes)) : 0
  return lista.map((l, i) => ({
    ...l,
    posicion: i + 1,
    esMasBarata: i === 0,
    esMasCara: l.totalMes === masCara,
    ahorroMesVsCara: masCara - l.totalMes,
    ahorroAnioVsCara: (masCara - l.totalMes) * 12,
  }))
}

// --- Formateadores -----------------------------------------------------------
export const fmtEuro = (n) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n || 0)

export const fmtNum = (n, dec = 1) =>
  new Intl.NumberFormat('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(
    n || 0,
  )
