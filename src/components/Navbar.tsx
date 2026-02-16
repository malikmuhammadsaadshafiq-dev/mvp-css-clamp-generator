'use client'

import { Home, LayoutDashboard, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavbarProps {
  activeTab: 'home' | 'dashboard' | 'settings'
  setActiveTab: (tab: 'home' | 'dashboard' | 'settings') => void
}

export function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b-4 border-black shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#FF6B6B]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B6B] border-2 border-black flex items-center justify-center font-bold text-black">
            C
          </div>
          <span className="font-bold text-xl text-black dark:text-white tracking-tight">CLAMP</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('home')}
            className={cn(
              'px-4 py-2 font-bold uppercase text-sm border-2 border-black transition-all',
              activeTab === 'home' 
                ? 'bg-[#FF6B6B] text-black shadow-[2px_2px_0_0_#000] translate-x-[2px] translate-y-[2px]' 
                : 'bg-white dark:bg-gray-700 text-black dark:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]'
            )}
          >
            <span className="flex items-center gap-2">
              <Home size={16} />
              Home
            </span>
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              'px-4 py-2 font-bold uppercase text-sm border-2 border-black transition-all',
              activeTab === 'dashboard' 
                ? 'bg-[#FF6B6B] text-black shadow-[2px_2px_0_0_#000] translate-x-[2px] translate-y-[2px]' 
                : 'bg-white dark:bg-gray-700 text-black dark:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]'
            )}
          >
            <span className="flex items-center gap-2">
              <LayoutDashboard size={16} />
              Dashboard
            </span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={cn(
              'px-4 py-2 font-bold uppercase text-sm border-2 border-black transition-all',
              activeTab === 'settings' 
                ? 'bg-[#FF6B6B] text-black shadow-[2px_2px_0_0_#000] translate-x-[2px] translate-y-[2px]' 
                : 'bg-white dark:bg-gray-700 text-black dark:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]'
            )}
          >
            <span className="flex items-center gap-2">
              <Settings size={16} />
              Settings
            </span>
          </button>
        </div>
      </div>
    </nav>
  )
}