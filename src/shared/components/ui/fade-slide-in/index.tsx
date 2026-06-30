import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'motion/react'

interface FadeSlideInProps extends HTMLMotionProps<'div'> {
  children: ReactNode
}

export function FadeSlideIn({ children, className = '', ...rest }: FadeSlideInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
