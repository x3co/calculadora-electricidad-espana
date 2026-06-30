import { motion } from 'framer-motion'
import TarifaCard from './TarifaCard.jsx'
import Hucha from './Hucha.jsx'
import Logo from '../ui/Logo.jsx'
import { fmtEuro } from '../../utils/calculos.js'
import tarifasData from '../../data/tarifas.json'
import sponsors from '../../data/sponsors.json'

export default function Comparador({ ranking, seleccionId, setSeleccionId }) {
  if (!ranking.length) return null

  const partnerMap = Object.fromEntries(
    (sponsors.partnersDestacados || []).map((p) => [p.id, p]),
  )
  const seleccion = ranking.find((r) => r.id === seleccionId) || ranking[0]
  const destacados = ranking.filter((r) => partnerMap[r.id])

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between px-1">
        <h2 className="text-xl font-bold flex items-center gap-2">💸 Comparador de tarifas</h2>
        <span className="text-xs text-slate-500">{ranking.length} comercializadoras</span>
      </div>

      {/* Partners destacados */}
      {destacados.length > 0 && (
        <div>
          <div className="flex items-center gap-2 px-1 mb-2">
            <span className="chip bg-amber-100 text-amber-700 uppercase tracking-wide !text-[10px]">
              Patrocinado
            </span>
            <span className="text-xs text-slate-500">Ofertas de nuestros partners</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {destacados.map((item) => (
              <TarifaCard
                key={item.id}
                item={item}
                partner={partnerMap[item.id]}
                seleccionada={seleccion.id === item.id}
                onSelect={() => setSeleccionId(item.id)}
                posicionMostrar={false}
              />
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Ranking neutral */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Ranking neutral — de más barata a más cara
            </span>
          </div>
          {ranking.map((item) => (
            <TarifaCard
              key={item.id}
              item={item}
              partner={partnerMap[item.id]}
              seleccionada={seleccion.id === item.id}
              onSelect={() => setSeleccionId(item.id)}
            />
          ))}
        </div>

        {/* Panel lateral: hucha + desglose */}
        <div className="space-y-4">
          <Hucha ahorroAnio={seleccion.ahorroAnioVsCara} triggerKey={seleccion.id} />

          <motion.div layout className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <Logo nombre={seleccion.nombre} color={seleccion.color} size={40} />
              <div>
                <div className="font-bold leading-tight">{seleccion.nombre}</div>
                <div className="text-[11px] text-slate-500">{seleccion.tarifa}</div>
              </div>
            </div>
            <div className="text-sm font-semibold text-slate-600 mb-2">Desglose mensual estimado</div>
            <ul className="text-sm space-y-1.5">
              <Linea label="Término de potencia" valor={seleccion.desglose.terminoPotencia} />
              <Linea label="Término de energía" valor={seleccion.desglose.terminoEnergia} />
              {seleccion.desglose.cuotaFija > 0 && (
                <Linea label="Cuota fija" valor={seleccion.desglose.cuotaFija} />
              )}
              <Linea label="Impuesto eléctrico" valor={seleccion.desglose.impuestoElectrico} />
              <Linea label="Alquiler contador" valor={seleccion.desglose.alquilerContador} />
              <Linea label="IVA (21%)" valor={seleccion.desglose.iva} />
              <li className="flex justify-between border-t border-slate-200 pt-2 mt-1 font-extrabold">
                <span>Total / mes</span>
                <span>{fmtEuro(seleccion.totalMes)}</span>
              </li>
              <li className="flex justify-between text-xs text-slate-500">
                <span>Total / año</span>
                <span>{fmtEuro(seleccion.totalAnio)}</span>
              </li>
            </ul>
            <a
              href={seleccion.enlace}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-4 block text-center rounded-xl bg-brand-600 text-white font-bold py-2.5 hover:bg-brand-700 transition"
            >
              Cambiar a {seleccion.nombre} →
            </a>
          </motion.div>
        </div>
      </div>

      {/* Disclaimer legal */}
      <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 text-[11px] leading-relaxed text-slate-500">
        <b>Aviso legal:</b> Esta comparativa es una <b>estimación orientativa y no vinculante</b>.
        Los precios de {tarifasData.comercializadoras.length} comercializadoras mostrados son aproximados y deben
        actualizarse periódicamente. El coste real de tu factura depende de tu consumo real, la potencia
        contratada, los peajes y cargos vigentes, impuestos y las condiciones particulares de cada
        contrato. Verifica siempre las condiciones en la web oficial de la comercializadora antes de
        contratar. Esta herramienta no comercializa energía ni gestiona contrataciones.
      </div>
    </section>
  )
}

function Linea({ label, valor }) {
  return (
    <li className="flex justify-between text-slate-600">
      <span>{label}</span>
      <span className="tabular-nums">{fmtEuro(valor)}</span>
    </li>
  )
}
