import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Star,
  MapPin,
} from "lucide-react";

const professionals = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    job: "Plomero",
    rating: 4.9,
    reviews: 127,
    location: "Palermo, CABA",
    price: "$2500",
    description:
      "Plomero profesional con más de 15 años de experiencia. Especializado en reparaciones de emergencia y renovaciones de baños completos.",
    jobs: 245,
    radius: "15km",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
    highlighted: false,
  },
  {
    id: 2,
    name: "María González",
    job: "Electricista",
    rating: 4.8,
    reviews: 89,
    location: "Belgrano, CABA",
    price: "$3000",
    description:
      "Electricista matriculada con amplia experiencia en instalaciones residenciales y comerciales. Trabajo con garantía.",
    jobs: 178,
    radius: "20km",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    highlighted: true,
  },
  {
    id: 3,
    name: "Roberto Fernández",
    job: "Gasista",
    rating: 5,
    reviews: 203,
    location: "Caballito, CABA",
    price: "$3500",
    description:
      "Gasista matriculado. Instalaciones, reparaciones y mantenimiento preventivo de sistemas de gas natural y envasado.",
    jobs: 312,
    radius: "25km",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    highlighted: false,
  },
  {
    id: 4,
    name: "Ana Martínez",
    job: "Pintor",
    rating: 4.7,
    reviews: 64,
    location: "Recoleta, CABA",
    price: "$2000",
    description:
      "Pintora profesional especializada en técnicas decorativas y acabados de alta calidad. Trabajo limpio y prolijo.",
    jobs: 98,
    radius: "18km",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    highlighted: false,
  },
];

const Professional = () => {
  return (
    <section className="bg-slate-100 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
              Profesionales destacados
            </h2>
            <p className="mt-3 text-lg text-slate-500">
              Los mejor calificados por nuestra comunidad de clientes
            </p>
          </div>

          <button className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 md:self-auto">
            Ver todos
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {professionals.map((professional) => (
            <article
              key={professional.id}
              className={`rounded-3xl border bg-white p-6 shadow-sm ${
                professional.highlighted
                  ? "border-brand-accent"
                  : "border-slate-200"
              }`}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <img
                      src={professional.image}
                      alt={professional.name}
                      className="h-18 w-18 rounded-2xl object-cover"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-2xl font-bold text-slate-950">
                          {professional.name}
                        </h3>

                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-medium text-brand-accent">
                          <BadgeCheck size={14} />
                          Verificado
                        </span>
                      </div>

                      <p className="mt-1 text-base text-slate-500">
                        {professional.job}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Star
                            size={16}
                            className="fill-amber-400 text-amber-400"
                          />
                          <span className="font-semibold text-slate-800">
                            {professional.rating}
                          </span>
                          ({professional.reviews})
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <MapPin size={16} />
                          {professional.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-3xl font-extrabold text-slate-950">
                      {professional.price}
                      <span className="ml-1 text-base font-normal text-slate-500">
                        /hora
                      </span>
                    </p>
                  </div>
                </div>

                <p className="max-w-2xl text-base leading-7 text-slate-500">
                  {professional.description}
                </p>

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-green-500" />
                        {professional.jobs} trabajos
                      </span>
                      <span>Radio: {professional.radius}</span>
                    </div>

                    <div className="flex gap-3">
                      <button className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50">
                        Ver Perfil
                      </button>

                      <button className="inline-flex items-center gap-2 rounded-xl bg-brand-accent hover:bg-brand-accent-hover px-4 py-2.5 text-sm font-semibold text-white transition-colors">
                        <MessageCircle size={16} />
                        Contactar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Professional;
