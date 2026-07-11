import React from "react";
import { Shield, Star, Clock, Search, MapPin, QrCode } from "lucide-react";

const Header = () => {
  return (
    <>
      <section className="bg-linear-to-b from-blue-50 via-white to-slate-100 px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-brand-accent/10 px-5 py-2 text-sm font-medium text-brand-accent">
            <Shield size={16} />
            <span>Profesionales verificados y confiables</span>
          </div>

          <h1 className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-slate-800 md:text-7xl">
            Encontrá al profesional
            <br />
            ideal para tu hogar
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-700 md:text-2xl">
            Conectá con plomeros, electricistas, gasistas y más profesionales
            verificados cerca tuyo. Reseñas reales, pagos seguros.
          </p>

          <div className="mt-10 w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-300/40">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-4 md:border-r md:border-slate-200">
                <Search className="text-slate-500" size={22} />
                <input
                  type="text"
                  placeholder="¿Qué servicio necesitás?"
                  className="w-full bg-transparent text-base text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-4">
                <MapPin className="text-slate-500" size={22} />
                <input
                  type="text"
                  placeholder="Tu ubicación"
                  className="w-full bg-transparent text-base text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <button className="rounded-xl bg-brand-accent hover:bg-brand-accent-hover px-8 py-4 text-base font-semibold text-white transition-colors">
                Buscar
              </button>
            </div>
          </div>

          <p className="mt-7 text-base text-slate-500">
            Popular:
            <span className="text-brand-accent pr-2"> Plomero</span>{" "}
            <span className="text-brand-accent pr-2">Electricista</span>{" "}
            <span className="text-brand-accent pr-2">Gasista</span>{" "}
            <span className="text-brand-accent">Cerrajero</span>
          </p>

          <div className="mt-20 grid w-full max-w-5xl grid-cols-1 gap-10 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <Shield className="text-green-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-950">
                100% Verificados
              </h3>
              <p className="mt-3 max-w-xs text-base leading-7 text-slate-500">
                Todos los profesionales pasan por verificación de identidad
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                <Star className="text-amber-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-950">
                Reseñas Reales
              </h3>
              <p className="mt-3 max-w-xs text-base leading-7 text-slate-500">
                Calificaciones de clientes que realmente contrataron
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-accent/10">
                <Clock className="text-brand-accent" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-950">
                Respuesta Rápida
              </h3>
              <p className="mt-3 max-w-xs text-base leading-7 text-slate-500">
                Recibí presupuestos en menos de 24 horas
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
