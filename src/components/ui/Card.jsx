import React from 'react'
import { clsx } from 'clsx'

const variants = {
  default: 'bg-surface border border-gray-200',
  elevated: 'bg-surface shadow-card border-0'
}

export default function Card({ children, variant = 'default', className, ...props }) {
  return (
    <div
      className={clsx(
        'rounded-lg p-6',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}