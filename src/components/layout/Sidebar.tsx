import { Link } from "react-router-dom"
import { Menu, Box, Truck, Users, Settings } from "lucide-react"

const sidebarItems = [
  {
    label: "Tableau de bord",
    href: "/admin",
    icon: Menu,
  },
  {
    label: "Produits",
    href: "/admin/products",
    icon: Box,
  },
  {
    label: "Commandes",
    href: "/admin/orders",
    icon: Truck,
  },
  {
    label: "Clients",
    href: "/admin/clients",
    icon: Users,
  },
  {
    label: "Paramètres",
    href: "/admin/settings",
    icon: Settings,
  },
]

export function Sidebar() {
  return (
    <nav className="bg-white border-r border-border-default shadow-sm">
      <div className="p-4">
        <a href="/" className="text-2xl font-bold tracking-tight">
          BOMBAA<span className="text-text-secondary">.</span>
        </a>
        <div className="mt-6 space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary hover:bg-surface-subtle transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}