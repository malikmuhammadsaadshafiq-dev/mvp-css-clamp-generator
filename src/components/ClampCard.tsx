'use client'

import { Trash2, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ClampConfig {
  id: string
  name: string
  minSize: number
  maxSize: number
  minViewport: number
  maxViewport: number
  unit: 'px' | 'rem'
  createdAt: string
}

interface ClampCardProps {
  item: ClampConfig
  onDelete: (id: string) => void
  onCopy: (css: string) => void
  generateClamp: (item: ClampConfig) => string
}

export function ClampCard({ item, onDelete, onCopy, generateClamp }: ClampCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-4 group">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-black dark:text-white uppercase truncate pr-2">{item.name}</h3>
        <button
          onClick={() => onDelete(item.id)}
          className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 border-2 border-transparent hover:border-red-500 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Size:</span>
          <span className="font-mono text-black dark:text-white">{item.minSize}{item.unit} → {item.maxSize}{item.unit}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Viewport:</span>
          <span className="font-mono text-black dark:text-white">{item.minViewport}px → {item.maxViewport}px</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Created:</span>
          <span className="text-black dark:text-white">{new Date(item.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      <div className="bg-gray-900 text-white p-2 border-2 border-black font-mono text-xs mb-3 overflow-x-auto">
        <code>{generateClamp(item)}</code>
      </div>
      
      <button
        onClick={() => onCopy(`font-size: ${generateClamp(item)};`)}
        className="w-full py-2 bg-white dark:bg-gray-700 border-2 border-black font-bold uppercase text-xs text-black dark:text-white hover:bg-[#FF6B6B] hover:text-black transition-colors flex items-center justify-center gap-2"
      >
        <Copy size={14} />
        Copy CSS
      </button>
    </div>
  )
}