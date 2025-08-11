import React from 'react'
import { clsx } from 'clsx'

const variants = {
  dietary: 'bg-accent/10 text-accent border-accent/20',
  cuisine: 'bg-primary/10 text-primary border-primary/20',
  default: 'bg-gray-100 text-text-secondary border-gray-200'
}

export default function Tag({ children, variant = 'default', className, ...props }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}