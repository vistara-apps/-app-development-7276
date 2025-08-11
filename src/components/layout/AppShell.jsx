import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChefHat, Package, BookOpen, ShoppingCart } from 'lucide-react'

export default function AppShell({ children }) {
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: ChefHat },
    { name: 'Pantry', href: '/pantry', icon: Package },
    { name: 'Recipes', href: '/recipes', icon: BookOpen },
    { name: 'Grocery List', href: '/grocery-list', icon: ShoppingCart },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <ChefHat className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-text-primary">PantryChef AI</h1>
                <p className="text-xs text-text-secondary">Cook smarter with what you have</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-surface border-t fixed bottom-0 left-0 right-0 z-10">
        <div className="flex">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex-1 flex flex-col items-center py-2 px-1 text-xs ${
                  isActive ? 'text-primary' : 'text-text-secondary'
                }`}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8 pb-20 md:pb-8">
        {children}
      </main>
    </div>
  )
}