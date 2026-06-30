import { AnimatePresence, motion } from 'framer-motion'
import AnimatedNumber from '../ui/AnimatedNumber.jsx'
import { fmtEuro } from '../../utils/calculos.js'

// Hucha con monedas que "caen" mostrando el ahorro anual de la tarifa elegida.
export default function Hucha({ ahorroAnio, triggerKey }) {
  const monedas = Math.min(8, Math.max(0, Math.round(ahorroAnio / 25)))

  return (
    <div className="card p-5 text-center bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <h3 className="font-semibold flex items-center justify-center gap-2">💰 Tu ahorro</h3>

      <div className="relative h-28 mt-2">
        {/* Monedas cayendo (se reinician al cambiar de tarifa) */}
        <AnimatePresence>
          {Array.from({ length: monedas }).map((_, i) => (
            <motion.div
              key={`${triggerKey}-${i}`}
              initial={{ y: -40, opacity: 0, x: (i - monedas / 2) * 14 }}
              animate={{ y: 30, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 10 }}
              className="absolute left-1/2 top-0 text-2xl"
            >
              🪙
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 text-6xl">🐷</div>
      </div>

      <div className="mt-2 text-3xl font-black text-amber-600">
        <AnimatedNumber value={ahorroAnio} decimals={0} prefix="" suffix=" €" />
      </div>
      <div className="text-xs text-slate-500">de ahorro al año frente a la tarifa más cara</div>
      <div className="mt-1 text-[11px] text-slate-400">≈ {fmtEuro(ahorroAnio / 12)} cada mes</div>
    </div>
  )
}
