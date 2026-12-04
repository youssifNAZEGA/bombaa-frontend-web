import { Badge } from "@/components/ui/Badge"

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"

export interface RecentOrder {
  id: string
  reference: string
  clientName: string
  date: string
  amount: number
  status: OrderStatus
}

const statusLabels: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  processing: "En cours",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
}

const demoOrders: RecentOrder[] = [
  {
    id: "1",
    reference: "BOM-20240101-001",
    clientName: "M. Diomande",
    date: "21 févr. 2024",
    amount: 45000,
    status: "delivered",
  },
  {
    id: "2",
    reference: "BOM-20240102-015",
    clientName: "Mme Sakaly",
    date: "18 févr. 2024",
    amount: 89500,
    status: "shipped",
  },
  {
    id: "3",
    reference: "BOM-20240103-042",
    clientName: "M. Konaté",
    date: "15 févr. 2024",
    amount: 23700,
    status: "pending",
  },
  {
    id: "4",
    reference: "BOM-20240104-088",
    clientName: "Mme Bamba",
    date: "12 févr. 2024",
    amount: 125000,
    status: "confirmed",
  },
  {
    id: "5",
    reference: "BOM-20240105-123",
    clientName: "M. Fofana",
    date: "10 févr. 2024",
    amount: 67800,
    status: "processing",
  },
]

export function RecentOrders() {
  return (
    <div className="mt-8 rounded-md bg-white shadow-sm overflow-hidden">
      <h3 className="text-font-medium text-text-primary px-4 py-3 border-b border-border-default">
        Commandes récentes
      </h3>
      <p className="text-sm text-text-secondary px-4 py-2">
        Dernières commandes de la boutique
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-full table-fixed">
          <thead>
            <tr className="border-b border-border-default">
              <th className="text-left text-xs font-medium text-text-secondary p-4 column-reference">
                Référence
              </th>
              <th className="text-left text-xs font-medium text-text-secondary p-4 column-client">
                Client
              </th>
              <th className="text-left text-xs font-medium text-text-secondary p-4 column-date">
                Date
              </th>
              <th className="text-left text-xs font-medium text-text-secondary p-4 column-amount">
                Montant
              </th>
              <th className="text-right text-xs font-medium text-text-secondary p-4">
                Statut
              </th>
            </tr>
          </thead>
          <tbody>
            {demoOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border-default hover:bg-surface-subtle transition-colors"
              >
                <td className="p-4">
                  <div className="font-medium text-text-primary">{order.reference}</div>
                  <div className="text-xs text-text-disabled">{order.id}</div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-text-primary">{order.clientName}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm text-text-secondary">{order.date}</div>
                </td>
                <td className="p-4">
                  <div className="font-bold text-text-primary">
                    {order.amount.toLocaleString()} XOF
                  </div>
                </td>
                <td className="p-4">
                  <Badge
                    variant={
                      order.status === "delivered"
                        ? "success"
                        : order.status === "shipped"
                        ? "info"
                        : order.status === "confirmed"
                        ? "primary"
                        : order.status === "pending"
                        ? "warning"
                        : order.status === "processing"
                        ? "secondary"
                        : "error"
                    }
                  >
                    {statusLabels[order.status]}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}