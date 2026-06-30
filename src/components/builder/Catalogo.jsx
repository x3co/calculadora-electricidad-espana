import { useState } from 'react'
import { motion } from 'framer-motion'
import { CATALOGO, CATEGORIAS } from '../../data/catalogo.js'

// Catálogo visual de electrodomésticos agrupado por categoría.
export default function Catalogo({ onAdd }) {
  const [cat, setCat] = useState('todos')
  const lista = cat === 'todos' ? CATALOGO : CATALOGO.filter((c) => c.categoria === cat)

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span>🧰</span> Catálogo
        </h2>
        <span className="text-xs text-slate-500">Pulsa para añadir a tu hogar</span>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        <Tab activo={cat === 'todos'} onClick={() => setCat('todos')} icono="✨" label="Todos" />
        {CATEGORIAS.map((c) => (
          <Tab key={c.id} activo={cat === c.id} onClick={() => setCat(c.id)} icono={c.icono} label={c.nombre} />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-3 max-h-[420px] overflow-y-auto pr-1">
        {lista.map((preset) => (
          <motion.button
            key={preset.id}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onAdd(preset)}
            className="group text-left rounded-xl border border-slate-200 bg-white p-3 hover:border-brand-400 hover:shadow-glow transition"
          >
            <div className="flex items-start justify-between">
              <span className="text-2xl">{preset.icono}</span>
              <span className="opacity-0 group-hover:opacity-100 text-brand-600 font-bold transition">＋</span>
            </div>
            <div className="mt-1.5 text-sm font-semibold leading-tight">{preset.nombre}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{preset.potencia} W</div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

function Tab({ activo, onClick, icono, label }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
        activo
          ? 'bg-brand-600 text-white border-brand-600'
          : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
      }`}
    >
      <span className="mr-1">{icono}</span>
      {label}
    </button>
  )
}
