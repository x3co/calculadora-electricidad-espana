import { motion } from 'framer-motion'

// Tarjetas de patrocinador (columna lateral / sección inferior).
// Configurables desde sponsors.json. Marcadas como "Publicidad".
export default function SponsorSidebar({ sponsors }) {
  if (!sponsors?.length) return null
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <span className="chip bg-slate-200 text-slate-600 uppercase tracking-wide !text-[10px]">
          Publicidad
        </span>
        <span className="text-xs text-slate-500">Colaboradores</span>
      </div>
      {sponsors.map((s) => (
        <motion.a
          key={s.id}
          href={s.enlace}
          target="_blank"
          rel="noopener noreferrer sponsored"
          whileHover={{ y: -2 }}
          className="block rounded-2xl border border-slate-200 bg-white p-4 hover:shadow-md transition"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex items-center justify-center w-11 h-11 rounded-xl text-2xl shrink-0"
              style={{ background: `${s.color}20` }}
            >
              {s.logo}
            </span>
            <div className="min-w-0">
              <div className="font-bold leading-tight">{s.nombre}</div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wide">{s.etiqueta}</span>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">{s.mensaje}</p>
          <div
            className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold text-white"
            style={{ background: s.color }}
          >
            {s.cta} →
          </div>
        </motion.a>
      ))}
    </div>
  )
}
