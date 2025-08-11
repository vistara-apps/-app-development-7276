import React, { useEffect, useState } from 'react'
import { ShoppingCart, Check, Download } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function GroceryListPage() {
  const { state, dispatch } = useApp()
  const [generatedList, setGeneratedList] = useState([])

  useEffect(() => {
    generateGroceryList()
  }, [state.selectedRecipes, state.pantryItems])

  const generateGroceryList = () => {
    if (state.selectedRecipes.length === 0) {
      setGeneratedList([])
      return
    }

    // Collect all ingredients from selected recipes
    const neededIngredients = {}
    
    state.selectedRecipes.forEach(recipe => {
      if (recipe.ingredients) {
        recipe.ingredients.forEach(ingredient => {
          const ingredientName = typeof ingredient === 'string' ? ingredient : ingredient.name
          if (neededIngredients[ingredientName]) {
            neededIngredients[ingredientName].count += 1
          } else {
            neededIngredients[ingredientName] = {
              name: ingredientName,
              count: 1,
              category: categorizeIngredient(ingredientName),
              checked: false
            }
          }
        })
      }
    })

    // Filter out ingredients already in pantry
    const pantryIngredientNames = state.pantryItems.map(item => 
      item.name.toLowerCase()
    )

    const filteredList = Object.values(neededIngredients).filter(item => 
      !pantryIngredientNames.some(pantryItem => 
        pantryItem.includes(item.name.toLowerCase()) || 
        item.name.toLowerCase().includes(pantryItem)
      )
    )

    // Group by category
    const categorizedList = groupByCategory(filteredList)
    setGeneratedList(categorizedList)
  }

  const categorizeIngredient = (ingredient) => {
    const ingredient_lower = ingredient.toLowerCase()
    
    if (['chicken', 'beef', 'pork', 'fish', 'salmon', 'turkey'].some(meat => ingredient_lower.includes(meat))) {
      return 'Meat & Seafood'
    }
    if (['milk', 'cheese', 'yogurt', 'butter', 'cream'].some(dairy => ingredient_lower.includes(dairy))) {
      return 'Dairy'
    }
    if (['apple', 'banana', 'orange', 'tomato', 'onion', 'carrot', 'potato'].some(produce => ingredient_lower.includes(produce))) {
      return 'Produce'
    }
    if (['bread', 'pasta', 'rice', 'flour', 'cereal'].some(grain => ingredient_lower.includes(grain))) {
      return 'Grains & Bread'
    }
    if (['salt', 'pepper', 'garlic', 'basil', 'oregano'].some(spice => ingredient_lower.includes(spice))) {
      return 'Spices & Seasonings'
    }
    return 'Other'
  }

  const groupByCategory = (items) => {
    const grouped = items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    }, {})

    return Object.entries(grouped).map(([category, items]) => ({
      category,
      items: items.sort((a, b) => a.name.localeCompare(b.name))
    }))
  }

  const toggleItem = (categoryIndex, itemIndex) => {
    const updated = [...generatedList]
    updated[categoryIndex].items[itemIndex].checked = !updated[categoryIndex].items[itemIndex].checked
    setGeneratedList(updated)
  }

  const exportList = () => {
    const allItems = generatedList.flatMap(category => 
      category.items.map(item => `${item.name} ${item.count > 1 ? `(${item.count})` : ''}`)
    )
    
    const listText = generatedList.map(category => 
      `${category.category}:\n${category.items.map(item => 
        `- ${item.name} ${item.count > 1 ? `(${item.count})` : ''}`
      ).join('\n')}`
    ).join('\n\n')

    const blob = new Blob([listText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'grocery-list.txt'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const totalItems = generatedList.reduce((sum, category) => sum + category.items.length, 0)
  const checkedItems = generatedList.reduce((sum, category) => 
    sum + category.items.filter(item => item.checked).length, 0
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary flex items-center">
            <ShoppingCart className="h-8 w-8 mr-3 text-primary" />
            Grocery List
          </h1>
          <p className="text-text-secondary mt-1">
            Generated from your selected recipes
          </p>
        </div>
        {totalItems > 0 && (
          <Button onClick={exportList} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export List
          </Button>
        )}
      </div>

      {/* Progress */}
      {totalItems > 0 && (
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Shopping Progress</p>
              <p className="text-lg font-semibold">
                {checkedItems} of {totalItems} items completed
              </p>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-gray-200"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - checkedItems / totalItems)}`}
                  className="text-accent transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold">
                  {totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Grocery List */}
      <Card variant="elevated">
        {generatedList.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-text-secondary mb-2">
              No grocery list generated yet.
            </p>
            <p className="text-sm text-text-secondary">
              Add some recipes to your meal plan to generate a shopping list.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {generatedList.map((category, categoryIndex) => (
              <div key={category.category}>
                <h3 className="text-lg font-semibold text-text-primary mb-3 pb-2 border-b">
                  {category.category}
                </h3>
                <div className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={`${item.name}-${itemIndex}`}
                      className={`flex items-center space-x-3 p-2 rounded-md cursor-pointer transition-colors ${
                        item.checked ? 'bg-gray-50 opacity-60' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => toggleItem(categoryIndex, itemIndex)}
                    >
                      <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                        item.checked 
                          ? 'bg-accent border-accent text-white' 
                          : 'border-gray-300'
                      }`}>
                        {item.checked && <Check className="h-3 w-3" />}
                      </div>
                      <span className={`flex-1 ${item.checked ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                        {item.name}
                        {item.count > 1 && (
                          <span className="text-text-secondary ml-2">({item.count})</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}