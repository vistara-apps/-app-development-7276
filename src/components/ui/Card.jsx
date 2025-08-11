import React from 'react'
import { clsx } from 'clsx'

const variants = {
  default: 'bg-surface border border-gray-200 hover:border-gray-300 hover:shadow-sm',
  elevated: 'bg-surface shadow-card border-0 hover:shadow-lg',
  interactive: 'bg-surface border border-gray-200 hover:border-primary hover:shadow-md cursor-pointer transition-all duration-200',
  gradient: 'bg-gradient-to-br from-surface to-gray-50 border border-gray-200 hover:shadow-md',
  feature: 'bg-surface border-2 border-primary/20 hover:border-primary/40 hover:shadow-lg'
}

const sizes = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8'
}

export default function Card({ 
  children, 
  variant = 'default', 
  size = 'md',
  className, 
  onClick,
  ...props 
}) {
  const isInteractive = onClick || variant === 'interactive'
  
  return (
    <div
      className={clsx(
        'rounded-lg transition-all duration-200 ease-in-out',
        variants[variant],
        sizes[size],
        isInteractive && 'transform hover:scale-[1.02] active:scale-[0.98]',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

// Specialized card components
export function FeatureCard({ icon: Icon, title, description, action, className, ...props }) {
  return (
    <Card variant="feature" className={clsx('group', className)} {...props}>
      <div className="flex items-start space-x-4">
        {Icon && (
          <div className="flex-shrink-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-text-secondary mb-4 leading-relaxed">
            {description}
          </p>
          {action}
        </div>
      </div>
    </Card>
  )
}

export function StatsCard({ value, label, trend, icon: Icon, className, ...props }) {
  return (
    <Card variant="elevated" className={clsx('text-center', className)} {...props}>
      {Icon && (
        <div className="flex justify-center mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
      )}
      <div className="text-2xl font-bold text-text-primary mb-1">{value}</div>
      <div className="text-sm text-text-secondary">{label}</div>
      {trend && (
        <div className={clsx(
          'text-xs mt-2 font-medium',
          trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-text-secondary'
        )}>
          {trend > 0 ? '↗' : trend < 0 ? '↘' : '→'} {Math.abs(trend)}%
        </div>
      )}
    </Card>
  )
}
