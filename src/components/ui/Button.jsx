import React from 'react'
import { clsx } from 'clsx'
import LoadingSpinner from './LoadingSpinner'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90 active:bg-primary/80 shadow-sm hover:shadow-md',
  secondary: 'bg-gray-200 text-text-primary hover:bg-gray-300 active:bg-gray-400 shadow-sm hover:shadow-md',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white active:bg-primary/90 shadow-sm hover:shadow-md',
  ghost: 'text-text-primary hover:bg-gray-100 active:bg-gray-200',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm hover:shadow-md'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm h-8',
  md: 'px-4 py-2 text-base h-10',
  lg: 'px-6 py-3 text-lg h-12'
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  disabled,
  loading = false,
  leftIcon,
  rightIcon,
  ...props 
}) {
  const isDisabled = disabled || loading

  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-md font-medium',
        'transition-all duration-200 ease-in-out',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
        'transform hover:scale-[1.02] active:scale-[0.98]',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <LoadingSpinner 
          size="sm" 
          className="mr-2" 
        />
      )}
      {!loading && leftIcon && (
        <span className="mr-2 flex items-center">
          {leftIcon}
        </span>
      )}
      <span className={loading ? 'opacity-70' : ''}>
        {children}
      </span>
      {!loading && rightIcon && (
        <span className="ml-2 flex items-center">
          {rightIcon}
        </span>
      )}
    </button>
  )
}
