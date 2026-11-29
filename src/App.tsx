import { Routes, Route } from "react-router-dom"

export default function App() {
  return (
    <main className="min-h-screen bg-surface-default text-text-primary">
      <Routes>
        <Route path="/" element={<div>Accueil</div>} />
        <Route path="/admin" element={<div>Admin</div>} />
      </Routes>
    </main>
  )
}
