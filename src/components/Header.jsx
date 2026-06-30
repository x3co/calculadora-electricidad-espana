import { motion } from 'framer-motion'
import AnimatedNumber from './ui/AnimatedNumber.jsx'
import { fmtEuro } from '../utils/calculos.js'

export default function Header({ consumo, mejorTarifa }) {
  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-500 to-emerald-400" />
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-16 text-white">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm font-semibold/relaxed"
        >
          <span className="animate-floaty text-2xl">⚡</span>
          <span className="opacity-90">España · Tarifa 2.0TD</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-3 text-3xl sm:text-5xl font-black tracking-tight max-w-3xl"
        >
          Calcula tu consumo eléctrico y encuentra la tarifa más barata
        </motion.h1>
        <p className="mt-3 max-w-2xl text-white/90">
          Construye tu hogar electrodoméstico a electrodoméstico, descubre cuánta luz gastas y
          compara lo que pagarías con cada comercializadora.
        </p>

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl">
          <Stat label="Consumo anual" value={<AnimatedNumber value={consumo.kWhAnio} suffix=" kWh" />} />
          <Stat label="Coste mensual mín." value={mejorTarifa ? fmtEuro(mejorTarifa.totalMes) : '—'} />
          <Stat
            label="CO₂ al año"
            value={<AnimatedNumber value={consumo.co2KgAnio} suffix=" kg" />}
            className="col-span-2 sm:col-span-1"
          />
        </div>
      </div>
      <svg className="relative block w-full text-[#f6f8f7]" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,32 C320,64 640,0 960,16 C1200,28 1320,48 1440,40 L1440,60 L0,60 Z" />
      </svg>
    </header>
  )
}

function Stat({ label, value, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white/15 backdrop-blur px-4 py-3 border border-white/20 ${className}`}>
      <div className="text-xs uppercase tracking-wide text-white/80">{label}</div>
      <div className="text-xl font-extrabold">{value}</div>
    </div>
  )
}
