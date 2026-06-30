import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

// Contador animado: interpola suavemente al cambiar `value`.
export default function AnimatedNumber({ value, decimals = 0, suffix = '', prefix = '' }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) =>
    new Intl.NumberFormat('es-ES', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(v),
  )

  useEffect(() => {
    const controls = animate(mv, value || 0, { duration: 0.7, ease: 'easeOut' })
    return controls.stop
  }, [value, mv])

  return (
    <span className="tabular-nums">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}
