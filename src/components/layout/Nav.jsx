import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Buscar Profesionales", to: "/buscar" },
  { label: "Publicar Trabajo", to: "/publicar" },
  { label: "Cómo Funciona", to: "/como-funciona" },
];

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (to) => location.pathname === to;

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-4 md:px-8 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="text-brand-primary font-extrabold text-2xl tracking-tight"
        >
          <img src="/assets/PonosSBG.png" alt="Logo" className="h-12 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-medium transition-colors
                ${
                  isActive(to)
                    ? "text-brand-accent"
                    : "text-brand-text-secondary hover:text-brand-text-primary"
                }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-bold text-brand-text-primary hover:text-brand-text-secondary transition-colors px-3 py-2"
          >
            Iniciar sesión
          </Link>
          <Link
            to="/registro"
            className="text-sm font-bold bg-brand-primary hover:bg-brand-accent text-white px-5 py-2.5 rounded-lg transition-colors"
          >
            Registrarse
          </Link>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span
            className={`block w-5 h-0.5 bg-brand-primary transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-brand-primary transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-brand-primary transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 pb-2 flex flex-col gap-1 border-t border-gray-100 pt-4">
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium py-2 px-2 rounded-lg transition-colors
                ${
                  isActive(to)
                    ? "text-brand-accent bg-cyan-50"
                    : "text-brand-text-secondary hover:text-brand-text-primary hover:bg-gray-50"
                }`}
            >
              {label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-100">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold text-brand-text-primary py-2 px-2 text-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/registro"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold bg-brand-primary hover:bg-brand-accent text-white py-2.5 px-2 text-center rounded-lg transition-colors"
            >
              Registrarse
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;
