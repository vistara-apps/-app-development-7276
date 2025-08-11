import React from 'react'
import { AlertTriangle, Trash2, Check, X } from 'lucide-react'
import { clsx } from 'clsx'
import Button from './Button'

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  type = "default",
  loading = false,
  className,
  ...props
}) {
  if (!isOpen) return null

  const typeConfig = {
    default: {
      icon: Check,
      iconClassName: 'text-primary',
      confirmVariant: 'primary'
    },
    danger: {
      icon: Trash2,
      iconClassName: 'text-red-500',
      confirmVariant: 'danger'
    },
    warning: {
      icon: AlertTriangle,
      iconClassName: 'text-yellow-500',
      confirmVariant: 'primary'
    }
  }

  const config = typeConfig[type]
  const Icon = config.icon

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose?.()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleBackdropClick}
      />
      
      {/* Dialog */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className={clsx(
            'relative bg-white rounded-lg shadow-xl max-w-md w-full',
            'transform transition-all duration-200 ease-out',
            'animate-in fade-in-0 zoom-in-95',
            className
          )}
          {...props}
        >
          <div className="p-6">
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-gray-100">
              <Icon className={clsx('w-6 h-6', config.iconClassName)} />
            </div>
            
            {/* Content */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {title}
              </h3>
              <p className="text-text-secondary mb-6">
                {message}
              </p>
            </div>
            
            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-center gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={loading}
                className="sm:w-auto w-full"
              >
                {cancelLabel}
              </Button>
              <Button
                variant={config.confirmVariant}
                onClick={onConfirm}
                loading={loading}
                className="sm:w-auto w-full"
              >
                {confirmLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Specialized confirm dialogs
export function DeleteConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  loading,
  ...props
}) {
  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      type="danger"
      title="Delete Item"
      message={`Are you sure you want to delete ${itemName ? `"${itemName}"` : 'this item'}? This action cannot be undone.`}
      confirmLabel="Delete"
      cancelLabel="Cancel"
      loading={loading}
      {...props}
    />
  )
}

export function ClearAllConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  itemCount,
  loading,
  ...props
}) {
  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      type="warning"
      title="Clear All Items"
      message={`Are you sure you want to clear all ${itemCount} items? This action cannot be undone.`}
      confirmLabel="Clear All"
      cancelLabel="Cancel"
      loading={loading}
      {...props}
    />
  )
}
