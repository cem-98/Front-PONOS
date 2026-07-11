import React from "react";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";
import { Image } from "lucide-react";

const categories = [
  "Seleccioná una categoría",
  "Plomería",
  "Electricidad",
  "Gasista",
  "Carpintería",
  "Pintura",
  "Albañilería",
  "Cerrajería",
  "Aire Acondicionado",
  "Jardinería",
  "Limpieza",
  "Mudanzas",
  "Otro",
];

const InputField = ({ label, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-brand-text-primary">
      {label}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const Post = () => {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col">
      <Nav />

      <div className="max-w-2xl mx-auto w-full px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-brand-text-primary tracking-tight mb-2">
            Publicar un Trabajo
          </h1>
          <p className="text-brand-text-secondary text-base">
            Completá los detalles y recibí propuestas de profesionales
            verificados
          </p>
        </div>

        <div className="bg-brand-surface rounded-3xl border border-slate-200 shadow-sm p-8 flex flex-col gap-6">
          <InputField label="Título del trabajo" required>
            <input
              type="text"
              placeholder="Ej: Reparación de fuga en baño"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent transition-all"
            />
          </InputField>

          <InputField label="Categoría" required>
            <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent transition-all">
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </InputField>

          <InputField label="Descripción del trabajo" required>
            <textarea
              rows={5}
              placeholder="Incluí detalles específicos para ayudar a los profesionales a entender tu necesidad"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent transition-all resize-none"
            />
          </InputField>

          <InputField label="Ubicación" required>
            <input
              type="text"
              placeholder="Ej: Palermo, CABA"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent transition-all"
            />
          </InputField>

          <InputField label="Presupuesto estimado">
            <input
              type="number"
              placeholder="$ 0.000"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent transition-all"
            />
          </InputField>

          <InputField label="Agregar fotos">
            <input
              type="file"
              id="fileUpload"
              accept="image/*"
              className="hidden"
            />
            <label
              htmlFor="fileUpload"
              className="w-full h-36 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer bg-brand-bg-light hover:border-brand-accent hover:bg-cyan-50 transition-all"
            >
              <Image size={24} className="text-brand-text-secondary" />
              <span className="text-sm text-brand-text-secondary">
                Hacé clic para subir una imagen
              </span>
            </label>
          </InputField>

          <div className="flex gap-3 pt-2">
            <button className="flex-1 border border-slate-200 bg-brand-surface hover:bg-brand-bg-light text-brand-text-primary py-3 rounded-xl text-sm font-semibold transition-colors">
              Guardar como borrador
            </button>
            <button className="flex-1 bg-brand-accent hover:bg-brand-accent-hover text-white py-3 rounded-xl text-sm font-semibold transition-colors">
              Publicar trabajo
            </button>
          </div>
        </div>

        <div className="mt-6 bg-brand-surface rounded-2xl border border-slate-200 p-6">
          <h3 className="text-base font-bold text-brand-text-primary mb-3">
            ¿Qué sucede después?
          </h3>
          <ul className="flex flex-col gap-2">
            {[
              "Los profesionales verificados recibirán tu solicitud",
              "Recibirás propuestas con presupuestos y disponibilidad",
              "Podrás comparar perfiles, reseñas y elegir el mejor para vos",
              "Coordiná los detalles directamente con el profesional elegido",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-brand-text-secondary"
              >
                <span className="mt-0.5 w-4 h-4 rounded-full bg-brand-accent/10 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Post;
