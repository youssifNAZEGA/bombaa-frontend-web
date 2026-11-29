import { Card } from "@/components/ui/Card"
<h2 className="text-xl font-bold text-text-primary mb-4">Tableau de bord</h2>

export interface DashboardStats {
  title: string
  value: string | number
  subtitle?: string
  variant?: "primary" | "secondary" | "success"
}

const stats: DashboardStats[] = [
  {
    title: "Chiffre d'affaires",
    value: "2456890",
    subtitle: "XOF",
    variant: "primary",
  },
  {
    title: "Nombre de commandes",
    value: 1248,
    subtitle: "Cette année",
    variant: "primary",
  },
  {
    title: "Clients actifs",
    value: 342,
    subtitle: "Enregistrés",
    variant: "success",
  },
  {
    title: "Produits actifs",
    value: 856,
    subtitle: "En stock",
    variant: "success",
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
            <div className="w-10 h-10 rounded-md flex items-center justify-center" style={{ background: stat.variant === "success" ? "rgba(22, 128, 60, 0.1)" : stat.variant === "primary" ? "rgba(33, 150, 243, 0.1)" : "rgba(17, 17, 17, 0.1)" }}>
              {/* Icon placeholder */}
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