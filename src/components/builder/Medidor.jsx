import { motion } from 'framer-motion'
import AnimatedNumber from '../ui/AnimatedNumber.jsx'
import { MEDIA_HOGAR_KWH_ANIO } from '../../utils/calculos.js'

// "Cuadro eléctrico" / medidor: aguja semicircular + contadores animados.
export default function Medidor({ consumo }) {
  const MAX_DIA = 30 // kWh/día a fondo de escala
  const pct = Math.min(1, consumo.kWhDia / MAX_DIA)
  const angle = -90 + pct * 180 // de -90º a +90º

  const mediaDia = MEDIA_HOGAR_KWH_ANIO / 365
  const vsMedia = consumo.kWhDia / mediaDia

  return (
    <div className="card p-5">
      <h2 className="text-lg font-bold flex items-center gap-2">
        <span>📟</span> Tu contador
      </h2>

      <div className="relative mx-auto mt-2 w-[230px] h-[130px]">
        <svg viewBox="0 0 200 110" className="w-full h-full">
          <defs>
            <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <path d="M10,100 A90,90 0 0 1 190,100" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M10,100 A90,90 0 0 1 190,100"
            fill="none"
            stroke="url(#gauge)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${pct * 283} 283`}
          />
          <motion.line
            x1="100"
            y1="100"
            x2="100"
            y2="28"
            stroke="#0f172a"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ originX: '100px', originY: '100px' }}
            animate={{ rotate: angle }}
            transition={{ type: 'spring', stiffness: 60, damping: 12 }}
          />
          <circle cx="100" cy="100" r="7" fill="#0f172a" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <div className="text-3xl font-black leading-none">
            <AnimatedNumber value={consumo.kWhDia} decimals={1} />
          </div>
          <div className="text-xs text-slate-500">kWh / día</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 text-center">
        <Mini label="kWh / mes" value={<AnimatedNumber value={consumo.kWhMes} />} />
        <Mini label="kWh / año" value={<AnimatedNumber value={consumo.kWhAnio} />} />
        <Mini label="CO₂ / año" value={<AnimatedNumber value={consumo.co2KgAnio} suffix=" kg" />} />
      </div>

      {/* Barra comparada con la media nacional */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>vs. hogar medio español</span>
          <span className="font-semibold text-slate-700">{Math.round(vsMedia * 100)}%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background:
                vsMedia <= 1
                  ? 'linear-gradient(90deg,#22c55e,#16a34a)'
                  : 'linear-gradient(90deg,#f59e0b,#ef4444)',
            }}
            animate={{ width: `${Math.min(100, vsMedia * 50)}%` }}
            transition={{ type: 'spring', stiffness: 80, damping: 16 }}
          />
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          La media es ~{MEDIA_HOGAR_KWH_ANIO} kWh/año. La marca del 50 % de la barra = media.
        </div>
      </div>
    </div>
  )
}

function Mini({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-100 py-2">
      <div className="text-base font-extrabold leading-none">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400 mt-1">{label}</div>
    </div>
  )
}
