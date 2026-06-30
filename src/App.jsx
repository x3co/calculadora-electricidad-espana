import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SponsorBanner from './components/SponsorBanner.jsx'
import Catalogo from './components/builder/Catalogo.jsx'
import HomeList from './components/builder/HomeList.jsx'
import Medidor from './components/builder/Medidor.jsx'
import Resultados from './components/results/Resultados.jsx'
import Comparador from './components/comparator/Comparador.jsx'
import Gamificacion from './components/gamification/Gamificacion.jsx'
import SponsorSidebar from './components/sponsors/SponsorSidebar.jsx'
import { consumoTotal, rankingTarifas } from './utils/calculos.js'
import { CATALOGO } from './data/catalogo.js'
import tarifasData from './data/tarifas.json'
import sponsors from './data/sponsors.json'

let UID = 1
const nuevoUid = () => `i${UID++}`

function itemDesdePreset(preset) {
  return {
    uid: nuevoUid(),
    catalogId: preset.id,
    nombre: preset.nombre,
    icono: preset.icono,
    potencia: preset.potencia,
    horasDia: preset.horasDia,
    diasSemana: preset.diasSemana,
    unidades: 1,
    distribucion: { ...preset.distribucion },
  }
}

// Hogar de ejemplo para arrancar con datos visibles.
const HOGAR_EJEMPLO = ['nevera', 'lavadora', 'lavavajillas', 'tv', 'led', 'vitroceramica', 'termo']

export default function App() {
  const [items, setItems] = useState(() =>
    HOGAR_EJEMPLO.map((id) => itemDesdePreset(CATALOGO.find((c) => c.id === id))),
  )
  const [potencia, setPotencia] = useState(4.6)
  const [bonoSocial, setBonoSocial] = useState(false)
  const [seleccionId, setSeleccionId] = useState(null)

  const addItem = (preset) => setItems((prev) => [...prev, itemDesdePreset(preset)])
  const updateItem = (uid, nuevo) =>
    setItems((prev) => prev.map((i) => (i.uid === uid ? nuevo : i)))
  const removeItem = (uid) => setItems((prev) => prev.filter((i) => i.uid !== uid))
  const clear = () => setItems([])

  const consumo = useMemo(() => consumoTotal(items), [items])
  const ranking = useMemo(
    () =>
      rankingTarifas(tarifasData.comercializadoras, consumo, {
        potenciaContratada: potencia,
        bonoSocial,
      }),
    [consumo, potencia, bonoSocial],
  )
  const mejorTarifa = ranking[0]

  return (
    <div className="min-h-screen">
      <SponsorBanner banner={sponsors.banner} />
      <Header consumo={consumo} mejorTarifa={mejorTarifa} />

      <main className="max-w-6xl mx-auto px-4 -mt-6 pb-16 space-y-10">
        {/* 1 + 2. Constructor de hogar y diferenciación horaria */}
        <section className="space-y-4">
          <SectionTitle n="1" titulo="Construye tu hogar" sub="Añade electrodomésticos y ajusta su uso y franja horaria" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            <div className="lg:col-span-2 space-y-4">
              <Catalogo onAdd={addItem} />
              <HomeList
                items={items}
                onChange={updateItem}
                onRemove={removeItem}
                onClear={clear}
                potencia={potencia}
                setPotencia={setPotencia}
                bonoSocial={bonoSocial}
                setBonoSocial={setBonoSocial}
              />
            </div>
            <div className="lg:sticky lg:top-4 space-y-4">
              <Medidor consumo={consumo} />
              <SponsorSidebar sponsors={sponsors.sidebar} />
            </div>
          </div>
        </section>

        {/* 3. Resultados de consumo */}
        {items.length > 0 && <Resultados consumo={consumo} />}

        {/* 4 + 5. Comparador y patrocinadores */}
        {items.length > 0 && (
          <Comparador ranking={ranking} seleccionId={seleccionId} setSeleccionId={setSeleccionId} />
        )}

        {/* Gamificación */}
        {items.length > 0 && <Gamificacion consumo={consumo} items={items} ranking={ranking} />}
      </main>

      <Footer />
    </div>
  )
}

function SectionTitle({ n, titulo, sub }) {
  return (
    <div className="flex items-center gap-3 px-1">
      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-600 text-white font-black shrink-0">
        {n}
      </span>
      <div>
        <h2 className="text-xl font-bold leading-tight">{titulo}</h2>
        <p className="text-sm text-slate-500">{sub}</p>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-500 space-y-2">
        <p className="font-semibold text-slate-700">⚡ Calculadora de Consumo y Tarifas Eléctricas · España</p>
        <p>
          Herramienta orientativa con fines informativos. Los precios de las tarifas son aproximados
          y deben actualizarse periódicamente. No comercializamos energía. El contenido marcado como
          «Patrocinado» o «Publicidad» corresponde a espacios promocionales.
        </p>
        <p className="text-xs text-slate-400">
          Datos editables en <code className="bg-slate-100 px-1 rounded">src/data/tarifas.json</code> y{' '}
          <code className="bg-slate-100 px-1 rounded">src/data/sponsors.json</code>.
        </p>
      </div>
    </footer>
  )
}
