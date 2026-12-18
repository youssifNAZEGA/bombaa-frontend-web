import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/app-shell'; // Votre composant Efferd
import { UserLayout } from '@/components/layouts/UserLayout';

export function App() {
  return (
      <Routes>
        {/* Interface Utilisateur */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<div>Accueil Utilisateur</div>} />
        </Route>

        {/* Interface Admin (Template Efferd) */}
        <Route path="/admin" element={<AppShell />}>
          <Route index element={<div>Tableau de bord Admin</div>} />
          <Route path="users" element={<div>Gestion des utilisateurs</div>} />
        </Route>
      </Routes>
  );
}

export default App;
