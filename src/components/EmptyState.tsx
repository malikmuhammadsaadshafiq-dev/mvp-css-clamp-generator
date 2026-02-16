'use client'

import { Search } from 'lucide-react'

interface EmptyStateProps {
  onClearSearch: () => void
}

export function EmptyState({ onClearSearch }: EmptyStateProps) {
  return (
    <div className="bg-white dark:bg-gray-800 border-4 border-black border-dashed p-12 text-center">
      <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 border-2 border-black mx-auto mb-4 flex items-center justify-center">
        <span className="text-2xl">📐</span>
      </div>
      <p className="text-black dark:text-white font-bold mb-2">No configurations found</p>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Create your first clamp configuration above or adjust your search</p>
      <button
        onClick={onClearSearch}
        className="px-4 py-2 bg-[#FF6B6B] border-2 border-black font-bold uppercase text-sm text-black shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
      >
        Clear Search
      </button>
    </div>
  )
}