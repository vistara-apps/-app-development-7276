import React from 'react'
import { clsx } from 'clsx'

export default function Input({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  className,
  ...props 
}) {
  const Component = type === 'textarea' ? 'textarea' : 'input'
  
  return (
    <Component
      type={type === 'textarea' ? undefined : type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={clsx(
        'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm',
        'placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
        type === 'textarea' && 'resize-none',
        className
      )}
      {...props}
    />
  )
}