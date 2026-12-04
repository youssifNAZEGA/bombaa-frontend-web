import { useState } from "react"
import { Card } from "@/components/ui/Card"
import { Truck, Users, Box, Menu } from "lucide-react"
import { ChartFilter } from "@/features/admin/components/ChartFilter"
import { SalesChart } from "@/features/admin/components/SalesChart"
import { RecentOrders } from "@/features/admin/components/RecentOrders"
import { RecentActivities } from "@/features/admin/components/RecentActivities"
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

// Données de démonstration centralisées pour le graphique
// Format: labels (jours/mois), chiffre d'affaires, nombre de commandes
const demoData = {
  week: {
    labels: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
    revenue: [120000, 98000, 150000, 135000, 110000, 210000, 185000],
    orders: [24, 18, 32, 28, 22, 42, 38],
  },
  month: {
    labels: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
    revenue: [850000, 920000, 780000, 1050000, 980000, 1150000, 1080000, 1200000, 950000, 1100000, 1020000, 1300000],
    orders: [150, 165, 140, 180, 170, 195, 182, 210, 158, 190, 168, 230],
  },
  year: {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    revenue: [3200000, 3500000, 3100000, 3800000],
    orders: [600, 650, 580, 720],
  },
}

export function DashboardPage() {
  const [period, setPeriod] = useState<"week" | "month" | "year">("month")

  return (
    <section>
      {/* Filtre de période */}
      <ChartFilter
        onPeriodChange={(p) => setPeriod(p)}
        activePeriod={period}
      />

      {/* Cartes statistiques */}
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

      {/* Section analyse des ventes */}
      <div className="mt-8 rounded-md bg-white shadow-sm overflow-hidden">
        <h3 className="text-font-medium text-text-primary px-4 py-3 border-b border-border-default">
          Analyse des ventes
        </h3>
        <SalesChart
          data={demoData[period as keyof typeof demoData]}
          width={800}
          height={400}
        />
      </div>

      {/* Section commandes récentes */}
      <RecentOrders />

      {/* Section activités récentes */}
      <RecentActivities />
    </section>
  )
}