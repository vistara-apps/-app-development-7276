import React from 'react'
import { clsx } from 'clsx'
import Button from './Button'

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  actionLabel,
  secondaryAction,
  secondaryActionLabel,
  className,
  ...props
}) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center text-center py-12 px-6',
        className
      )}
      {...props}
    >
      {Icon && (
        <div className="mb-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Icon className="h-8 w-8 text-gray-400" />
          </div>
        </div>
      )}
      
      {title && (
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {title}
        </h3>
      )}
      
      {description && (
        <p className="text-text-secondary max-w-md mb-6">
          {description}
        </p>
      )}
      
      <div className="flex flex-col sm:flex-row gap-3">
        {action && actionLabel && (
          <Button onClick={action} size="md">
            {actionLabel}
          </Button>
        )}
        
        {secondaryAction && secondaryActionLabel && (
          <Button 
            onClick={secondaryAction} 
            variant="outline" 
            size="md"
          >
            {secondaryActionLabel}
          </Button>
        )}
      </div>
    </div>
  )
}

// Preset empty states for common scenarios
export function EmptyPantry({ onAddItem }) {
  return (
    <EmptyState
      icon={({ className }) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M9 9h.01M15 9h.01M9 15h.01M15 15h.01" />
        </svg>
      )}
      title="Your pantry is empty"
      description="Start by adding ingredients you have at home. This will help us suggest recipes you can make right now."
      action={onAddItem}
      actionLabel="Add Your First Ingredient"
    />
  )
}

export function EmptyRecipes({ onGenerateRecipes, onGoToPantry }) {
  return (
    <EmptyState
      icon={({ className }) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )}
      title="No recipes yet"
      description="Generate personalized recipe suggestions based on your available ingredients and dietary preferences."
      action={onGenerateRecipes}
      actionLabel="Generate Recipes"
      secondaryAction={onGoToPantry}
      secondaryActionLabel="Add Ingredients First"
    />
  )
}

export function EmptyGroceryList({ onAddRecipe, onGoToRecipes }) {
  return (
    <EmptyState
      icon={({ className }) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )}
      title="Your grocery list is empty"
      description="Select recipes you want to cook, and we'll automatically generate a smart grocery list with only the ingredients you need."
      action={onGoToRecipes}
      actionLabel="Browse Recipes"
      secondaryAction={onAddRecipe}
      secondaryActionLabel="Add Items Manually"
    />
  )
}
