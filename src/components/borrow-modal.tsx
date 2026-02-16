'use client'

import { useState } from 'react'
import { X, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tool = {
  id: string
  name: string
  depositAmount: number
}

interface BorrowModalProps {
  tool: Tool | null
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { requesterName: string; idNumber: string; pickupTime: string }) => void
  isSubmitting: boolean
}

export function BorrowModal({ tool, isOpen, onClose, onSubmit, isSubmitting }: BorrowModalProps) {
  const [formData, setFormData] = useState({ requesterName: '', idNumber: '', pickupTime: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen || !tool) return null

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!formData.requesterName.trim()) errs.requesterName = 'Your name is required'
    if (!formData.idNumber.trim()) errs.idNumber = 'ID number is required for verification'
    if (!formData.pickupTime) errs.pickupTime = 'Please select a pickup time'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit(formData)
    setFormData({ requesterName: '', idNumber: '', pickupTime: '' })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-md rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-lg">
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800">
          <h3 className="font-serif text-lg font-bold text-black dark:text-white">Borrow Request</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-black dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="bg-zinc-50 dark:bg-zinc-800 p-3 rounded-md mb-4">
            <p className="text-sm font-medium text-black dark:text-white">{tool.name}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Refundable deposit: ${tool.depositAmount}</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Your Full Name</label>
            <input 
              type="text"
              value={formData.requesterName}
              onChange={(e) => setFormData({...formData, requesterName: e.target.value})}
              placeholder="e.g., John Smith"
              className={cn(
                "w-full h-9 px-3 text-sm bg-transparent border rounded-md focus:outline-none transition-colors",
                errors.requesterName ? "border-red-500" : "border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white"
              )}
            />
            {errors.requesterName && <p className="text-xs text-red-500 mt-1">{errors.requesterName}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">ID Verification Number</label>
            <input 
              type="text"
              value={formData.idNumber}
              onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
              placeholder="Last 4 of Driver's License or ID"
              className={cn(
                "w-full h-9 px-3 text-sm bg-transparent border rounded-md focus:outline-none transition-colors",
                errors.idNumber ? "border-red-500" : "border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white"
              )}
            />
            {errors.idNumber && <p className="text-xs text-red-500 mt-1">{errors.idNumber}</p>}
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
              <Shield className="w-3 h-3" />
              Verified securely for community safety
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Preferred Pickup Time</label>
            <input 
              type="datetime-local"
              value={formData.pickupTime}
              onChange={(e) => setFormData({...formData, pickupTime: e.target.value})}
              className={cn(
                "w-full h-9 px-3 text-sm bg-transparent border rounded-md focus:outline-none transition-colors",
                errors.pickupTime ? "border-red-500" : "border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white"
              )}
            />
            {errors.pickupTime && <p className="text-xs text-red-500 mt-1">{errors.pickupTime}</p>}
          </div>
          <div className="flex gap-3 pt-2">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 h-9 border border-zinc-300 dark:border-zinc-700 rounded-md text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-9 bg-black dark:bg-white text-white dark:text-black rounded-md text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Verifying...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}