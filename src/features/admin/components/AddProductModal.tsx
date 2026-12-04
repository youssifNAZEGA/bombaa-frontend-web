import { useState } from "react"
import { XCircle } from "lucide-react"

type ProductStatus = "actif" | "brouillon"

type ProductFormValues = {
  name: string
  reference: string
  category: string
  status: ProductStatus
  price: number
}

export function AddProductModal({isOpen, onClose}: {isOpen: boolean, onClose: () => void}) {
  const [form, setForm] = useState<ProductFormValues>({
    name: "",
    reference: "",
    category: "Vêtements",
    status: "brouillon",
    price: 0,
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      {isOpen && (
        <div className="relative w-full max-w-lg bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-xl font-bold text-text-primary">Fiche Produit</h3>
          <button onClick={onClose} className="absolute right-2 text-sm text-text-secondary">
            <XCircle className="w-4 h-4" />
          </button>
          <div className="mt-4">
            <label className="block text-sm text-text-secondary mb-2">Nom</label>
            <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full rounded-md border px-3 py-2" required />
            <label className="block text-sm text-text-secondary mb-2">Référence</label>
            <input value={form.reference} onChange={(e) => setForm({...form, reference: e.target.value})} className="w-full rounded-md border px-3 py-2" />
            <label className="block text-sm text-text-secondary mb-2">Prix (FCFA)</label>
            <input value={form.price} onChange={(e) => setForm({...form, price: Number(e.target.value)})} className="w-full rounded-md border px-3 py-2" type="number" min={0} />
            <button onClick={onClose} className="mt-4 px-4 py-2 bg-brand-primary text-white">Fermer</button>
          </div>
        </div>
      )}
    </div>
  )
}