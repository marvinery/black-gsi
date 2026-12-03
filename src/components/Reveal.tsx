import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
}

// Anima o bloco ao entrar na tela (subindo ou descendo) de forma leve pra não travar no celular
export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 14,
}: RevealProps) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const dist = isMobile ? Math.min(distance, 10) : distance
  const effectiveDir = isMobile && (direction === 'left' || direction === 'right') ? 'up' : direction

  const offset =
    effectiveDir === 'up'
      ? { y: dist, x: 0 }
      : effectiveDir === 'down'
        ? { y: -dist, x: 0 }
        : effectiveDir === 'left'
          ? { x: dist, y: 0 }
          : effectiveDir === 'right'
            ? { x: -dist, y: 0 }
            : { x: 0, y: 0 }

  return (
    <motion.div
      initial={{ opacity: 0.01, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{
        duration: isMobile ? 0.24 : 0.38,
        delay: isMobile ? Math.min(delay, 0.04) : Math.min(delay, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
