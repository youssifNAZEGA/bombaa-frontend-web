import { Outlet, Link } from 'react-router-dom';

export function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b px-6 py-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">MonApp</Link>
        <nav className="flex gap-4">
          <Link to="/">Accueil</Link>
          <Link to="/admin">Espace Admin</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto p-6">
        <Outlet />
      </main>

      <footer className="border-t py-4 text-center text-sm text-muted-foreground">
        © 2026 MonApp
      </footer>
    </div>
  );
}
