import React, { useState } from 'react'
import { ChefHat, Sparkles, Package, List, Plus } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { generateRecipesByIngredients } from '../services/recipeService'
import Card, { FeatureCard } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Tag from '../components/ui/Tag'
import RecipeCard from '../components/recipes/RecipeCard'
import { SkeletonRecipeCard } from '../components/ui/SkeletonCard'
import { EmptyRecipes } from '../components/ui/EmptyState'

export default function HomePage() {
  const { state, dispatch } = useApp()
  const [suggestions, setSuggestions] = useState([])
  const [newIngredient, setNewIngredient] = useState('')
  const [quickIngredients, setQuickIngredients] = useState([])

  const commonDiets = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Low-Carb', 'Keto']
  const commonCuisines = ['Italian', 'Asian', 'Mexican', 'Mediterranean', 'Indian', 'American']

  const addQuickIngredient = (e) => {
    e.preventDefault()
    if (newIngredient.trim()) {
      setQuickIngredients([...quickIngredients, { name: newIngredient.trim(), quantity: '1' }])
      setNewIngredient('')
    }
  }

  const removeQuickIngredient = (index) => {
    setQuickIngredients(quickIngredients.filter((_, i) => i !== index))
  }

  const handleDietaryPreference = (diet) => {
    const current = state.dietaryPreferences
    const updated = current.includes(diet)
      ? current.filter(d => d !== diet)
      : [...current, diet]
    dispatch({ type: 'SET_DIETARY_PREFERENCES', payload: updated })
  }

  const handleCuisinePreference = (cuisine) => {
    const current = state.cuisinePreferences
    const updated = current.includes(cuisine)
      ? current.filter(c => c !== cuisine)
      : [...current, cuisine]
    dispatch({ type: 'SET_CUISINE_PREFERENCES', payload: updated })
  }

  const generateSuggestions = async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const availableIngredients = [...state.pantryItems, ...quickIngredients]
      if (availableIngredients.length === 0) {
        dispatch({ type: 'SET_ERROR', payload: 'Please add some ingredients first!' })
        return
      }

      const recipes = await generateRecipesByIngredients(availableIngredients, state.dietaryPreferences)
      setSuggestions(recipes)
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate recipes. Please try again.' })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-primary/10 p-4 rounded-full">
            <ChefHat className="h-12 w-12 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Cook Smarter with What You Have
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Transform your available ingredients into delicious meals with AI-powered recipe suggestions
          tailored to your dietary preferences.
        </p>
      </div>

      {/* Quick Start */}
      <Card variant="elevated">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Sparkles className="h-5 w-5 mr-2 text-accent" />
          Quick Recipe Generator
        </h2>
        
        {/* Quick Ingredient Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            What ingredients do you have?
          </label>
          <form onSubmit={addQuickIngredient} className="flex gap-2">
            <Input
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              placeholder="e.g., chicken, rice, tomatoes..."
              className="flex-1"
            />
            <Button type="submit" variant="outline">Add</Button>
          </form>
          
          {quickIngredients.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {quickIngredients.map((ingredient, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-sm cursor-pointer hover:bg-primary/20"
                  onClick={() => removeQuickIngredient(index)}
                >
                  {ingredient.name} ×
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Dietary Preferences */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Dietary Preferences
          </label>
          <div className="flex flex-wrap gap-2">
            {commonDiets.map((diet) => (
              <Tag
                key={diet}
                variant={state.dietaryPreferences.includes(diet) ? 'dietary' : 'default'}
                className="cursor-pointer hover:opacity-80"
                onClick={() => handleDietaryPreference(diet)}
              >
                {diet} {state.dietaryPreferences.includes(diet) && '✓'}
              </Tag>
            ))}
          </div>
        </div>

        {/* Cuisine Preferences */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Cuisine Preferences
          </label>
          <div className="flex flex-wrap gap-2">
            {commonCuisines.map((cuisine) => (
              <Tag
                key={cuisine}
                variant={state.cuisinePreferences.includes(cuisine) ? 'cuisine' : 'default'}
                className="cursor-pointer hover:opacity-80"
                onClick={() => handleCuisinePreference(cuisine)}
              >
                {cuisine} {state.cuisinePreferences.includes(cuisine) && '✓'}
              </Tag>
            ))}
          </div>
        </div>

        <Button 
          onClick={generateSuggestions} 
          loading={state.isLoading}
          className="w-full"
          size="lg"
          leftIcon={<Sparkles className="h-5 w-5" />}
        >
          Get Recipe Suggestions
        </Button>

        {state.error && (
          <p className="mt-4 text-red-600 text-center">{state.error}</p>
        )}
      </Card>

      {/* Recipe Suggestions */}
      {state.isLoading && (
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <ChefHat className="h-6 w-6 mr-2 text-primary" />
            Generating Recipe Suggestions...
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <SkeletonRecipeCard key={i} className="stagger-item" />
            ))}
          </div>
        </div>
      )}
      
      {!state.isLoading && suggestions.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <ChefHat className="h-6 w-6 mr-2 text-primary" />
            Recipe Suggestions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((recipe, index) => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe} 
                variant="detailed" 
                className="stagger-item hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      )}
      
      {!state.isLoading && suggestions.length === 0 && state.pantryItems.length === 0 && (
        <EmptyRecipes 
          onGenerateRecipes={() => {
            // Show message to add ingredients first
            dispatch({ type: 'SET_ERROR', payload: 'Please add some ingredients to your pantry first!' })
          }}
          onGoToPantry={() => window.location.href = '/pantry'}
        />
      )}

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FeatureCard
          icon={Package}
          title="Manage Your Pantry"
          description="Keep track of your ingredients, quantities, and expiration dates to reduce waste."
          action={
            <Button 
              variant="outline" 
              size="sm"
              rightIcon={<Plus className="h-4 w-4" />}
              onClick={() => window.location.href = '/pantry'}
            >
              Go to Pantry
            </Button>
          }
          className="stagger-item"
        />

        <FeatureCard
          icon={List}
          title="Smart Grocery Lists"
          description="Generate organized shopping lists based on your selected recipes and pantry inventory."
          action={
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.location.href = '/grocery-list'}
            >
              View Grocery List
            </Button>
          }
          className="stagger-item"
        />
      </div>
    </div>
  )
}
