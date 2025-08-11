import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import PantryPage from './pages/PantryPage'
import RecipePage from './pages/RecipePage'
import GroceryListPage from './pages/GroceryListPage'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pantry" element={<PantryPage />} />
          <Route path="/recipes" element={<RecipePage />} />
          <Route path="/grocery-list" element={<GroceryListPage />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App