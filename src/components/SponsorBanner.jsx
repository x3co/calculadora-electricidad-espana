import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

// Banner superior "Patrocinado por". Configurable desde sponsors.json.
export default function SponsorBanner({ banner }) {
  const [visible, setVisible] = useState(true)
  if (!banner?.activo || !visible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="w-full"
        style={{ background: banner.color }}
      >
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-3 text-white text-sm">
          <span className="chip bg-white/25 text-white !text-[10px] uppercase tracking-wider">
            {banner.etiqueta || 'Patrocinado'}
          </span>
          <span className="text-xl">{banner.logo}</span>
          <span className="font-semibold hidden sm:inline">{banner.patrocinador}</span>
          <span className="opacity-90 truncate">{banner.mensaje}</span>
          <a
            href={banner.enlace}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="ml-auto shrink-0 rounded-full bg-white/95 text-slate-900 font-bold px-3 py-1 text-xs hover:bg-white"
          >
            Ver oferta
          </a>
          <button
            onClick={() => setVisible(false)}
            className="shrink-0 text-white/80 hover:text-white"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
