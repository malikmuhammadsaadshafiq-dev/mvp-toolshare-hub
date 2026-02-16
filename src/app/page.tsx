'use client'

import { useState, useEffect } from 'react'
import { Search, Plus, Settings, LayoutDashboard, Home, X, Check, MapPin, Moon, Sun, Download, Shield } from 'lucide-react'
import { askAI } from '@/lib/ai'
import { cn } from '@/lib/utils'
import { ToolCard } from '@/components/tool-card'
import { BorrowModal } from '@/components/borrow-modal'
import { AddToolModal } from '@/components/add-tool-modal'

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

type BorrowRequest = {
  id: string
  toolId: string
  toolName: string
  requesterName: string
  idVerified: boolean
  pickupTime: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

export default function ToolShareHub() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [tools, setTools] = useState<Tool[]>([])
  const [requests, setRequests] = useState<BorrowRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('distance')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [maxDistance, setMaxDistance] = useState(2)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showBorrowModal, setShowBorrowModal] = useState(false)
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Johnson')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    setTimeout(() => {
      const initialTools: Tool[] = [
        {
          id: '1',
          name: 'DeWalt 20V Max Cordless Drill',
          category: 'Power Tools',
          replacementValue: 179,
          depositAmount: 45,
          ownerName: 'Sarah Chen',
          distance: 0.3,
          status: 'available',
          description: 'Professional-grade drill with 2 batteries and charger. Perfect for home renovation projects and furniture assembly.',
          condition: 'Like New'
        },
        {
          id: '2',
          name: 'Bosch Self-Leveling Laser Level',
          category: 'Power Tools',
          replacementValue: 349,
          depositAmount: 87,
          ownerName: 'Mike Ross',
          distance: 0.5,
          status: 'available',
          description: '360-degree horizontal and vertical line projection with remote control. Ideal for tiling and picture hanging.',
          condition: 'Excellent'
        },
        {
          id: '3',
          name: 'Makita 7-1/4" Circular Saw',
          category: 'Power Tools',
          replacementValue: 219,
          depositAmount: 55,
          ownerName: 'Emma Wilson',
          distance: 0.2,
          status: 'borrowed',
          description: 'Lightweight magnesium construction with electric brake. Includes blade and rip fence.',
          condition: 'Good'
        },
        {
          id: '4',
          name: 'Milwaukee M18 Impact Driver',
          category: 'Power Tools',
          replacementValue: 159,
          depositAmount: 40,
          ownerName: 'James Park',
          distance: 0.8,
          status: 'available',
          description: 'Compact brushless motor delivering 1,800 in-lbs of torque. Great for automotive work and deck building.',
          condition: 'Excellent'
        },
        {
          id: '5',
          name: 'Ridgid 14-Gallon Wet/Dry Vacuum',
          category: 'Cleaning',
          replacementValue: 89,
          depositAmount: 22,
          ownerName: 'Lisa Thompson',
          distance: 0.4,
          status: 'available',
          description: 'Heavy-duty suction for workshop cleanup and water removal. Includes multiple attachments and HEPA filter.',
          condition: 'Good'
        },
        {
          id: '6',
          name: 'Stihl BG 56 Leaf Blower',
          category: 'Garden',
          replacementValue: 229,
          depositAmount: 57,
          ownerName: 'David Kim',
          distance: 0.6,
          status: 'available',
          description: 'Gas-powered handheld blower with anti-vibration system. Perfect for fall cleanup and gutter clearing.',
          condition: 'Like New'
        },
        {
          id: '7',
          name: 'Husqvarna 16" Chainsaw',
          category: 'Garden',
          replacementValue: 399,
          depositAmount: 100,
          ownerName: 'Rachel Green',
          distance: 1.2,
          status: 'available',
          description: 'X-Torq engine for lower fuel consumption and emissions. Sharp chain, ready for firewood cutting or storm cleanup.',
          condition: 'Excellent'
        },
        {
          id: '8',
          name: 'Dyson V15 Detect Vacuum',
          category: 'Cleaning',
          replacementValue: 549,
          depositAmount: 137,
          ownerName: 'Tom Bradley',
          distance: 0.3,
          status: 'borrowed',
          description: 'Laser illumination reveals microscopic dust. 60-minute runtime with LCD screen showing particle count.',
          condition: 'Like New'
        },
        {
          id: '9',
          name: 'Simpson MegaShot Pressure Washer',
          category: 'Cleaning',
          replacementValue: 449,
          depositAmount: 112,
          ownerName: 'Amanda Foster',
          distance: 0.9,
          status: 'available',
          description: '3000 PSI gas pressure washer with Honda engine. Includes 5 quick-connect nozzles for decks, driveways, and siding.',
          condition: 'Good'
        },
        {
          id: '10',
          name: 'QEP Wet Tile Saw',
          category: 'Flooring',
          replacementValue: 299,
          depositAmount: 75,
          ownerName: 'Chris Martinez',
          distance: 0.7,
          status: 'available',
          description: '10-inch blade with water recirculation system. Cuts ceramic, porcelain, and stone tiles up to 2 inches thick.',
          condition: 'Excellent'
        },
        {
          id: '11',
          name: 'Clarke American Drum Sander',
          category: 'Flooring',
          replacementValue: 899,
          depositAmount: 225,
          ownerName: 'Jennifer Lee',
          distance: 1.5,
          status: 'available',
          description: 'Professional floor sander for hardwood refinishing. Variable speed control and dust bag included.',
          condition: 'Good'
        },
        {
          id: '12',
          name: 'Graco Ultra handheld sprayer',
          category: 'Painting',
          replacementValue: 189,
          depositAmount: 47,
          ownerName: 'Robert Chen',
          distance: 0.4,
          status: 'available',
          description: 'Cordless HVLP sprayer for cabinets, furniture, and trim. Adjustable spray pattern and flow control.',
          condition: 'Like New'
        }
      ]
      setTools(initialTools)
      setLoading(false)
    }, 800)
    
    const saved = localStorage.getItem('toolshare_tools')
    const savedRequests = localStorage.getItem('toolshare_requests')
    const savedSettings = localStorage.getItem('toolshare_settings')
    if (saved) {
      try { setTools(JSON.parse(saved)) } catch (e) {}
    }
    if (savedRequests) {
      try { setRequests(JSON.parse(savedRequests)) } catch (e) {}
    }
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings)
        setDarkMode(settings.darkMode || false)
        setUserName(settings.userName || 'Alex Johnson')
      } catch (e) {}
    }
  }, [])

  useEffect(() => {
    if (!loading) localStorage.setItem('toolshare_tools', JSON.stringify(tools))
  }, [tools, loading])
  
  useEffect(() => {
    localStorage.setItem('toolshare_requests', JSON.stringify(requests))
  }, [requests])
  
  useEffect(() => {
    localStorage.setItem('toolshare_settings', JSON.stringify({ darkMode, userName }))
  }, [darkMode, userName])

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || tool.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || tool.status === statusFilter
    const matchesDistance = tool.distance <= maxDistance
    return matchesSearch && matchesCategory && matchesStatus && matchesDistance
  }).sort((a, b) => {
    if (sortBy === 'distance') return a.distance - b.distance
    if (sortBy === 'price') return a.depositAmount - b.depositAmount
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    return 0
  })

  const handleDeleteTool = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setTools(tools.filter(t => t.id !== id))
      setDeletingId(null)
      showToast('Tool listing removed', 'success')
    }, 300)
  }

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleAddTool = (formData: { name: string; category: string; replacementValue: string; description: string; condition: string }) => {
    setIsSubmitting(true)
    const replacement = Number(formData.replacementValue)
    const deposit = Math.round(replacement * 0.25)
    
    const tool: Tool = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      replacementValue: replacement,
      depositAmount: deposit,
      ownerName: userName,
      distance: 0.1 + Math.random() * 0.5,
      status: 'available',
      description: formData.description,
      condition: formData.condition
    }
    
    setTools([...tools, tool])
    setShowAddModal(false)
    setIsSubmitting(false)
    showToast('Tool listed successfully', 'success')
  }

  const handleBorrowSubmit = async (formData: { requesterName: string; idNumber: string; pickupTime: string }) => {
    if (!selectedTool) return
    setIsSubmitting(true)
    
    try {
      const verificationResult = await askAI(
        `Verify ID ${formData.idNumber} for user ${formData.requesterName}. Respond with only "VERIFIED" or "REJECTED".`,
        "You are a secure ID verification system. Check if the ID format is valid (4+ characters) and respond with VERIFIED or REJECTED only."
      )
      
      const isVerified = verificationResult.includes("VERIFIED")
      
      const request: BorrowRequest = {
        id: Date.now().toString(),
        toolId: selectedTool.id,
        toolName: selectedTool.name,
        requesterName: formData.requesterName,
        idVerified: isVerified,
        pickupTime: formData.pickupTime,
        status: 'pending',
        createdAt: new Date().toISOString()
      }
      
      setRequests([...requests, request])
      setShowBorrowModal(false)
      showToast(isVerified ? 'Request submitted and ID verified' : 'Request submitted (ID pending review)', 'success')
    } catch (error) {
      showToast('Verification failed, but request saved', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const openBorrowModal = (tool: Tool) => {
    setSelectedTool(tool)
    setShowBorrowModal(true)
  }

  const stats = {
    totalTools: tools.length,
    availableTools: tools.filter(t => t.status === 'available').length,
    borrowedTools: tools.filter(t => t.status === 'borrowed').length,
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    totalDeposits: tools.reduce((sum, t) => sum + t.depositAmount, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-32 bg-zinc-100 dark:bg-zinc-900 rounded animate-pulse" />
          <div className="h-32 bg-zinc-100 dark:bg-zinc-900 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen bg-white dark:bg-zinc-950 transition-colors", darkMode && "dark")}>
      <nav className="sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold tracking-tight text-black dark:text-white">ToolShare Hub</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setActiveTab('home')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'home' ? "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              )}
            >
              <Home className="w-4 h-4 inline mr-2" />
              Home
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'dashboard' ? "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              )}
            >
              <LayoutDashboard className="w-4 h-4 inline mr-2" />
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'settings' ? "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              )}
            >
              <Settings className="w-4 h-4 inline mr-2" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="border-b-2 border-black dark:border-white pb-8 mb-8">
              <h1 className="font-serif text-5xl md:text-7xl font-black tracking-tight text-black dark:text-white mb-4" style={{ lineHeight: 0.95 }}>
                Neighborhood<br />Equipment Lending
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Borrow expensive tools you rarely need. Lend yours to earn trust and help neighbors. 
                Automated deposit calculations keep everyone protected.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g., drill, vacuum, saw..."
                    className="w-full h-9 pl-9 pr-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Category</label>
                <select 
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-9 px-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  <option value="Power Tools">Power Tools</option>
                  <option value="Garden">Garden</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Flooring">Flooring</option>
                  <option value="Painting">Painting</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Status</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 px-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="available">Available</option>
                  <option value="borrowed">Borrowed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Distance</label>
                <select 
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="h-9 px-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none"
                >
                  <option value={0.5}>Within 0.5 mi</option>
                  <option value={1}>Within 1 mi</option>
                  <option value={2}>Within 2 mi</option>
                  <option value={5}>Within 5 mi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Sort</label>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 px-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none"
                >
                  <option value="distance">Nearest</option>
                  <option value="price">Lowest Deposit</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
              <button 
                onClick={() => setShowAddModal(true)}
                className="h-9 px-4 bg-black dark:bg-white text-white dark:text-black text-sm font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                List Tool
              </button>
            </div>

            {filteredTools.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
                  <Search className="w-6 h-6 text-zinc-400" />
                </div>
                <h3 className="text-lg font-medium text-black dark:text-white mb-1">No tools found</h3>
                <p className="text-zinc-500 dark:text-zinc-400 mb-4">Try adjusting your filters or search query</p>
                <button 
                  onClick={() => {setSearchQuery(''); setCategoryFilter('all'); setStatusFilter('all')}}
                  className="text-sm font-medium text-black dark:text-white underline underline-offset-4"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                  <div key={tool.id} className={cn("transition-all duration-300", deletingId === tool.id && "opacity-0 scale-95")}>
                    <ToolCard 
                      tool={tool} 
                      onDelete={handleDeleteTool}
                      onBorrow={openBorrowModal}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="border-b-2 border-black dark:border-white pb-6">
              <h2 className="font-serif text-4xl font-bold text-black dark:text-white mb-2">Dashboard</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Overview of your lending activity and community impact</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-zinc-50 dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Total Tools</p>
                <p className="text-3xl font-bold text-black dark:text-white">{stats.totalTools}</p>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Available</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.availableTools}</p>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Borrowed</p>
                <p className="text-3xl font-bold text-zinc-600 dark:text-zinc-400">{stats.borrowedTools}</p>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{stats.pendingRequests}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="font-serif text-xl font-bold text-black dark:text-white mb-4">Recent Activity</h3>
                {requests.length === 0 ? (
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">No borrow requests yet</p>
                ) : (
                  <div className="space-y-3">
                    {requests.slice(-5).reverse().map((req) => (
                      <div key={req.id} className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-black dark:text-white">{req.toolName}</p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">Requested by {req.requesterName}</p>
                        </div>
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full",
                          req.status === 'pending' ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" :
                          req.status === 'approved' ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" :
                          "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                        )}>
                          {req.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="font-serif text-xl font-bold text-black dark:text-white mb-4">Deposit Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">Total Value Protected</span>
                    <span className="text-lg font-bold text-black dark:text-white">${stats.totalDeposits}</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-2">
                    <div className="bg-black dark:bg-white h-2 rounded-full transition-all duration-500" style={{ width: `${stats.totalTools > 0 ? (stats.availableTools / stats.totalTools) * 100 : 0}%` }} />
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {Math.round(stats.totalTools > 0 ? (stats.availableTools / stats.totalTools) * 100 : 0)}% of tools currently available for lending
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-8">
            <div className="border-b-2 border-black dark:border-white pb-6">
              <h2 className="font-serif text-4xl font-bold text-black dark:text-white mb-2">Settings</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Manage your profile and preferences</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="font-serif text-lg font-bold text-black dark:text-white mb-4">Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 uppercase tracking-wider">Display Name</label>
                    <input 
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full h-9 px-3 text-sm bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-md focus:border-black dark:focus:border-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="font-serif text-lg font-bold text-black dark:text-white mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="w-5 h-5 text-zinc-600 dark:text-zinc-400" /> : <Sun className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />}
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">Dark Mode</span>
                  </div>
                  <button 
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      "w-11 h-6 rounded-full transition-colors relative",
                      darkMode ? "bg-black dark:bg-white" : "bg-zinc-200 dark:bg-zinc-700"
                    )}
                  >
                    <span className={cn(
                      "absolute top-1 left-1 w-4 h-4 rounded-full bg-white dark:bg-black transition-transform",
                      darkMode ? "translate-x-5" : "translate-x-0"
                    )} />
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="font-serif text-lg font-bold text-black dark:text-white mb-4">Data</h3>
                <button 
                  onClick={() => {
                    const data = JSON.stringify({ tools, requests, settings: { userName, darkMode } }, null, 2)
                    navigator.clipboard.writeText(data)
                    showToast('Data copied to clipboard', 'success')
                  }}
                  className="flex items-center gap-2 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <AddToolModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        onSubmit={handleAddTool}
        isSubmitting={isSubmitting}
      />

      <BorrowModal 
        tool={selectedTool}
        isOpen={showBorrowModal}
        onClose={() => setShowBorrowModal(false)}
        onSubmit={handleBorrowSubmit}
        isSubmitting={isSubmitting}
      />

      {toast && (
        <div className={cn(
          "fixed bottom-4 right-4 px-4 py-3 rounded-md shadow-lg border transition-all duration-300",
          toast.type === 'success' ? "bg-white dark:bg-zinc-900 border-green-200 dark:border-green-800" : "bg-white dark:bg-zinc-900 border-red-200 dark:border-red-800"
        )}>
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <Check className="w-4 h-4 text-green-600" /> : <X className="w-4 h-4 text-red-600" />}
            <span className="text-sm font-medium text-black dark:text-white">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}