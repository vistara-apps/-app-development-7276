import React, { useState } from 'react'
import { Plus, Package, AlertTriangle } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import PantryItemRow from '../components/pantry/PantryItemRow'

export default function PantryPage() {
  const { state, dispatch } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: '',
    expirationDate: ''
  })

  const handleAddItem = (e) => {
    e.preventDefault()
    if (newItem.name.trim() && newItem.quantity.trim()) {
      dispatch({
        type: 'ADD_PANTRY_ITEM',
        payload: {
          ...newItem,
          name: newItem.name.trim(),
          quantity: newItem.quantity.trim(),
          addedDate: new Date().toISOString().split('T')[0]
        }
      })
      setNewItem({ name: '', quantity: '', expirationDate: '' })
      setShowAddForm(false)
    }
  }

  const expiredItems = state.pantryItems.filter(item => 
    item.expirationDate && new Date(item.expirationDate) < new Date()
  )

  const expiringSoonItems = state.pantryItems.filter(item =>
    item.expirationDate && 
    new Date(item.expirationDate) >= new Date() &&
    new Date(item.expirationDate) < new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary flex items-center">
            <Package className="h-8 w-8 mr-3 text-primary" />
            My Pantry
          </h1>
          <p className="text-text-secondary mt-1">
            Manage your ingredient inventory and track expiration dates
          </p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Alerts */}
      {(expiredItems.length > 0 || expiringSoonItems.length > 0) && (
        <div className="space-y-4">
          {expiredItems.length > 0 && (
            <Card className="border-red-200 bg-red-50">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-red-800">Expired Items</h3>
                  <p className="text-red-700 text-sm">
                    You have {expiredItems.length} expired item(s) that should be checked or discarded.
                  </p>
                </div>
              </div>
            </Card>
          )}
          
          {expiringSoonItems.length > 0 && (
            <Card className="border-yellow-200 bg-yellow-50">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-yellow-800">Expiring Soon</h3>
                  <p className="text-yellow-700 text-sm">
                    {expiringSoonItems.length} item(s) will expire within 3 days. Consider using them soon!
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Add Item Form */}
      {showAddForm && (
        <Card variant="elevated">
          <h2 className="text-lg font-semibold mb-4">Add New Item</h2>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Ingredient Name *
                </label>
                <Input
                  value={newItem.name}
                  onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Chicken breast"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Quantity *
                </label>
                <Input
                  value={newItem.quantity}
                  onChange={(e) => setNewItem(prev => ({ ...prev, quantity: e.target.value }))}
                  placeholder="e.g., 2 lbs, 1 cup"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Expiration Date
                </label>
                <Input
                  type="date"
                  value={newItem.expirationDate}
                  onChange={(e) => setNewItem(prev => ({ ...prev, expirationDate: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <Button type="submit">Add Item</Button>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Pantry Items */}
      <Card variant="elevated">
        <h2 className="text-lg font-semibold mb-4">
          Pantry Items ({state.pantryItems.length})
        </h2>
        
        {state.pantryItems.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-text-secondary">
              Your pantry is empty. Start by adding some ingredients!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {state.pantryItems.map((item) => (
              <PantryItemRow key={item.id} item={item} />
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}