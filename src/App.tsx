import { Routes, Route } from "react-router-dom"
import { DashboardPage } from "@/features/admin/pages/DashboardPage"
import { AdminLayout } from "./components/layout/AdminLayout"
import { ProductsPage } from "@/features/admin/pages/ProductsPage"
import { ProductsNewPage } from "@/features/admin/pages/ProductsNewPage"

function Home() {
  return <div>Accueil</div>
}

export default function App() {
  return (
    <main className="min-h-screen bg-surface-default text-text-primary">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/new" element={<ProductsNewPage />} />
        </Route>
      </Routes>
    </main>
  )
}