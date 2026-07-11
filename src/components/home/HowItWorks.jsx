import React from "react";
import { Search, UserCheck, MessageSquare, BadgeCheck } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Buscá",
    description:
      "Encontrá profesionales por categoría o publicá tu trabajo para recibir propuestas.",
    icon: Search,
  },
  {
    number: 2,
    title: "Elegí",
    description:
      "Compará perfiles verificados, lee reseñas reales y elegí al mejor profesional.",
    icon: UserCheck,
  },
  {
    number: 3,
    title: "Contactá",
    description:
      "Chateá directamente, acordá presupuesto y fecha sin salir de la plataforma.",
    icon: MessageSquare,
  },
  {
    number: 4,
    title: "Contratá",
    description:
      "Realizá el pago seguro y recibí el servicio. Al finalizar, dejá tu reseña.",
    icon: BadgeCheck,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-slate-100 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
            Cómo funciona Ponos
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-500 md:text-2xl">
            Contratar un profesional nunca fue tan fácil y seguro
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-slate-300 md:block" />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <article
                key={number}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-sky-100">
                  <Icon className="text-brand-accent-hover" size={36} />
                  <span className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-white">
                    {number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-950">{title}</h3>

                <p className="mt-3 max-w-xs text-base leading-8 text-slate-500">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
