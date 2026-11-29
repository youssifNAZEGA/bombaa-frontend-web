import { Outlet } from "react-router-dom"
import { Menu, Box, Truck } from "lucide-react"

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 bg-white border-r border-border-default shadow-sm">
          <nav className="p-4">
            <a href="/" className="text-2xl font-bold tracking-tight">
              BOMBAA<span className="text-text-secondary">.</span>
            </a>
            <div className="mt-6 space-y-2">
              <a href="/admin" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary hover:bg-surface-subtle transition-colors">
                <Menu className="w-5 h-5" />
                <span>Tableau de bord</span>
              </a>
              <a href="/admin/products" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary hover:bg-surface-subtle transition-colors">
                <Box className="w-5 h-5" />
                <span>Produits</span>
              </a>
              <a href="/admin/orders" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary hover:bg-surface-subtle transition-colors">
                <Truck className="w-5 h-5" />
                <span>Commandes</span>
              </a>
            </div>
          </nav>
        </aside>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto">
          <header className="flex items-center justify-between border-b border-border-default px-6 py-4 bg-surface-default">
            <div className="flex items-center gap-3">
              <a href="/" className="text-2xl font-bold tracking-tight">
                BOMBAA<span className="text-text-secondary">.</span>
              </a>
              <span className="text-sm text-text-secondary">Tableau de bord</span>
            </div>
            <button aria-label="Menu" className="lg:hidden p-2 rounded-md hover:bg-surface-subtle transition">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </header>

          <main className="px-6 py-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}