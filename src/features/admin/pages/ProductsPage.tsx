import { useState } from "react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Search, Plus, Trash, Eye } from "lucide-react"
import { AddProductModal } from "@/features/admin/components/AddProductModal"

type Product = {
  id: string
  name: string
  reference: string
  category: string
  price: number
  stock: number
  status: "actif" | "rupture" | "brouillon"
  image?: string
}

const products: Product[] = [
  {
    id: "1",
    name: "T-shirt BOMBAA Logo",
    reference: "BOM-SHIRT-001",
    category: "Vêtements",
    price: 29.99,
    stock: 45,
    status: "actif",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "2",
    name: "Jean Classique Noir",
    reference: "BOM-PANT-001",
    category: "Vêtements",
    price: 79.99,
    stock: 12,
    status: "rupture",
  },
  {
    id: "3",
    name: "Basketball BOMBAA",
    reference: "BOM-ACC-001",
    category: "Accessoires",
    price: 45.5,
    stock: 89,
    status: "actif",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "4",
    name: "Casquette BOMBAA",
    reference: "BOM-ACC-002",
    category: "Accessoires",
    price: 25,
    stock: 0,
    status: "rupture",
  },
  {
    id: "5",
    name: "Sweat BOMBAA Gris",
    reference: "BOM-SHIRT-002",
    category: "Vêtements",
    price: 55,
    stock: 30,
    status: "actif",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "6",
    name: "Monture BOMBAA",
    reference: "BOM-SHO-001",
    category: "Chaussures",
    price: 120,
    stock: 7,
    status: "brouillon",
  },
]

const categories = ["Tous", "Vêtements", "Accessoires", "Chaussures"]
const statusFilter = ["Tous", "Actif", "Rupture", "Brouillon"]

export function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [selectedStatus, setSelectedStatus] = useState("Tous")
  const [page, setPage] = useState(1)
  const pageSize = 6
  const [showAddProductModal, setShowAddProductModal] = useState(false)

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.reference.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "Tous" || product.category === selectedCategory
    const matchesStatus =
      selectedStatus === "Tous"
        ? true
        : product.status === selectedStatus.toLowerCase()

    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalPages = Math.ceil(filteredProducts.length / pageSize)
  const pagedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize)

  return (
    <section className="min-h-screen bg-surface-default">
      {/* En-tête de page */}
      <header className="border-b border-border-default">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                Produits
              </h1>
              <p className="text-text-secondary text-sm">
                Gestion du catalogue BOMBAA
              </p>
            </div>
            <Plus
              onClick={() => setShowAddProductModal(true)}
              className="text-text-primary hover:text-brand-primary transition-colors"
            />
          </div>
        </div>
      </header>

      {/* Filtres et recherche */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div>
            <Search className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par nom ou référence"
              className="hidden"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
          >
            {statusFilter.map((stat) => (
              <option key={stat} value={stat}>
                {stat}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Tableau des produits */}
      <section className="max-w-7xl mx-auto">
        <Card className="p-4 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead>
                <tr className="border-b border-border-default">
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-image">Image</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-name">Nom</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-reference">Référence</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-category">Catégorie</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-price">Prix</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-stock">Stock</th>
                  <th className="text-left text-xs font-medium text-text-secondary p-3 column-status">Statut</th>
                  <th className="text-right text-xs font-medium text-text-secondary p-3 column-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border-default hover:bg-surface-subtle transition-colors">
                    <td className="p-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded-md"
                      />
                    </td>
                    <td className="p-3">
                      <p className="font-medium text-text-primary">{product.name}</p>
                      <p className="text-xs text-text-secondary">{product.reference}</p>
                    </td>
                    <td className="p-3">
                      <p className="font-medium text-text-primary">{product.reference}</p>
                    </td>
                    <td className="p-3">
                      <p className="text-sm text-text-secondary">{product.category}</p>
                    </td>
                    <td className="p-3">
                      <p className="font-bold text-text-primary">{product.price} €</p>
                    </td>
                    <td className="p-3">
                      <Badge
                        variant={
                          product.stock === 0 ? "error"
                          : product.stock < 5 ? "warning"
                          : "success"
                        }
                      >
                        {product.stock}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Badge
                        variant={
                          product.status === "actif"
                            ? "success"
                            : product.status === "rupture"
                            ? "error"
                            : "warning"
                        }
                      >
                        {product.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Eye className="text-text-secondary hover:text-brand-primary cursor-pointer mr-2" />
                      <Trash className="text-text-secondary hover:text-error cursor-pointer" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-4 flex justify-center">
            <div className="flex items-center gap-2">
              <span
                className="rounded-md px-2 py-1 text-xs text-text-secondary"
                onClick={() => setPage((page) => Math.max(page - 1, 1))
              }
              >
                Précédent
              </span>
              <span className="rounded-md px-2 py-1 text-xs font-medium text-brand-primary">
                {page} / {totalPages}
              </span>
              <span
                className="rounded-md px-2 py-1 text-xs text-text-secondary"
                onClick={() => setPage((page) => Math.min(page + 1, totalPages))}
              >
                Suivant
              </span>
            </div>
          </nav>
        )}
      </section>
      <AddProductModal
        isOpen={showAddProductModal}
        onClose={() => setShowAddProductModal(false)}
      />
    </section>
  )
}