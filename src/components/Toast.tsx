'use client'

import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-2">
      <div className={cn(
        'bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] px-6 py-4 flex items-center gap-3',
        type === 'error' ? 'border-red-500' : ''
      )}>
        {type === 'success' ? <Check className="text-green-500" size={20} /> : <X className="text-red-500" size={20} />}
        <span className="font-bold text-black dark:text-white">{message}</span>
        <button onClick={onClose} className="ml-2">
          <X size={16} className="text-gray-500 hover:text-black dark:hover:text-white" />
        </button>
      </div>
    </div>
  )
}