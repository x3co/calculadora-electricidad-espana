import { AnimatePresence, motion } from 'framer-motion'
import HomeItem from './HomeItem.jsx'

// Lista de elementos añadidos al hogar + control de potencia contratada.
export default function HomeList({ items, onChange, onRemove, onClear, potencia, setPotencia, bonoSocial, setBonoSocial }) {
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span>🏠</span> Tu hogar
          <span className="chip bg-brand-100 text-brand-700">{items.length}</span>
        </h2>
        {items.length > 0 && (
          <button onClick={onClear} className="text-xs text-slate-400 hover:text-red-500">
            Vaciar
          </button>
        )}
      </div>

      {/* Ajustes de contrato */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Potencia contratada</span>
            <span className="font-bold text-slate-700">{potencia.toFixed(1)} kW</span>
          </div>
          <input
            type="range"
            min="2.3"
            max="15"
            step="0.1"
            value={potencia}
            onChange={(e) => setPotencia(Number(e.target.value))}
            className="w-full mt-2"
          />
        </div>
        <label className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={bonoSocial}
            onChange={(e) => setBonoSocial(e.target.checked)}
            className="w-5 h-5 accent-brand-600"
          />
          <div>
            <div className="text-sm font-semibold text-slate-700">Bono social</div>
            <div className="text-[11px] text-slate-500">Aplica descuento en tarifas elegibles</div>
          </div>
        </label>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center text-slate-400">
          <div className="text-4xl mb-2">🔌</div>
          <p className="text-sm">Tu hogar está vacío. Añade electrodomésticos desde el catálogo.</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <HomeItem
                key={item.uid}
                item={item}
                onChange={(nuevo) => onChange(item.uid, nuevo)}
                onRemove={() => onRemove(item.uid)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
