import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  pantryItems: [],
  selectedRecipes: [],
  groceryList: [],
  dietaryPreferences: [],
  cuisinePreferences: [],
  allergies: [],
  isLoading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'ADD_PANTRY_ITEM':
      return { 
        ...state, 
        pantryItems: [...state.pantryItems, { ...action.payload, id: Date.now() }]
      }
    case 'REMOVE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.id !== action.payload)
      }
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        )
      }
    case 'SET_DIETARY_PREFERENCES':
      return { ...state, dietaryPreferences: action.payload }
    case 'SET_CUISINE_PREFERENCES':
      return { ...state, cuisinePreferences: action.payload }
    case 'SET_ALLERGIES':
      return { ...state, allergies: action.payload }
    case 'ADD_SELECTED_RECIPE':
      return {
        ...state,
        selectedRecipes: [...state.selectedRecipes, action.payload]
      }
    case 'REMOVE_SELECTED_RECIPE':
      return {
        ...state,
        selectedRecipes: state.selectedRecipes.filter(recipe => recipe.id !== action.payload)
      }
    case 'SET_GROCERY_LIST':
      return { ...state, groceryList: action.payload }
    case 'UPDATE_GROCERY_ITEM':
      return {
        ...state,
        groceryList: state.groceryList.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}