import { Users, Package, CheckCircle, XCircle, Box } from "lucide-react"

type ActivityEvent =
  | "new_order"
  | "new_client"
  | "payment_confirmed"
  | "shipped"
  | "product_added"
  | "delivered"
  | "payment_failed"

const activityLabels: Record<ActivityEvent, string> = {
  new_order: "Nouvelle commande enregistrée",
  new_client: "Nouveau client inscrit",
  payment_confirmed: "Paiement confirmé",
  shipped: "Commande expédiée",
  product_added: "Produit ajouté au catalogue",
  delivered: "Commande livrée",
  payment_failed: "Paiement échoué",
}

const activityDescriptions: Record<ActivityEvent, string> = {
  new_order: "Une nouvelle commande a été passée par un client",
  new_client: "Un nouveau client s'est inscrit sur la boutique",
  payment_confirmed: "Le paiement d'une commande a été validé",
  shipped: "La commande a été prise en charge par le transporteur",
  product_added: "Un nouveau produit a été ajouté au catalogue",
  delivered: "La commande a été livrée au client",
  payment_failed: "Le paiement d'une commande a échoué",
}

const eventConfig = {
  new_order: { Icon: Users, color: "text-text-primary" },
  new_client: { Icon: Users, color: "text-text-secondary" },
  payment_confirmed: { Icon: CheckCircle, color: "text-text-primary" },
  shipped: { Icon: Package, color: "text-text-secondary" },
  product_added: { Icon: Box, color: "text-text-primary" },
  delivered: { Icon: CheckCircle, color: "text-text-primary" },
  payment_failed: { Icon: XCircle, color: "text-text-secondary" },
} as const

const demoActivities = [
  {
    id: "1",
    event: "delivered" as ActivityEvent,
    date: "21 févr. 2024",
    reference: "BOM-20240101-001",
  },
  {
    id: "2",
    event: "new_order" as ActivityEvent,
    date: "20 févr. 2024",
    reference: "BOM-20240120-015",
  },
  {
    id: "3",
    event: "payment_confirmed" as ActivityEvent,
    date: "19 févr. 2024",
  },
  {
    id: "4",
    event: "shipped" as ActivityEvent,
    date: "18 févr. 2024",
    reference: "BOM-20240118-042",
  },
  {
    id: "5",
    event: "product_added" as ActivityEvent,
    date: "17 févr. 2024",
  },
  {
    id: "6",
    event: "new_client" as ActivityEvent,
    date: "16 févr. 2024",
  },
  {
    id: "7",
    event: "payment_failed" as ActivityEvent,
    date: "15 févr. 2024",
    reference: "BOM-20240115-088",
  },
]

export function RecentActivities() {
  return (
    <div className="mt-8 rounded-md bg-white shadow-sm overflow-hidden">
      <h3 className="text-font-medium text-text-primary px-4 py-3 border-b border-border-default">
        Activités récentes
      </h3>
      <p className="text-sm text-text-secondary px-4 py-2">
        Les derniers événements sur la plateforme BOMBAA
      </p>
      <div className="space-y-3 px-4 pb-4">
        {demoActivities.map((activity) => {
          const config = eventConfig[activity.event]
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 border-b border-border-default last:border-0 py-3"
            >
              <config.Icon className={config.color + " w-5 h-5 flex-shrink-0"} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-sm text-text-secondary mb-1">
                  <span>{activityLabels[activity.event]}</span>
                  <span className="text-xs text-text-disabled">il y a peu</span>
                </div>
                <p className="text-xs text-text-disabled">{activityDescriptions[activity.event]}</p>
                {activity.reference && (
                  <p className="text-xs font-medium text-text-primary mt-1">
                    Réf: {activity.reference}
                  </p>
                )}
              </div>
              <span className="text-xs font-medium">{new Date(activity.date).toLocaleDateString()}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
