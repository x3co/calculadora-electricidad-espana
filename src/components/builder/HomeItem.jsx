import { useState } from 'react'
import { motion } from 'framer-motion'
import { consumoElemento, fmtNum } from '../../utils/calculos.js'
import { FRANJAS } from '../../data/catalogo.js'

// Tarjeta editable de un elemento del hogar.
export default function HomeItem({ item, onChange, onRemove }) {
  const [abierto, setAbierto] = useState(false)
  const c = consumoElemento(item)
  const set = (campo, valor) => onChange({ ...item, [campo]: valor })
  const setDist = (franja, valor) =>
    onChange({ ...item, distribucion: { ...item.distribucion, [franja]: Number(valor) } })

  const sumaDist =
    item.distribucion.punta + item.distribucion.llano + item.distribucion.valle || 1

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -20 }}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden"
    >
      <div className="flex items-center gap-3 p-3">
        <span className="text-2xl">{item.icono}</span>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-sm truncate">{item.nombre}</div>
          <div className="text-[11px] text-slate-500">
            {item.potencia} W · {fmtNum(item.horasDia, 1)} h/día · {item.diasSemana} d/sem · ×{item.unidades}
          </div>
        </div>
        <div className="text-right">
          <div className="font-extrabold text-brand-600 text-sm">{fmtNum(c.kWhDia * 30.44, 1)}</div>
          <div className="text-[10px] text-slate-400">kWh/mes</div>
        </div>
        <button
          onClick={() => setAbierto((v) => !v)}
          className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100 text-sm"
          aria-label="Editar"
        >
          {abierto ? '▲' : '⚙️'}
        </button>
        <button
          onClick={onRemove}
          className="rounded-lg px-2 py-1 text-red-400 hover:bg-red-50 text-sm"
          aria-label="Eliminar"
        >
          🗑️
        </button>
      </div>

      {abierto && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-3 pb-3 border-t border-slate-100 bg-slate-50/60"
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3">
            <Campo label="Potencia (W)">
              <input
                type="number"
                min="1"
                value={item.potencia}
                onChange={(e) => set('potencia', Math.max(1, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-200 px-2 py-1 text-sm"
              />
            </Campo>
            <Campo label="Unidades">
              <Stepper value={item.unidades} min={1} onChange={(v) => set('unidades', v)} />
            </Campo>
            <Campo label={`Horas/día: ${fmtNum(item.horasDia, 1)}`}>
              <input
                type="range"
                min="0"
                max="24"
                step="0.5"
                value={item.horasDia}
                onChange={(e) => set('horasDia', Number(e.target.value))}
                className="w-full"
              />
            </Campo>
            <Campo label={`Días/semana: ${item.diasSemana}`}>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                value={item.diasSemana}
                onChange={(e) => set('diasSemana', Number(e.target.value))}
                className="w-full"
              />
            </Campo>
          </div>

          {/* Distribución por franjas 2.0TD */}
          <div className="mt-3">
            <div className="text-xs font-semibold text-slate-600 mb-1.5">
              Reparto por franja horaria
            </div>
            <div className="space-y-2">
              {Object.values(FRANJAS).map((f) => {
                const val = item.distribucion[f.id]
                const pct = Math.round((val / sumaDist) * 100)
                return (
                  <div key={f.id} className="flex items-center gap-2">
                    <span
                      className="chip text-white w-16 justify-center"
                      style={{ background: f.color }}
                    >
                      {f.nombre}
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={val}
                      onChange={(e) => setDist(f.id, e.target.value)}
                      className="flex-1"
                    />
                    <span className="w-10 text-right text-xs font-semibold tabular-nums">{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

function Campo({ label, children }) {
  return (
    <label className="block">
      <span className="text-[11px] font-medium text-slate-500">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  )
}

function Stepper({ value, min = 0, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold"
      >
        −
      </button>
      <span className="w-6 text-center font-semibold">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold"
      >
        ＋
      </button>
    </div>
  )
}
