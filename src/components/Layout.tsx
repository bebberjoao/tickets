import React from "react";
import { Home, Users, Settings, MessageSquare, Layers } from "lucide-react";
import { NavLink } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Usuários", path: "/usuarios" },
  { icon: MessageSquare, label: "Tickets", path: "/tickets" },
  { icon: Layers, label: "Categorias", path: "/categorias" },
  { icon: Settings, label: "Configurações", path: "/configuracoes" },
];

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card p-4 flex flex-col">
        <div className="mb-6 flex items-center gap-2">
          <a href="https://www.flaticon.com/free-icons/rooster" title="Rooster icons created by Smashicons - Flaticon" target="_blank" rel="noopener noreferrer">
            <img src="/icons/rooster.png" alt="Rooster Desk Logo" width="24" height="24" />
          </a>
          <h2 className="text-xl font-bold">Rooster Desk</h2>
        </div>

        <nav className="flex-1">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted ${isActive ? "bg-muted" : ""}`
                    }
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : <span className="w-4" />}
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* conta / botão de sair removidos intencionalmente */}
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;
