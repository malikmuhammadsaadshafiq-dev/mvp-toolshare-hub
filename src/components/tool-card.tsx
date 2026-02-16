'use client'

import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tool = {
  id: string
  name: string
  category: string
  replacementValue: number
  depositAmount: number
  ownerName: string
  distance: number
  status: 'available' | 'borrowed' | 'maintenance'
  description: string
  condition: string
}

interface ToolCardProps {
  tool: Tool
  onDelete: (id: string) => void
  onBorrow: (tool: Tool) => void
}

export function ToolCard({ tool, onDelete, onBorrow }: ToolCardProps) {
  return (
    <div className="group bg-white dark:bg-zinc-900 border-b-2 border-black dark:border-white pb-6 transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800">
      <div className="flex justify-between items-start mb-3">
        <span className={cn(
          "text-xs font-medium px-2 py-1 rounded-full",
          tool.status === 'available' ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
        )}>
          {tool.status === 'available' ? 'Available' : 'Borrowed'}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {tool.distance} mi
        </span>
      </div>
      <h3 className="font-serif text-xl font-bold text-black dark:text-white mb-2 leading-tight">{tool.name}</h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">{tool.description}</p>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Deposit</p>
          <p className="text-lg font-bold text-black dark:text-white">${tool.depositAmount}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Value</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">${tool.replacementValue}</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-xs font-medium">
            {tool.ownerName[0]}
          </div>
          <span className="text-xs text-zinc-600 dark:text-zinc-400">{tool.ownerName}</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onDelete(tool.id)}
            className="text-xs text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Delete
          </button>
          {tool.status === 'available' && (
            <button 
              onClick={() => onBorrow(tool)}
              className="px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-xs font-medium rounded hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              Borrow
            </button>
          )}
        </div>
      </div>
    </div>
  )
}