import { useState } from "react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { ArrowLeft } from "lucide-react"

type ProductFormValues = {
  name: string
  reference: string
  brand: string
  category: string
  status: "brouillon" | "actif"
  pricePurchase: number
  priceSale: number
  compareAtPrice?: number
  descriptionShort: string
  descriptionDetail: string
  images: string[]
  mainImageIndex: number
  sizes: string[]
  colors: string[]
  hubs: { hub: string; quantity: number }[]
  visibility: "boutique" | "entrepot"
  miseEnAvant: boolean
  nouveaute: boolean
  tags: string[]
  seoTitle: string
  seoDescription: string
  publicationDate?: string
  publicationHeure?: string
  fuseauHoraire: "Africa/Lome" | "UTC" | "Europe/Paris"
}

const initialForm: ProductFormValues = {
  name: "",
  reference: "",
  brand: "BOMBAA",
  category: "Vêtements",
  status: "brouillon",
  pricePurchase: 0,
  priceSale: 0,
  compareAtPrice: undefined,
  descriptionShort: "",
  descriptionDetail: "",
  images: [],
  mainImageIndex: 0,
  sizes: [],
  colors: [],
  hubs: [],
  visibility: "boutique",
  miseEnAvant: false,
  nouveaute: false,
  tags: [],
  seoTitle: "",
  seoDescription: "",
  fuseauHoraire: "Africa/Lome",
}

const categories = ["Vêtements", "Accessoires", "Chaussures"]
const brands = ["BOMBAA", "Nike", "Adidas", "Puma", "Lacoste"]
const statuses = ["brouillon", "actif"]
const fuseauHoraireOptions = ["Africa/Lome", "UTC", "Europe/Paris"]

export function ProductsNewPage() {
  const [form, setForm] = useState<ProductFormValues>(initialForm)
  const [activeSection, setActiveSection] = useState(1)

  const margeBrute = form.priceSale > 0 ? form.priceSale - form.pricePurchase : 0
  const tauxMarge = form.priceSale > 0 ? Math.round((margeBrute / form.priceSale) * 100) : 0

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value, name } = e.target
    setForm({
      ...form,
      [name]:
        name === "compareAtPrice"
          ? value === ""
            ? undefined
            : Number(value)
          : name.includes("price")
          ? Number(value) || 0
          : value,
    })
  }

  const handleSelectChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    name: keyof ProductFormValues
  ) => {
    setForm({ ...form, [name]: e.target.value as ProductFormValues[keyof ProductFormValues] })
  }

  return (
    <section className="min-h-screen bg-surface-default">
      {/* En-tête */}
      <header className="border-b border-border-default">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                Nouveau produit
              </h1>
              <p className="text-text-secondary text-sm">
                Administration BOMBAA
              </p>
            </div>
            <nav className="flex items-center gap-2">
              <a href="/admin/products" className="text-text-secondary hover:text-brand-primary transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Retour à la liste
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Fil d'Ariane */}
      <nav className="bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <ol className="flex items-center gap-2 text-sm text-text-secondary">
            <li>
              <a href="/admin/products" className="underline hover:text-brand-primary">
                Administration
              </a>
            </li>
            <li>
              <a href="/admin/products" className="underline hover:text-brand-primary">
                Produits
              </a>
            </li>
            <li>
              <span className="text-brand-primary">Nouveau produit</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Navigation latérale */}
      <div className="border-b border-border-default">
        <div className="max-w-7xl mx-auto">
          <div className="flex border-b border-border-default">
            <button
              onClick={() => setActiveSection(1)}
              className={activeSection === 1
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Informations générales
            </button>
            <button
              onClick={() => setActiveSection(2)}
              className={activeSection === 2
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Galerie d'images
            </button>
            <button
              onClick={() => setActiveSection(3)}
              className={activeSection === 3
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Prix & tarification
            </button>
            <button
              onClick={() => setActiveSection(4)}
              className={activeSection === 4
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Variantes & tailles
            </button>
            <button
              onClick={() => setActiveSection(5)}
              className={activeSection === 5
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Stock & hubs
            </button>
            <button
              onClick={() => setActiveSection(6)}
              className={activeSection === 6
                ? "flex-1 bg-brand-primary text-white border-b-2 border-brand-primary"
                : "flex-1 text-text-secondary hover:text-brand-primary transition-colors"}
            >
              Visibilité & publication
            </button>
          </div>
        </div>
      </div>

      {/* Zone principale */}
      <div className="max-w-7xl mx-auto p-4">
        {activeSection === 1 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Informations générales</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Nom du produit</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-text-secondary mb-2">SKU / référence</label>
                <input
                  type="text"
                  name="reference"
                  value={form.reference}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Marque</label>
                <select
                  name="brand"
                  value={form.brand}
                  onChange={(e) => handleSelectChange(e, "brand")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Catégorie</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={(e) => handleSelectChange(e, "category")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Description courte</label>
                <textarea
                  name="descriptionShort"
                  value={form.descriptionShort}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary min-h-[100px]"
                  placeholder="Description courte du produit..."
                ></textarea>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Description détaillée</label>
                <textarea
                  name="descriptionDetail"
                  value={form.descriptionDetail}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary min-h-[200px]"
                  placeholder="Description détaillée du produit..."
                ></textarea>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Statut</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={(e) => handleSelectChange(e, "status")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  {statuses.map((stat) => (
                    <option key={stat} value={stat}>
                      {stat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Visibilité</label>
                <select
                  name="visibility"
                  value={form.visibility}
                  onChange={(e) => handleSelectChange(e, "visibility")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  <option value="boutique">Visible dans la boutique</option>
                  <option value="entrepot">Non visible (entrepôt)</option>
                </select>
              </div>
            </div>
          </Card>
        )}

        {activeSection === 2 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Galerie d'images</h3>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {form.images.map((img, index) => (
                <div
                  key={index}
                  className="bg-surface-subtle rounded p-3 flex flex-col items-center h-[150px]"
                >
                  <img
                    src={img}
                    alt={`Produit ${index}`}
                    className="w-full h-40 object-cover rounded mb-2"
                  />
                  <div className="flex gap-2">
                    <button className="text-xs text-danger">Supprimer</button>
                    <button className="text-xs">Défini comme principale</button>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-text-secondary mb-2">
                Ajouter des images (maximum 10)
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary hidden"
              />
              <button
                className="w-full bg-surface-subtle rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-border-default transition-colors"
              >
                Parcourir des images
              </button>
              <p className="mt-2 text-xs text-text-secondary">
                10 images maximum par produit / Image principale requise pour publication
              </p>
            </div>
          </Card>
        )}

        {activeSection === 3 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Prix & tarification</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Prix d'achat (FCFA)</label>
                <input
                  type="number"
                  name="pricePurchase"
                  value={form.pricePurchase.toString()}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                  min={0}
                  step="100"
                />
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Prix de vente (FCFA)</label>
                <input
                  type="number"
                  name="priceSale"
                  value={form.priceSale.toString()}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                  min={0}
                  step="100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Ancien prix (FCFA)</label>
                <input
                  type="number"
                  name="compareAtPrice"
                  value={form.compareAtPrice !== undefined ? form.compareAtPrice.toString() : ""}
                  onChange={handleTextChange}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                  step="100"
                />
                <p className="mt-1 text-xs text-text-secondary">
                  Laisser vide si pas de promotion
                </p>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Marge brute</label>
                <Badge
                  variant={margeBrute > 0 ? "success" : "secondary"}
                  className="w-full rounded-md border border-border-default px-3 py-2 bg-surface-subtle text-sm"
                >
                  {margeBrute} FCFA
                </Badge>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Taux de marge</label>
                <Badge
                  variant={tauxMarge > 0 ? "primary" : "secondary"}
                  className="w-full rounded-md border border-border-default px-3 py-2 bg-surface-subtle text-sm"
                >
                  {tauxMarge} %
                </Badge>
              </div>
            </div>

            <p className="mt-4 text-sm text-text-secondary">
              Les prix sont mis à jour automatiquement lors des modifications
            </p>
          </Card>
        )}

        {activeSection === 4 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Variantes & tailles</h3>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {[...Array(5)].map((_, i) => {
                const size = ["S", "M", "L", "XL", "XXL"][i]
                const hasSize = form.sizes.includes(size)
                return (
                  <div
                    key={size}
                    className="bg-surface-subtle rounded px-2 py-1 text-sm"
                    style={{ borderColor: hasSize ? "brand-primary" : "border-border-default" }}
                  >
                    <input
                      type="checkbox"
                      checked={form.sizes.includes(size)}
                      onChange={() =>
                        setForm({
                          ...form,
                          sizes: form.sizes.includes(size)
                            ? form.sizes.filter((s) => s !== size)
                            : [...form.sizes, size],
                        })
                      }
                      className="w-3 h-3 rounded"
                    />
                    <span className="ml-1 text-xs">{size}</span>
                  </div>
                )
              })}
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {[...Array(5)].map((_, i) => {
                const color = ["Noir", "Blanc", "Rouge", "Bleu", "Vert"][i]
                return (
                  <div
                    key={color}
                    className="w-5 h-5 rounded-full"
                    style={{ backgroundColor: color }}
                    onClick={() =>
                      setForm({
                        ...form,
                        colors: form.colors.includes(color)
                          ? form.colors.filter((c) => c !== color)
                          : [...form.colors, color],
                      })
                    }
                  />
                )
              })}
            </div>

            <p className="mt-2 text-xs text-text-secondary">
              Sélectionner au moins une taille pour les produits vestimentaires
            </p>
          </Card>
        )}

        {activeSection === 5 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Stock & hubs</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Hub</label>
                <select
                  value={form.hubs.length > 0 ? form.hubs[0].hub : ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      hubs: form.hubs.map((h) =>
                        h.hub === (e.target as HTMLSelectElement).value
                          ? { ...h, hub: (e.target as HTMLSelectElement).value }
                          : h
                      ),
                    })
                  }
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  <option value="Hub principal">Hub principal</option>
                  <option value="Hub secondaire">Hub secondaire</option>
                  <option value="Hub déporté">Hub déporté</option>
                </select>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Quantité</label>
                <input
                  type="number"
                  value={form.hubs.length > 0 ? form.hubs[0].quantity.toString() : "0"}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      hubs: form.hubs.map((h) =>
                        h.hub === (document.querySelector(
                          'select[value="Hub principal"]'
                        ) as HTMLSelectElement)?.value
                          ? { ...h, quantity: Number(e.target.value) }
                          : h
                      ),
                    })
                  }
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                  min={0}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {["Hub principal", "Hub secondaire", "Hub déporté"].map((hub) => (
                <div key={hub} className="bg-surface-subtle rounded p-3">
                  <label className="block text-text-secondary text-sm mb-2">{hub}</label>
                  <input
                    type="number"
                    value={(form.hubs.find((h) => h.hub === hub)?.quantity || 0)
                      .toString()}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hubs: form.hubs.map((h) =>
                          h.hub === hub ? { ...h, quantity: Number(e.target.value) } : h,
                        ),
                      })
                    }
                    className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                    min={0}
                  />
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-text-secondary">
              Attention : ne jamais additionner une seconde fois le stock global aux quantités des hubs
            </p>

            <div>
              <p className="mt-2 text-sm font-medium text-text-secondary">Stock total calculé</p>
              <p className="mt-1 text-2xl font-bold text-brand-primary">
                {form.hubs.reduce((total, h) => total + (h.quantity || 0), 0)}
              </p>
            </div>
          </Card>
        )}

        {activeSection === 6 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Visibilité & publication</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Statut</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={(e) => handleSelectChange(e, "status")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  <option value="brouillon">Brouillon</option>
                  <option value="actif">Actif</option>
                </select>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Visibilité</label>
                <select
                  name="visibility"
                  value={form.visibility}
                  onChange={(e) => handleSelectChange(e, "visibility")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  <option value="boutique">Visible dans la boutique</option>
                  <option value="entrepot">Non visible (entrepôt)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Mise en avant</label>
                <label
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={form.miseEnAvant}
                    onChange={(e) =>
                      setForm({ ...form, miseEnAvant: e.target.checked })
                    }
                    className="rounded w-4 h-4 border-2"
                  />
                  <span className="text-text-secondary">Activer la mise en avant</span>
                </label>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Nouauté</label>
                <label
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={form.nouveaute}
                    onChange={(e) =>
                      setForm({ ...form, nouveaute: e.target.checked })
                    }
                    className="rounded w-4 h-4 border-2"
                  />
                  <span className="text-text-secondary">Marquer comme nouveauté</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Tags SEO</label>
                <div className="grid grid-cols-3 gap-2">
                  <div
                    className="bg-surface-subtle rounded p-2 flex items-center justify-between"
                  >
                    <span className="capitalize text-xs">Homme</span>
                    <span className="bg-brand-primary text-white text-xs rounded px-1">
                      sélectionné
                    </span>
                  </div>
                  <div
                    className="bg-surface-subtle rounded p-2 flex items-center justify-between"
                  >
                    <span className="capitalize text-xs">Femme</span>
                    <span className="text-text-secondary text-xs rounded px-1">
                      non sélectionné
                    </span>
                  </div>
                  <div
                    className="bg-surface-subtle rounded p-2 flex items-center justify-between"
                  >
                    <span className="capitalize text-xs">Enfant</span>
                    <span className="text-text-secondary text-xs rounded px-1">
                      non sélectionné
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-text-secondary mb-2">Fuseau horaire</label>
                <select
                  name="fuseauHoraire"
                  value={form.fuseauHoraire}
                  onChange={(e) => handleSelectChange(e, "fuseauHoraire")}
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                >
                  {fuseauHoraireOptions.map((fuseau) => (
                    <option key={fuseau} value={fuseau}>
                      {fuseau}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Date de publication</label>
                <input
                  type="date"
                  name="publicationDate"
                  value={form.publicationDate || ""}
                  onChange={(e) =>
                    setForm({ ...form, publicationDate: e.target.value })
                  }
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-text-secondary mb-2">Heure de publication</label>
                <input
                  type="time"
                  name="publicationHeure"
                  value={form.publicationHeure || ""}
                  onChange={(e) =>
                    setForm({ ...form, publicationHeure: e.target.value })
                  }
                  className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-text-secondary mb-2">Titre SEO</label>
              <input
                type="text"
                name="seoTitle"
                value={form.seoTitle}
                onChange={handleTextChange}
                className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary"
                placeholder="Titre SEO du produit"
                maxLength={60}
              />
            </div>

            <div>
              <label className="block text-text-secondary mb-2">Description SEO</label>
              <textarea
                name="seoDescription"
                value={form.seoDescription}
                onChange={handleTextChange}
                className="w-full rounded-md border border-border-default px-3 py-2 focus:outline-none focus:border-brand-primary min-h-[80px]"
                placeholder="Description SEO du produit..."
              ></textarea>
            </div>
          </Card>
        )}
      </div>

      {/* Barre d'actions */}
      <footer className="bg-surface-default border-t border-border-default sticky bottom-0">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setActiveSection(1)}
              className="flex-1 bg-white px-4 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors shadow-sm"
            >
              Annuler
            </button>
            <button
              onClick={() => setForm(initialForm)}
              className="flex-1 bg-brand-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-brand-primary/90 transition-colors"
            >
              Enregistrer comme brouillon
            </button>
            <button
              disabled={form.name.trim() === "" || form.reference.trim() === ""}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors"
            >
              Publier
            </button>
          </div>
        </div>
      </footer>
    </section>
  )
}