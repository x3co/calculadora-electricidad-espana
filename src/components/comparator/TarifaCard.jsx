import { motion } from 'framer-motion'
import Logo from '../ui/Logo.jsx'
import { fmtEuro } from '../../utils/calculos.js'

const TIPO_LABEL = { fija: 'Precio fijo', indexada: 'Indexada', pvpc: 'Regulada' }

// Tarjeta de una comercializadora en el ranking.
export default function TarifaCard({ item, seleccionada, onSelect, partner, posicionMostrar = true }) {
  return (
    <motion.div
      layout
      onClick={onSelect}
      whileHover={{ y: -2 }}
      className={`relative cursor-pointer rounded-2xl border p-4 transition bg-white ${
        seleccionada
          ? 'border-brand-500 shadow-glow ring-2 ring-brand-400/40'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Badges */}
      <div className="absolute -top-2.5 left-4 flex gap-2">
        {item.esMasBarata && (
          <span className="chip bg-brand-600 text-white shadow">⭐ Más barata</span>
        )}
        {partner && (
          <span className="chip text-white shadow" style={{ background: partner.color }}>
            {partner.badge}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        {posicionMostrar && (
          <span className="text-sm font-black text-slate-300 w-5 text-center">{item.posicion}</span>
        )}
        <Logo nombre={item.nombre} color={item.color} size={42} />
        <div className="min-w-0 flex-1">
          <div className="font-bold leading-tight truncate">{item.nombre}</div>
          <div className="text-[11px] text-slate-500 truncate">
            {item.tarifa} · {TIPO_LABEL[item.tipo] || item.tipo}
            {item.bonoSocial && ' · Bono social'}
          </div>
          {partner && <div className="text-[11px] mt-0.5" style={{ color: partner.color }}>{partner.mensaje}</div>}
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl font-black">{fmtEuro(item.totalMes)}</div>
          <div className="text-[10px] text-slate-400">/ mes</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="text-xs text-slate-500">
          {item.ahorroAnioVsCara > 0.5 ? (
            <span className="text-brand-700 font-semibold">
              Ahorras {fmtEuro(item.ahorroAnioVsCara)}/año
            </span>
          ) : (
            <span>La opción más cara del ranking</span>
          )}
        </div>
        <a
          href={item.enlace}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={(e) => e.stopPropagation()}
          className="shrink-0 rounded-full bg-slate-900 text-white text-xs font-bold px-3 py-1.5 hover:bg-slate-700"
        >
          Cambiar a esta compañía →
        </a>
      </div>
    </motion.div>
  )
}
