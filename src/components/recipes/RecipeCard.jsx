import React from 'react'
import { Clock, Users, Plus } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Tag from '../ui/Tag'

export default function RecipeCard({ recipe, variant = 'compact' }) {
  const { dispatch } = useApp()

  const handleAddToMealPlan = () => {
    dispatch({
      type: 'ADD_SELECTED_RECIPE',
      payload: recipe
    })
  }

  return (
    <Card variant="elevated" className="h-full flex flex-col">
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-48 object-cover rounded-t-lg -mt-6 -mx-6 mb-4"
        />
      )}
      
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-text-primary mb-2">{recipe.title}</h3>
        
        {variant === 'detailed' && recipe.summary && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-3">
            {recipe.summary.replace(/<[^>]*>/g, '')}
          </p>
        )}

        <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
          {recipe.readyInMinutes && (
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.readyInMinutes} min</span>
            </div>
          )}
          {recipe.servings && (
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{recipe.servings} servings</span>
            </div>
          )}
        </div>

        {recipe.diets && recipe.diets.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {recipe.diets.slice(0, 3).map((diet) => (
              <Tag key={diet} variant="dietary">
                {diet}
              </Tag>
            ))}
          </div>
        )}
      </div>

      <Button onClick={handleAddToMealPlan} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add to Meal Plan
      </Button>
    </Card>
  )
}