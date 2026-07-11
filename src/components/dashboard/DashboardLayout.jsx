import React, { useState } from "react";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Briefcase,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
} from "lucide-react";


const navItems = [
  { icon: Briefcase,     label: "Trabajos",      to: "/dashboard"           },
  { icon: MessageSquare, label: "Mensajes",      to: "/dashboard/mensajes", badge: 3 },
  { icon: Star,          label: "Reseñas",       to: "/dashboard/reseñas"   },
  { icon: Settings,      label: "Configuración", to: "/dashboard/config"    },
];

const DashboardLayout = ({ children, pageTitle, pageSubtitle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (to) => location.pathname === to;

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col">
      <Nav />

      <div className="flex flex-1 overflow-hidden ">

        {/* ── Sidebar desktop ── */}
        <aside className="hidden md:flex w-64 bg-brand-surface border-r border-slate-200 flex-col shrink-0">
          <div className="px-5 py-5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center">
                <span className="text-brand-accent font-bold text-sm">JP</span>
              </div>
              <div>
                <h3 className="font-semibold text-sm text-brand-text-primary">Juan Pérez</h3>
                <p className="text-xs text-brand-text-secondary">Cliente</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 flex flex-col gap-1">
            {navItems.map(({ icon: Icon, label, to, badge }) => (
              <Link
                key={to}
                to={to}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                  ${isActive(to)
                    ? "bg-brand-accent text-white"
                    : "text-brand-text-secondary hover:bg-brand-bg-light hover:text-brand-text-primary"
                  }`}
              >
                <Icon size={18} />
                <span>{label}</span>
                {badge && (
                  <span className="ml-auto w-5 h-5 bg-brand-primary text-white text-xs rounded-full flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="p-3 border-t border-slate-200">
            <button
              onClick={() => navigate("/")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-brand-text-secondary hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut size={18} />
              Cerrar sesión
            </button>
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="flex-1 flex flex-col overflow-hidden">

          {/* Page header */}
          <div className="bg-brand-surface border-b border-slate-200 px-4 md:px-8 py-4 md:py-5 flex items-center justify-between shrink-0">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-brand-text-primary">{pageTitle}</h1>
              {pageSubtitle && (
                <p className="text-xs md:text-sm text-brand-text-secondary mt-0.5">{pageSubtitle}</p>
              )}
            </div>
            <button className="relative p-2.5 rounded-xl border border-slate-200 bg-brand-surface hover:bg-brand-bg-light transition-colors">
              <Bell size={18} className="text-brand-text-secondary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>

          {/* Page body — add pb-20 on mobile to clear tab bar */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
            {children}
          </div>

        </main>
      </div>

      {/* ── Bottom tab bar — mobile only ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-surface border-t border-slate-200 z-40 shadow-[0_-2px_12px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ icon: Icon, label, to, badge }) => (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors relative
                ${isActive(to)
                  ? "text-brand-accent"
                  : "text-brand-text-secondary"
                }`}
            >
              <div className="relative">
                <Icon size={22} />
                {badge && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-brand-accent text-white text-[10px] rounded-full flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium leading-none">
                {label === "Configuración" ? "Config" : label}
              </span>
            </Link>
          ))}

          {/* Logout en tab bar */}
          <button
            onClick={() => navigate("/")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-brand-text-secondary hover:text-red-500 transition-colors"
          >
            <LogOut size={22} />
            <span className="text-[10px] font-medium leading-none">Salir</span>
          </button>
        </div>
      </nav>

      <Footer />
    </div>
  );
};

export default DashboardLayout;
