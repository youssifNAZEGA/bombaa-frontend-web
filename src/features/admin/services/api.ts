import axios from "axios"

// Base URL for the temporary JSON Server API
// Démarrez le serveur avec : npm run mock:server
const API_BASE = "http://localhost:3001"

// Types pour les réponses de l'API
export interface Brand {
  id: number
  name: string
  country: string
}

export interface Category {
  id: number
  name: string
}

export interface Hub {
  id: number
  name: string
  location: string
}

export interface Product {
  id: string
  name: string
  reference: string
  brand: string
  category: string
  pricePurchase: number
  priceSale: number
  compareAtPrice: number | null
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

// ============================================
// BRANDS
// ============================================

export const fetchBrands = async (): Promise<Brand[]> => {
  const { data } = await axios.get<Brand[]>(`${API_BASE}/brands`)
  return data
}

export const createBrand = async (brand: Omit<Brand, "id">): Promise<Brand> => {
  const { data } = await axios.post<Brand>(`${API_BASE}/brands`, brand)
  return data
}

// ============================================
// CATEGORIES
// ============================================

export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await axios.get<Category[]>(`${API_BASE}/categories`)
  return data
}

export const createCategory = async (category: Omit<Category, "id">): Promise<Category> => {
  const { data } = await axios.post<Category>(`${API_BASE}/categories`, category)
  return data
}

// ============================================
// HUBS
// ============================================

export const fetchHubs = async (): Promise<Hub[]> => {
  const { data } = await axios.get<Hub[]>(`${API_BASE}/hubs`)
  return data
}

export const createHub = async (hub: Omit<Hub, "id">): Promise<Hub> => {
  const { data } = await axios.post<Hub>(`${API_BASE}/hubs`, hub)
  return data
}

// ============================================
// PRODUCTS
// ============================================

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get<Product[]>(`${API_BASE}/products`)
  return data
}

export const fetchProductById = async (id: string): Promise<Product> => {
  const { data } = await axios.get<Product>(`${API_BASE}/products/${id}`)
  return data
}

export const createProduct = async (product: Product): Promise<Product> => {
  const { data } = await axios.post<Product>(`${API_BASE}/products`, product)
  return data
}

export const updateProduct = async (id: string, product: Product): Promise<Product> => {
  const { data } = await axios.put<Product>(`${API_BASE}/products/${id}`, product)
  return data
}

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE}/products/${id}`)
}

// ============================================
// UTILS
// ============================================

export const isApiAvailable = async (): Promise<boolean> => {
  try {
    await fetchBrands()
    return true
  } catch {
    return false
  }
}

// URL de configuration pour changement futur vers API Django
export const API_CONFIG = {
  base: API_BASE,
  // Lorsqu'on se connectera au backend Django :
  // base: "http://localhost:8000/api",
  // endpoints seront remplacés par les vrais endpoints Django
}

export default {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchBrands,
  createBrand,
  fetchCategories,
  createCategory,
  fetchHubs,
  createHub,
  isApiAvailable,
  API_CONFIG,
}