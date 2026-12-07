import { useState } from "react"
import { XCircle } from "lucide-react"

type ProductStatus = "actif" | "brouillon"

type ProductFormValues = {
  name: string
  reference: string
  category: string
  status: ProductStatus
  price: number
  mainImage: string
  images: string[]
  sizes: string[]
  colors: string[]
  compareAtPrice?: number
  totalStock: number
  hubStocks: { hub: string; quantity: number }[]
  isVisible: boolean
  tags: string[]
}

export type { ProductFormValues }

export function AddProductModal({
  isOpen,
  onClose,
}: {isOpen: boolean, onClose: () => void}) {
  const [form, setForm] = useState<ProductFormValues>({
    name: "",
    reference: "",
    category: "Vêtements",
    status: "brouillon",
    price: 0,
    mainImage: "",
    images: [],
    sizes: [],
    colors: [],
    compareAtPrice: undefined,
    totalStock: 0,
    hubStocks: [],
    isVisible: true,
    tags: [],
  })

  const [activeTab, setActiveTab] = useState(1)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      {isOpen && (
        <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-xl font-bold text-text-primary">Fiche Produit</h3>
          <button onClick={onClose} className="absolute right-2 text-sm text-text-secondary">
            <XCircle className="w-4 h-4" />
          </button>

          {/* Navigation onglets */}
          <div className="px-6 py-3 border-b border-border-default flex">
            <button
              onClick={() => setActiveTab(1)}
              className={activeTab === 1
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Informations générales
            </button>
            <button
              onClick={() => setActiveTab(2)}
              className={activeTab === 2
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Galerie d'images
            </button>
            <button
              onClick={() => setActiveTab(3)}
              className={activeTab === 3
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Prix & Tarification
            </button>
            <button
              onClick={() => setActiveTab(4)}
              className={activeTab === 4
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Variantes & Tailles
            </button>
            <button
              onClick={() => setActiveTab(5)}
              className={activeTab === 5
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Stock & Hubs
            </button>
            <button
              onClick={() => setActiveTab(6)}
              className={activeTab === 6
                ? "text-text-primary font-medium border-b-2 border-brand-primary"
                : "text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Visibilité
            </button>
          </div>

          {/* Contenu des onglets */}
          <div className="mt-4 p-4 bg-surface-subtle rounded" onClick={() => setForm(form)}>
            {/* Onglet 1 : Informations générales */}
            {activeTab === 1 && (
              <div>
                <p className="text-text-primary">{form.name}</p>
                <p className="text-text-secondary">{form.reference}</p>
                <p className="text-text-secondary">{form.category}</p>
                <p className="text-text-secondary">{form.price} FCFA</p>
              </div>
            )}

            {/* Onglet 2 : Galerie d'images */}
            {activeTab === 2 && (
              <div>
                <p className="text-text-primary">Galerie d'images</p>
                <p className="text-text-secondary">Image principale: {form.mainImage || "non définie"}</p>
                <p className="text-text-secondary">Images additionnelles: {form.images.length} chargées</p>
              </div>
            )}

            {/* Onglet 3 : Prix & Tarification */}
            {activeTab === 3 && (
              <div>
                <p className="text-text-primary">Prix & Tarification</p>
                <p className="text-text-secondary">Prix de vente: {form.price} FCFA</p>
                <p className="text-text-secondary">Prix comparatif: {form.compareAtPrice || "Non défini"}</p>
              </div>
            )}

            {/* Onglet 4 : Variantes & Tailles */}
            {activeTab === 4 && (
              <div>
                <p className="text-text-primary">Variantes & Tailles</p>
                <p className="text-text-secondary">Tailles: {form.sizes.join(", ") || "Non définies"}</p>
                <p className="text-text-secondary">Couleurs: {form.colors.join(", ") || "Non définies"}</p>
              </div>
            )}

            {/* Onglet 5 : Stock & Hubs */}
            {activeTab === 5 && (
              <div>
                <p className="text-text-primary">Stock & Hubs</p>
                <p className="text-text-secondary">Stock total: {form.totalStock}</p>
                <p className="text-text-secondary">Hubs: {form.hubStocks.length}</p>
              </div>
            )}

            {/* Onglet 6 : Visibilité */}
            {activeTab === 6 && (
              <div>
                <p className="text-text-primary">Visibilité</p>
                <p className="text-text-secondary">Statut: {form.status}</p>
                <p className="text-text-secondary">Visible: {form.isVisible ? "Oui" : "Non"}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}