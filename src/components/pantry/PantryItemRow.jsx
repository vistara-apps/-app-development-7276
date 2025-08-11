import React, { useState } from 'react'
import { Edit2, Trash2, Save, X } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { clsx } from 'clsx'

export default function PantryItemRow({ item }) {
  const { dispatch } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editValues, setEditValues] = useState({
    name: item.name,
    quantity: item.quantity,
    expirationDate: item.expirationDate || ''
  })

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_PANTRY_ITEM',
      payload: {
        id: item.id,
        updates: editValues
      }
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValues({
      name: item.name,
      quantity: item.quantity,
      expirationDate: item.expirationDate || ''
    })
    setIsEditing(false)
  }

  const handleDelete = () => {
    dispatch({
      type: 'REMOVE_PANTRY_ITEM',
      payload: item.id
    })
  }

  const isExpired = item.expirationDate && new Date(item.expirationDate) < new Date()
  const isExpiringSoon = item.expirationDate && 
    new Date(item.expirationDate) < new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)

  return (
    <div className={clsx(
      'flex items-center justify-between p-4 border rounded-lg',
      isExpired ? 'bg-red-50 border-red-200' : isExpiringSoon ? 'bg-yellow-50 border-yellow-200' : 'bg-surface border-gray-200'
    )}>
      {isEditing ? (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            value={editValues.name}
            onChange={(e) => setEditValues(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Ingredient name"
          />
          <Input
            value={editValues.quantity}
            onChange={(e) => setEditValues(prev => ({ ...prev, quantity: e.target.value }))}
            placeholder="Quantity"
          />
          <Input
            type="date"
            value={editValues.expirationDate}
            onChange={(e) => setEditValues(prev => ({ ...prev, expirationDate: e.target.value }))}
          />
        </div>
      ) : (
        <div className="flex-1">
          <div className="flex items-center space-x-4">
            <div>
              <h3 className="font-medium text-text-primary">{item.name}</h3>
              <p className="text-sm text-text-secondary">
                Quantity: {item.quantity}
                {item.expirationDate && (
                  <span className={clsx(
                    'ml-2',
                    isExpired ? 'text-red-600' : isExpiringSoon ? 'text-yellow-600' : 'text-text-secondary'
                  )}>
                    • Expires: {new Date(item.expirationDate).toLocaleDateString()}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center space-x-2">
        {isEditing ? (
          <>
            <Button size="sm" onClick={handleSave}>
              <Save className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="sm" onClick={handleCancel}>
              <X className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="sm" onClick={handleDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}