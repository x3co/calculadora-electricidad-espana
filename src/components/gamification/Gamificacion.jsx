import { motion } from 'framer-motion'
import AnimatedNumber from '../ui/AnimatedNumber.jsx'
import { ecoScore, nivelEco, calcularLogros, consejos } from '../../utils/gamificacion.js'

export default function Gamificacion({ consumo, items, ranking }) {
  const score = ecoScore(consumo, items)
  const nivel = nivelEco(score)
  const logros = calcularLogros(consumo, items, ranking, score)
  const tips = consejos(consumo, items)
  const conseguidos = logros.filter((l) => l.conseguido).length

  // Anillo SVG para el Eco-Score
  const R = 52
  const C = 2 * Math.PI * R
  const dash = (score / 100) * C

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold flex items-center gap-2 px-1">🎮 Tu progreso</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Eco-Score */}
        <div className="card p-5 flex flex-col items-center justify-center text-center">
          <h3 className="font-semibold mb-2">Eco-Score</h3>
          <div className="relative w-[140px] h-[140px]">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
              <circle cx="70" cy="70" r={R} fill="none" stroke="#e2e8f0" strokeWidth="12" />
              <motion.circle
                cx="70" cy="70" r={R} fill="none" stroke={nivel.color} strokeWidth="12"
                strokeLinecap="round" strokeDasharray={C}
                initial={{ strokeDashoffset: C }}
                animate={{ strokeDashoffset: C - dash }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl font-black" style={{ color: nivel.color }}>
                <AnimatedNumber value={score} />
              </div>
              <div className="text-[10px] text-slate-400">/ 100</div>
            </div>
          </div>
          <div className="mt-2 chip text-white" style={{ background: nivel.color }}>
            {nivel.emoji} {nivel.etiqueta}
          </div>
        </div>

        {/* Logros */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">🏅 Logros</h3>
            <span className="text-xs text-slate-500">{conseguidos}/{logros.length} desbloqueados</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {logros.map((l) => (
              <motion.div
                key={l.id}
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl border p-3 text-center transition ${
                  l.conseguido
                    ? 'border-brand-300 bg-brand-50'
                    : 'border-slate-200 bg-slate-50 opacity-60 grayscale'
                }`}
                title={l.desc}
              >
                <div className="text-2xl">{l.conseguido ? l.icono : '🔒'}</div>
                <div className="text-xs font-bold mt-1 leading-tight">{l.nombre}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">{l.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Consejos dinámicos */}
      <div className="card p-5">
        <h3 className="font-semibold mb-3">💡 Consejos de ahorro personalizados</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {tips.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3"
            >
              <span className="text-xl">{t.icono}</span>
              <span className="text-sm text-slate-700">{t.texto}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
