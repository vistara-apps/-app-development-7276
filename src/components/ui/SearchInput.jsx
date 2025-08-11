import React, { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { clsx } from 'clsx'

export default function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  className,
  autoFocus = false,
  debounceMs = 300,
  ...props
}) {
  const [localValue, setLocalValue] = useState(value || '')
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    setLocalValue(value || '')
  }, [value])

  const handleInputChange = (e) => {
    const newValue = e.target.value
    setLocalValue(newValue)

    // Clear existing debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    // Set new debounce
    debounceRef.current = setTimeout(() => {
      onChange?.(newValue)
    }, debounceMs)
  }

  const handleClear = () => {
    setLocalValue('')
    onChange?.('')
    onClear?.()
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClear()
    }
  }

  return (
    <div className={clsx('relative', className)}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className={clsx(
            'h-4 w-4 transition-colors',
            isFocused ? 'text-primary' : 'text-gray-400'
          )} />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={localValue}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={clsx(
            'block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md',
            'placeholder-gray-500 text-text-primary',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
            'transition-all duration-200',
            isFocused && 'shadow-md'
          )}
          {...props}
        />
        
        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-text-primary text-gray-400 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
