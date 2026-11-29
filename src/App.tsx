import { Routes, Route } from "react-router-dom"
import { DashboardPage } from "@/features/admin/pages/DashboardPage"

function Home() {
  return <div>Accueil</div>
}

function AdminPanel() {
  return <DashboardPage />
}

export default function App() {
  return (
    <main className="min-h-screen bg-surface-default text-text-primary">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </main>
  )
}