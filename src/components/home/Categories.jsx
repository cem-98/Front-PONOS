import React from "react";
import {
  Wrench,
  Zap,
  Flame,
  Hammer,
  Paintbrush,
  Building2,
  KeyRound,
  Thermometer,
} from "lucide-react";

const categories = [
  {
    title: "Plomero",
    description: "Reparaciones de cañerías, griferías y desagües",
    icon: Wrench,
  },
  {
    title: "Electricista",
    description: "Instalaciones eléctricas y reparaciones",
    icon: Zap,
  },
  {
    title: "Gasista",
    description: "Instalación y mantenimiento de gas",
    icon: Flame,
  },
  {
    title: "Carpintero",
    description: "Muebles a medida y reparaciones",
    icon: Hammer,
  },
  {
    title: "Pintor",
    description: "Pintura interior y exterior",
    icon: Paintbrush,
  },
  {
    title: "Albañil",
    description: "Construcción y reformas",
    icon: Building2,
  },
  {
    title: "Cerrajero",
    description: "Apertura de puertas y cambio de cerraduras",
    icon: KeyRound,
  },
  {
    title: "Aire Acondicionado",
    description: "Instalación y mantenimiento de AC",
    icon: Thermometer,
  },
];

const Categories = () => {
  return (
    <section className="bg-slate-100 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Explorá por categoría
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600 md:text-2xl">
            Encontrá el profesional que necesitás entre nuestras categorías de
            servicios
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-3xl border bg-white border-slate-200 px-6 py-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary">
                <Icon className="text-white" size={28} />
              </div>

              <h3 className="text-2xl font-bold text-slate-950">{title}</h3>

              <p className="mt-3 text-base leading-7 text-slate-500">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
