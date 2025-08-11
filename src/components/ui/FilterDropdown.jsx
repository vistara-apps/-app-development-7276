import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, Filter } from 'lucide-react'
import { clsx } from 'clsx'

export default function FilterDropdown({
  options = [],
  value = [],
  onChange,
  placeholder = "Filter...",
  multiple = true,
  className,
  ...props
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleOptionClick = (optionValue) => {
    if (multiple) {
      const newValue = value.includes(optionValue)
        ? value.filter(v => v !== optionValue)
        : [...value, optionValue]
      onChange?.(newValue)
    } else {
      onChange?.(optionValue)
      setIsOpen(false)
    }
  }

  const getDisplayText = () => {
    if (!value || value.length === 0) return placeholder
    
    if (multiple) {
      if (value.length === 1) {
        const option = options.find(opt => opt.value === value[0])
        return option?.label || value[0]
      }
      return `${value.length} selected`
    } else {
      const option = options.find(opt => opt.value === value)
      return option?.label || value
    }
  }

  const hasActiveFilters = value && (Array.isArray(value) ? value.length > 0 : value)

  return (
    <div className={clsx('relative', className)} ref={dropdownRef} {...props}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          'inline-flex items-center justify-between w-full px-3 py-2 text-sm',
          'border border-gray-300 rounded-md bg-white',
          'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
          'transition-all duration-200',
          hasActiveFilters && 'border-primary bg-primary/5',
          isOpen && 'ring-2 ring-primary border-primary'
        )}
      >
        <div className="flex items-center space-x-2">
          <Filter className={clsx(
            'h-4 w-4',
            hasActiveFilters ? 'text-primary' : 'text-gray-400'
          )} />
          <span className={clsx(
            hasActiveFilters ? 'text-primary font-medium' : 'text-text-secondary'
          )}>
            {getDisplayText()}
          </span>
        </div>
        <ChevronDown className={clsx(
          'h-4 w-4 text-gray-400 transition-transform',
          isOpen && 'transform rotate-180'
        )} />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {options.length === 0 ? (
            <div className="px-3 py-2 text-sm text-text-secondary">
              No options available
            </div>
          ) : (
            options.map((option) => {
              const isSelected = multiple 
                ? value.includes(option.value)
                : value === option.value

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleOptionClick(option.value)}
                  className={clsx(
                    'w-full text-left px-3 py-2 text-sm hover:bg-gray-100',
                    'flex items-center justify-between transition-colors',
                    isSelected && 'bg-primary/10 text-primary'
                  )}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              )
            })
          )}
          
          {multiple && value.length > 0 && (
            <>
              <div className="border-t border-gray-200"></div>
              <button
                type="button"
                onClick={() => onChange?.([])}
                className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                Clear all filters
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
