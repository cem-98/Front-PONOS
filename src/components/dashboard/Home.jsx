import React from "react";
import { CircleAlert, Clock, CircleCheckBig, ChevronRight } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const trabajosActuales = [
  {
    id: 1,
    titulo: "Limpieza de tuberías cloacales",
    profesional: "Carlos Rodríguez",
    categoria: "Plomería",
    fecha: "15 Abr 2026",
    precio: "$8.500",
    img: "src/components/dashboard/img/plomero.jpg",
    estado: {
      label: "En proceso",
      color: "bg-brand-accent/10 text-brand-accent",
      icon: CircleAlert,
    },
  },
  {
    id: 2,
    titulo: "Instalación de Panel secundario",
    profesional: "Ana García",
    categoria: "Electricidad",
    fecha: "18 Abr 2026",
    precio: "$12.000",
    img: "src/components/dashboard/img/electricista.jpg",
    estado: {
      label: "Pendiente",
      color: "bg-amber-100 text-amber-700",
      icon: Clock,
    },
  },
];

const trabajosAnteriores = [
  {
    id: 3,
    titulo: "Pintura de Living/Comedor",
    profesional: "Laura Martínez",
    categoria: "Pintura",
    fecha: "10 Abr 2026",
    precio: "$15.000",
    img: "src/components/dashboard/img/pinturajpg.jpg",
    estado: {
      label: "Completado",
      color: "bg-green-100 text-green-700",
      icon: CircleCheckBig,
    },
  },
  {
    id: 4,
    titulo: "Reparación de mueble de cocina",
    profesional: "Miguel Fernández",
    categoria: "Carpintería",
    fecha: "5 Abr 2026",
    precio: "$9.500",
    img: "src/components/dashboard/img/carpintero.jpg",
    estado: {
      label: "Completado",
      color: "bg-green-100 text-green-700",
      icon: CircleCheckBig,
    },
  },
];

const TrabajoCard = ({ trabajo }) => {
  const { label, color, icon: Icon } = trabajo.estado;
  return (
    <div className="bg-brand-surface rounded-2xl p-6 border border-slate-200 hover:border-brand-accent hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 shrink-0">
            <img
              src={trabajo.img}
              alt={trabajo.profesional}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-brand-text-primary mb-1 truncate">
              {trabajo.titulo}
            </h3>
            <p className="text-xs text-brand-text-secondary">
              {trabajo.profesional}
            </p>
            <p className="text-xs text-brand-text-secondary mt-0.5">
              {trabajo.categoria} · {trabajo.fecha}
            </p>
          </div>
        </div>
        <span
          className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium shrink-0 ml-3 ${color}`}
        >
          <Icon size={12} />
          {label}
        </span>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div>
          <p className="text-xs text-brand-text-secondary mb-0.5">Precio</p>
          <p className="text-lg font-extrabold text-brand-text-primary">
            {trabajo.precio}
          </p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold rounded-xl transition-colors">
          Ver detalles
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <DashboardLayout
      activePage="trabajos"
      pageTitle="Mis Trabajos"
      pageSubtitle="Gestioná tus trabajos activos y pasados"
    >
      <div className="max-w-4xl flex flex-col gap-10">
        <section>
          <h2 className="text-base font-bold text-brand-text-primary mb-4">
            Trabajos Actuales ({trabajosActuales.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {trabajosActuales.map((t) => (
              <TrabajoCard key={t.id} trabajo={t} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold text-brand-text-primary mb-4">
            Trabajos Anteriores ({trabajosAnteriores.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {trabajosAnteriores.map((t) => (
              <TrabajoCard key={t.id} trabajo={t} />
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Home;
