'use client'

import { useState, useEffect } from 'react'
import { 
  Trash2, 
  Copy, 
  Download, 
  Moon, 
  Sun, 
  Search,
  Plus,
  Check,
  X,
  Type
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Navbar } from '@/components/Navbar'
import { ClampCard } from '@/components/ClampCard'
import { Toast } from '@/components/Toast'
import { EmptyState } from '@/components/EmptyState'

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

export default function Page() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<ClampConfig[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date')
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Developer')
  
  const [formData, setFormData] = useState({
    name: '',
    minSize: 16,
    maxSize: 32,
    minViewport: 320,
    maxViewport: 1920,
    unit: 'px' as const
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [previewViewport, setPreviewViewport] = useState(768)
  
  useEffect(() => {
    const savedItems = localStorage.getItem('clampConfigs')
    const savedDark = localStorage.getItem('darkMode')
    const savedName = localStorage.getItem('userName')
    
    if (savedItems) {
      setItems(JSON.parse(savedItems))
    } else {
      setItems([
        { id: '1', name: 'Hero Title', minSize: 32, maxSize: 72, minViewport: 320, maxViewport: 1920, unit: 'px', createdAt: '2024-03-15T10:30:00Z' },
        { id: '2', name: 'Section Heading', minSize: 24, maxSize: 48, minViewport: 320, maxViewport: 1440, unit: 'px', createdAt: '2024-03-14T16:45:00Z' },
        { id: '3', name: 'Body Text Large', minSize: 16, maxSize: 20, minViewport: 320, maxViewport: 1200, unit: 'px', createdAt: '2024-03-13T09:20:00Z' },
        { id: '4', name: 'Navigation Links', minSize: 14, maxSize: 18, minViewport: 320, maxViewport: 1024, unit: 'px', createdAt: '2024-03-12T14:15:00Z' },
        { id: '5', name: 'Card Title', minSize: 18, maxSize: 28, minViewport: 320, maxViewport: 1280, unit: 'px', createdAt: '2024-03-11T11:00:00Z' },
        { id: '6', name: 'Button Text', minSize: 14, maxSize: 16, minViewport: 320, maxViewport: 768, unit: 'px', createdAt: '2024-03-10T08:30:00Z' },
        { id: '7', name: 'Footer Small', minSize: 12, maxSize: 14, minViewport: 320, maxViewport: 1920, unit: 'px', createdAt: '2024-03-09T17:20:00Z' },
        { id: '8', name: 'Display Heading', minSize: 48, maxSize: 96, minViewport: 320, maxViewport: 2560, unit: 'px', createdAt: '2024-03-08T13:10:00Z' },
        { id: '9', name: 'Article Lead', minSize: 18, maxSize: 24, minViewport: 320, maxViewport: 1024, unit: 'px', createdAt: '2024-03-07T10:45:00Z' },
        { id: '10', name: 'Sidebar Widget', minSize: 13, maxSize: 15, minViewport: 320, maxViewport: 1440, unit: 'px', createdAt: '2024-03-06T15:30:00Z' },
        { id: '11', name: 'Form Labels', minSize: 12, maxSize: 14, minViewport: 320, maxViewport: 768, unit: 'px', createdAt: '2024-03-05T09:15:00Z' },
        { id: '12', name: 'Quote Block', minSize: 20, maxSize: 32, minViewport: 320, maxViewport: 1200, unit: 'px', createdAt: '2024-03-04T16:00:00Z' }
      ])
    }
    
    if (savedDark) setDarkMode(savedDark === 'true')
    if (savedName) setUserName(savedName)
    
    setTimeout(() => setLoading(false), 600)
  }, [])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('clampConfigs', JSON.stringify(items))
    }
  }, [items, loading])
  
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
  }, [darkMode])
  
  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])
  
  const filteredItems = items
    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      return a.name.localeCompare(b.name)
    })
  
  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    setToast({ message: 'Configuration deleted successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }
  
  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = 'Name is required'
    if (formData.minSize >= formData.maxSize) errors.sizes = 'Min size must be less than max size'
    if (formData.minViewport >= formData.maxViewport) errors.viewports = 'Min viewport must be less than max viewport'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    const newItem: ClampConfig = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    
    setItems([newItem, ...items])
    setToast({ message: 'Configuration saved successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
    
    setFormData({
      name: '',
      minSize: 16,
      maxSize: 32,
      minViewport: 320,
      maxViewport: 1920,
      unit: 'px'
    })
  }
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setToast({ message: 'CSS copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }
  
  const exportData = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'All data copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }
  
  const generateClamp = (item: ClampConfig) => {
    const minRem = item.unit === 'rem' ? item.minSize : item.minSize / 16
    const maxRem = item.unit === 'rem' ? item.maxSize : item.maxSize / 16
    const minVw = item.minViewport / 16
    const maxVw = item.maxViewport / 16
    
    const slope = (maxRem - minRem) / (maxVw - minVw)
    const intersection = minRem - slope * minVw
    const preferred = `${intersection.toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw`
    
    return `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`
  }
  
  const calculateCurrentSize = (item: ClampConfig) => {
    const minPx = item.unit === 'px' ? item.minSize : item.minSize * 16
    const maxPx = item.unit === 'px' ? item.maxSize : item.maxSize * 16
    
    if (previewViewport <= item.minViewport) return minPx
    if (previewViewport >= item.maxViewport) return maxPx
    
    const progress = (previewViewport - item.minViewport) / (item.maxViewport - item.minViewport)
    return Math.round(minPx + (maxPx - minPx) * progress)
  }
  
  const totalConfigs = items.length
  const avgMinSize = items.length ? Math.round(items.reduce((acc, i) => acc + i.minSize, 0) / items.length) : 0
  const avgMaxSize = items.length ? Math.round(items.reduce((acc, i) => acc + i.maxSize, 0) / items.length) : 0
  const recentConfigs = items.slice(0, 5)
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFEF0] dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 border-4 border-black"></div>
          <div className="text-black dark:text-white font-bold">Loading...</div>
        </div>
      </div>
    )
  }
  
  return (
    <div className={cn('min-h-screen font-archivo', darkMode ? 'dark' : '')}>
      <div className="min-h-screen bg-[#FFFEF0] dark:bg-gray-900 transition-colors duration-200">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="max-w-6xl mx-auto p-6">
          {activeTab === 'home' && (
            <div className="space-y-8">
              <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                <h1 className="text-2xl font-bold text-black dark:text-white mb-6 uppercase tracking-tight">CSS Clamp Generator</h1>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Configuration Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Hero Heading"
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-[#FF6B6B]"
                      />
                      {formErrors.name && <p className="text-red-500 text-sm mt-1 font-bold">{formErrors.name}</p>}
                    </div>
                    
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Unit</label>
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value as 'px' | 'rem' })}
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      >
                        <option value="px">Pixels (px)</option>
                        <option value="rem">Root EM (rem)</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Min Size ({formData.unit})</label>
                      <input
                        type="number"
                        value={formData.minSize}
                        onChange={(e) => setFormData({ ...formData, minSize: Number(e.target.value) })}
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Max Size ({formData.unit})</label>
                      <input
                        type="number"
                        value={formData.maxSize}
                        onChange={(e) => setFormData({ ...formData, maxSize: Number(e.target.value) })}
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Min Viewport (px)</label>
                      <input
                        type="number"
                        value={formData.minViewport}
                        onChange={(e) => setFormData({ ...formData, minViewport: Number(e.target.value) })}
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Max Viewport (px)</label>
                      <input
                        type="number"
                        value={formData.maxViewport}
                        onChange={(e) => setFormData({ ...formData, maxViewport: Number(e.target.value) })}
                        className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      />
                    </div>
                  </div>
                  
                  {formErrors.sizes && <p className="text-red-500 text-sm font-bold">{formErrors.sizes}</p>}
                  {formErrors.viewports && <p className="text-red-500 text-sm font-bold">{formErrors.viewports}</p>}
                  
                  <div className="border-4 border-black p-6 bg-[#FFFEF0] dark:bg-gray-900">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-bold uppercase text-sm text-black dark:text-white">Live Preview</span>
                      <span className="font-mono text-sm text-black dark:text-white">{previewViewport}px</span>
                    </div>
                    
                    <input
                      type="range"
                      min="320"
                      max="2560"
                      value={previewViewport}
                      onChange={(e) => setPreviewViewport(Number(e.target.value))}
                      className="w-full mb-6 accent-[#FF6B6B]"
                    />
                    
                    <div className="border-2 border-dashed border-black dark:border-gray-600 p-8 flex items-center justify-center overflow-hidden" style={{ width: Math.min(previewViewport / 4, 100) + '%', minWidth: '320px', maxWidth: '100%' }}>
                      <p 
                        className="text-black dark:text-white font-bold text-center"
                        style={{ fontSize: `${calculateCurrentSize({ ...formData, id: 'preview', createdAt: '' })}px` }}
                      >
                        Fluid Typography Preview
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900 text-white p-4 border-4 border-black font-mono text-sm relative group">
                    <code>{`font-size: ${generateClamp({ ...formData, id: 'preview', createdAt: '' })};`}</code>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(`font-size: ${generateClamp({ ...formData, id: 'preview', createdAt: '' })};`)}
                      className="absolute top-2 right-2 p-2 bg-[#FF6B6B] border-2 border-black opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Copy size={16} className="text-black" />
                    </button>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-4 bg-[#FF6B6B] border-4 border-black font-bold uppercase text-black shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus size={20} />
                    Save Configuration
                  </button>
                </form>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-black dark:text-white uppercase">Saved Configurations</h2>
                  
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                      <input
                        type="text"
                        placeholder="Search configs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 h-10 bg-white dark:bg-gray-800 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                      />
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'date' | 'name')}
                      className="px-4 h-10 bg-white dark:bg-gray-800 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                    >
                      <option value="date">Sort by Date</option>
                      <option value="name">Sort by Name</option>
                    </select>
                  </div>
                </div>
                
                {filteredItems.length === 0 ? (
                  <EmptyState onClearSearch={() => setSearchQuery('')} />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map((item) => (
                      <ClampCard 
                        key={item.id} 
                        item={item} 
                        onDelete={handleDelete}
                        onCopy={copyToClipboard}
                        generateClamp={generateClamp}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-black dark:text-white uppercase">Dashboard</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">Total Configs</p>
                  <p className="text-4xl font-bold text-black dark:text-white">{totalConfigs}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">Avg Min Size</p>
                  <p className="text-4xl font-bold text-black dark:text-white">{avgMinSize}px</p>
                </div>
                <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">Avg Max Size</p>
                  <p className="text-4xl font-bold text-black dark:text-white">{avgMaxSize}px</p>
                </div>
                <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">Active Unit</p>
                  <p className="text-4xl font-bold text-black dark:text-white uppercase">{formData.unit}</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6">
                <h3 className="font-bold text-black dark:text-white uppercase mb-4">Recent Activity</h3>
                {recentConfigs.length === 0 ? (
                  <p className="text-gray-600 dark:text-gray-400">No recent activity</p>
                ) : (
                  <div className="space-y-3">
                    {recentConfigs.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b-2 border-gray-100 dark:border-gray-700 last:border-0">
                        <div>
                          <p className="font-bold text-black dark:text-white">{item.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(item.createdAt).toLocaleString()}</p>
                        </div>
                        <span className="px-3 py-1 bg-[#FF6B6B] border-2 border-black text-xs font-bold uppercase text-black">
                          {item.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-black dark:text-white uppercase mb-6">Settings</h2>
              
              <div className="bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FF6B6B] p-6 space-y-6">
                <div>
                  <label className="block font-bold text-sm text-black dark:text-white mb-2 uppercase">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full h-12 px-4 bg-white dark:bg-gray-700 border-2 border-black text-black dark:text-white focus:outline-none focus:border-[#FF6B6B]"
                  />
                </div>
                
                <div className="flex items-center justify-between py-4 border-t-2 border-b-2 border-gray-100 dark:border-gray-700">
                  <div>
                    <p className="font-bold text-black dark:text-white uppercase">Dark Mode</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Toggle between light and dark themes</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-14 h-8 border-2 border-black relative transition-colors',
                      darkMode ? 'bg-[#FF6B6B]' : 'bg-gray-200'
                    )}
                  >
                    <span className={cn(
                      'absolute top-1 w-5 h-5 bg-white border-2 border-black transition-transform flex items-center justify-center',
                      darkMode ? 'left-8' : 'left-1'
                    )}>
                      {darkMode ? <Moon size={12} /> : <Sun size={12} />}
                    </span>
                  </button>
                </div>
                
                <div>
                  <p className="font-bold text-black dark:text-white uppercase mb-2">Data Management</p>
                  <button
                    onClick={exportData}
                    className="w-full py-3 bg-[#FF6B6B] border-4 border-black font-bold uppercase text-black shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                  >
                    <Download size={20} />
                    Export All Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
        
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </div>
  )
}