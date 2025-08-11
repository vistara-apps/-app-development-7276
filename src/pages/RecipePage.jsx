import React, { useState } from 'react'
import { Search, BookOpen, Trash2 } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { searchRecipes } from '../services/recipeService'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import RecipeCard from '../components/recipes/RecipeCard'

export default function RecipePage() {
  const { state, dispatch } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsSearching(true)
    try {
      const results = await searchRecipes(searchQuery, state.dietaryPreferences)
      setSearchResults(results)
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Search failed. Please try again.' })
    } finally {
      setIsSearching(false)
    }
  }

  const removeFromMealPlan = (recipeId) => {
    dispatch({
      type: 'REMOVE_SELECTED_RECIPE',
      payload: recipeId
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary flex items-center">
          <BookOpen className="h-8 w-8 mr-3 text-primary" />
          Recipe Collection
        </h1>
        <p className="text-text-secondary mt-1">
          Search for recipes and manage your meal plan
        </p>
      </div>

      {/* Search */}
      <Card variant="elevated">
        <h2 className="text-lg font-semibold mb-4">Search Recipes</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for recipes, ingredients, or cuisines..."
            className="flex-1"
          />
          <Button type="submit" disabled={isSearching}>
            <Search className="h-4 w-4 mr-2" />
            {isSearching ? 'Searching...' : 'Search'}
          </Button>
        </form>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Search Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} variant="detailed" />
            ))}
          </div>
        </div>
      )}

      {/* Selected Recipes */}
      <Card variant="elevated">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            My Meal Plan ({state.selectedRecipes.length})
          </h2>
          {state.selectedRecipes.length > 0 && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => dispatch({ type: 'SET_GROCERY_LIST', payload: [] })}
            >
              Generate Grocery List
            </Button>
          )}
        </div>
        
        {state.selectedRecipes.length === 0 ? (
          <div className="text-center py-8">
            <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-text-secondary">
              No recipes in your meal plan yet. Add some recipes to get started!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {state.selectedRecipes.map((recipe) => (
              <div key={recipe.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-text-primary">{recipe.title}</h3>
                  <p className="text-sm text-text-secondary">
                    {recipe.readyInMinutes} min • {recipe.servings} servings
                  </p>
                </div>
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => removeFromMealPlan(recipe.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}