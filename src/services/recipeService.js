import OpenAI from 'openai'

// Get API key from environment variables with fallback
const getApiKey = () => {
  if (typeof window !== 'undefined') {
    return import.meta.env.VITE_OPENAI_API_KEY || 'sk-test-key'
  }
  return process.env.VITE_OPENAI_API_KEY || 'sk-test-key'
}

const openai = new OpenAI({
  apiKey: getApiKey(),
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateRecipesByIngredients(ingredients, dietaryPreferences = []) {
  const ingredientList = ingredients.map(item => item.name).join(', ')
  const dietaryInfo = dietaryPreferences.length > 0 ? ` following ${dietaryPreferences.join(', ')} dietary restrictions` : ''
  
  const prompt = `Given these ingredients: ${ingredientList}, suggest 3 detailed recipes${dietaryInfo}. 
  For each recipe, provide:
  - Recipe title
  - Brief description
  - Cooking time in minutes
  - Number of servings
  - List of all ingredients needed (highlighting which ones the user has)
  - Step-by-step instructions
  - Any dietary tags (vegetarian, vegan, gluten-free, etc.)
  
  Format the response as a JSON array of recipe objects.`

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful cooking assistant. Always respond with valid JSON arrays containing recipe objects.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
    })

    const content = response.choices[0].message.content
    
    try {
      const recipes = JSON.parse(content)
      return recipes.map((recipe, index) => ({
        id: Date.now() + index,
        title: recipe.title || recipe.name || 'Untitled Recipe',
        summary: recipe.description || recipe.summary || '',
        readyInMinutes: recipe.cookingTime || recipe.readyInMinutes || 30,
        servings: recipe.servings || 4,
        ingredients: recipe.ingredients || [],
        instructions: recipe.instructions || recipe.steps || [],
        diets: recipe.diets || recipe.dietaryTags || [],
        image: `https://picsum.photos/400/300?random=${Date.now() + index}`
      }))
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      return generateFallbackRecipes(ingredients)
    }
  } catch (error) {
    console.error('AI recipe generation failed:', error)
    return generateFallbackRecipes(ingredients)
  }
}

function generateFallbackRecipes(ingredients) {
  const ingredientList = ingredients.map(item => item.name)
  
  return [
    {
      id: Date.now() + 1,
      title: `Quick ${ingredientList[0] || 'Ingredient'} Stir Fry`,
      summary: `A simple and delicious stir fry using ${ingredientList.slice(0, 3).join(', ')}.`,
      readyInMinutes: 20,
      servings: 4,
      ingredients: ingredientList,
      instructions: [
        'Heat oil in a large pan or wok',
        'Add ingredients and stir fry for 5-7 minutes',
        'Season with salt, pepper, and your favorite spices',
        'Serve hot'
      ],
      diets: ['Quick & Easy'],
      image: `https://picsum.photos/400/300?random=${Date.now() + 1}`
    },
    {
      id: Date.now() + 2,
      title: `${ingredientList[0] || 'Simple'} Soup`,
      summary: `A warming soup perfect for using up your available ingredients.`,
      readyInMinutes: 35,
      servings: 6,
      ingredients: ingredientList,
      instructions: [
        'Sauté aromatics in a large pot',
        'Add remaining ingredients and broth',
        'Simmer for 20-25 minutes',
        'Season to taste and serve'
      ],
      diets: ['Comfort Food'],
      image: `https://picsum.photos/400/300?random=${Date.now() + 2}`
    }
  ]
}

export async function searchRecipes(query, dietary = []) {
  // Fallback search functionality
  const sampleRecipes = [
    {
      id: Date.now() + 100,
      title: `${query} Delight`,
      summary: `A delicious recipe featuring ${query} as the main ingredient.`,
      readyInMinutes: 25,
      servings: 4,
      ingredients: [query, 'Salt', 'Pepper', 'Oil'],
      instructions: ['Prepare ingredients', 'Cook according to preference', 'Serve hot'],
      diets: dietary,
      image: `https://picsum.photos/400/300?random=${Date.now() + 100}`
    }
  ]
  
  return sampleRecipes
}