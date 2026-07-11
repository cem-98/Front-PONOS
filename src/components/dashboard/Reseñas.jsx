import React from "react";
import { Star } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import pintura from "./img/pinturajpg.jpg";
import carpintero from "./img/carpintero.jpg";

const reseñas = [
  {
    id: 1,
    nombre: "Laura Martínez",
    img: pintura,
    rating: 5,
    fecha: "11 Abr 2026",
    comentario:
      "Excelente experiencia! Muy profesional y puntual. El trabajo quedó impecable.",
    trabajo: "Pintura de habitación completa",
  },
  {
    id: 2,
    nombre: "Miguel Fernández",
    img: carpintero,
    rating: 5,
    fecha: "6 Abr 2026",
    comentario:
      "Muy buen profesional, claro con lo que necesitaba y flexible con los horarios.",
    trabajo: "Reparación de mueble de cocina",
  },
];

const StarRow = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={13}
        className={
          i <= rating
            ? "fill-amber-400 text-amber-400"
            : "fill-slate-200 text-slate-200"
        }
      />
    ))}
  </div>
);

const ReseñaCard = ({ r }) => (
  <div className="bg-brand-surface rounded-2xl p-6 border border-slate-200 hover:border-brand-accent hover:shadow-md transition-all cursor-pointer">
    <div className="flex items-start gap-3 mb-3">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 shrink-0">
        <img
          src={r.img}
          alt={r.nombre}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-sm text-brand-text-primary">
          {r.nombre}
        </h3>
        <StarRow rating={r.rating} />
      </div>
      <span className="text-xs text-brand-text-secondary shrink-0">
        {r.fecha}
      </span>
    </div>
    <p className="text-sm text-brand-text-secondary mb-2 leading-relaxed">
      {r.comentario}
    </p>
    <p className="text-xs text-brand-accent font-medium">
      Trabajo: {r.trabajo}
    </p>
  </div>
);

const Reseñas = () => {
  return (
    <DashboardLayout
      activePage="reseñas"
      pageTitle="Reseñas"
      pageSubtitle="Las opiniones que dejaste sobre los profesionales"
    >
      <div className="max-w-4xl ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 b">
          {reseñas.map((r) => (
            <ReseñaCard key={r.id} r={r} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reseñas;
