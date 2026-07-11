import React from "react";
import { User, Briefcase } from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-brand-primary px-4 py-20 text-white md:px-6">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-4xl font-extrabold md:text-5xl">
          Comenzá hoy mismo
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300 md:text-xl">
          Ya sea que busques un profesional o quieras ofrecer tus servicios,
          Ponos es tu plataforma
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-left backdrop-blur-sm">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <User size={26} />
            </div>

            <h3 className="text-2xl font-bold">Soy Cliente</h3>

            <p className="mt-3 text-base leading-7 text-slate-300">
              Encontrá profesionales verificados para cualquier trabajo en tu
              hogar. Registrate gratis y publicá tu primer trabajo.
            </p>

            <button className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-semibold text-brand-primary transition hover:bg-slate-100">
              Registrarme como Cliente
            </button>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-left backdrop-blur-sm">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <Briefcase size={26} />
            </div>

            <h3 className="text-2xl font-bold">Soy Profesional</h3>

            <p className="mt-3 text-base leading-7 text-slate-300">
              Llegá a más clientes y hacé crecer tu negocio. Creá tu perfil,
              verificá tu identidad y empezá a recibir trabajos.
            </p>

            <button className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-semibold text-brand-primary transition hover:bg-slate-100">
              Registrarme como Profesional
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
