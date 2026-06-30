import { motion } from 'framer-motion'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis,
} from 'recharts'
import { fmtNum, MEDIA_HOGAR_KWH_ANIO, CO2_KG_POR_KWH } from '../../utils/calculos.js'
import { FRANJAS } from '../../data/catalogo.js'

const COLORS = ['#1ab362', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#64748b', '#0ea5e9']

export default function Resultados({ consumo }) {
  if (!consumo.porElemento.length) return null

  const datosPie = consumo.porElemento.slice(0, 8).map((e, i) => ({
    name: e.nombre,
    value: Number(e.kWhMes.toFixed(1)),
    icono: e.icono,
    color: COLORS[i % COLORS.length],
  }))
  const resto = consumo.porElemento.slice(8).reduce((s, e) => s + e.kWhMes, 0)
  if (resto > 0) datosPie.push({ name: 'Otros', value: Number(resto.toFixed(1)), icono: '➕', color: '#cbd5e1' })

  const totalFranja = consumo.franja.punta + consumo.franja.llano + consumo.franja.valle || 1
  const datosFranja = [
    { name: 'Punta', value: consumo.franja.punta, color: FRANJAS.punta.color },
    { name: 'Llano', value: consumo.franja.llano, color: FRANJAS.llano.color },
    { name: 'Valle', value: consumo.franja.valle, color: FRANJAS.valle.color },
  ]

  const vsMedia = consumo.kWhAnio / MEDIA_HOGAR_KWH_ANIO
  const arboles = Math.max(1, Math.round(consumo.co2KgAnio / 22)) // ~22 kg CO2 absorbe un árbol/año

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold flex items-center gap-2 px-1">📊 Resultados de consumo</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Tarta por electrodoméstico */}
        <div className="card p-5">
          <h3 className="font-semibold mb-2">Desglose por electrodoméstico</h3>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <ResponsiveContainer width="100%" height={210} className="!w-full sm:!w-1/2">
              <PieChart>
                <Pie data={datosPie} dataKey="value" innerRadius={48} outerRadius={85} paddingAngle={2}>
                  {datosPie.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${fmtNum(v, 1)} kWh/mes`} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="flex-1 w-full space-y-1.5 text-sm">
              {datosPie.map((d, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="flex-1 truncate">{d.icono} {d.name}</span>
                  <span className="font-semibold tabular-nums">{fmtNum(d.value, 0)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Top consumidores */}
        <div className="card p-5">
          <h3 className="font-semibold mb-3">🔝 Top consumidores del hogar</h3>
          <div className="space-y-2.5">
            {consumo.porElemento.slice(0, 5).map((e, i) => {
              const pct = (e.kWhMes / (consumo.kWhMes || 1)) * 100
              return (
                <div key={e.id + i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{e.icono} {e.nombre}</span>
                    <span className="font-semibold">{fmtNum(pct, 0)}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: COLORS[i % COLORS.length] }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Franjas horarias */}
        <div className="card p-5">
          <h3 className="font-semibold mb-2">Consumo por franja horaria (kWh/mes)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={datosFranja}>
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip formatter={(v) => `${fmtNum(v, 1)} kWh/mes`} cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {datosFranja.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 text-center text-xs mt-1">
            {datosFranja.map((d) => (
              <div key={d.name}>
                <span className="font-bold" style={{ color: d.color }}>
                  {Math.round((d.value / totalFranja) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CO2 + comparación media */}
        <div className="card p-5">
          <h3 className="font-semibold mb-3">🌍 Huella de carbono</h3>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-4xl font-black text-slate-800">{fmtNum(consumo.co2KgAnio, 0)}</div>
              <div className="text-xs text-slate-500">kg CO₂ / año</div>
            </div>
            <div className="flex-1 text-sm text-slate-600">
              <p>
                Equivale a lo que absorben <b>{arboles}</b> árboles en un año. Factor: {CO2_KG_POR_KWH} kg
                CO₂/kWh (mix español).
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 p-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-600">Tu hogar vs. media española</span>
              <span className={`font-bold ${vsMedia <= 1 ? 'text-brand-600' : 'text-red-500'}`}>
                {vsMedia <= 1 ? '▼' : '▲'} {Math.round(Math.abs(vsMedia - 1) * 100)}%
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {vsMedia <= 1
                ? '¡Bien! Consumes menos que el hogar medio.'
                : 'Consumes más que el hogar medio. Revisa los consejos de ahorro.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
