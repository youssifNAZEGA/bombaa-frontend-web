import { Card } from "@/components/ui/Card"
import { Truck, Users, Box, Menu } from "lucide-react"
<h2 className="text-xl font-bold text-text-primary mb-4">Tableau de bord</h2>

export interface DashboardStats {
  title: string
  value: string | number
  subtitle?: string
  variant?: "primary" | "secondary" | "success"
  icon: React.ComponentType<{ className?: string }>
}

const stats: DashboardStats[] = [
  {
    title: "Chiffre d'affaires",
    value: "2 456 890",
    subtitle: "XOF",
    variant: "primary",
    icon: Menu,
  },
  {
    title: "Nombre de commandes",
    value: 1248,
    subtitle: "Cette année",
    variant: "primary",
    icon: Truck,
  },
  {
    title: "Clients actifs",
    value: 342,
    subtitle: "Enregistrés",
    variant: "success",
    icon: Users,
  },
  {
    title: "Produits actifs",
    value: 856,
    subtitle: "En stock",
    variant: "success",
    icon: Box,
  },
]

export function DashboardPage() {
  return (
    <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="p-6 border-rounded-md bg-white shadow-sm hover:bg-surface-subtle transition-colors"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: stat.variant === "success" ? "rgba(22, 128, 60, 0.1)" : stat.variant === "primary" ? "rgba(33, 150, 243, 0.1)" : "rgba(17, 17, 17, 0.1)" }}>
              <stat.icon className="w-5 h-5 text-text-secondary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-text-secondary">{stat.title}</h3>
              <p className="text-2xl font-bold text-text-primary">{typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}</p>
              {stat.subtitle && <p className="text-sm text-text-secondary">{stat.subtitle}</p>}
            </div>
          </div>
        </Card>
      ))}
    </section>
  )
}