// Logo "marca" generado a partir del color e inicial de la comercializadora.
// Evita depender de imágenes externas; sustituible por <img> real si se desea.
export default function Logo({ nombre, color, size = 40 }) {
  const inicial = (nombre || '?').trim().charAt(0).toUpperCase()
  return (
    <div
      className="flex items-center justify-center rounded-xl font-extrabold text-white shadow-sm shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color}, ${shade(color, -18)})`,
        fontSize: size * 0.45,
      }}
      aria-hidden
    >
      {inicial}
    </div>
  )
}

function shade(hex, percent) {
  const h = hex.replace('#', '')
  const num = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  let r = (num >> 16) + percent
  let g = ((num >> 8) & 0x00ff) + percent
  let b = (num & 0x0000ff) + percent
  r = Math.max(0, Math.min(255, r))
  g = Math.max(0, Math.min(255, g))
  b = Math.max(0, Math.min(255, b))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
