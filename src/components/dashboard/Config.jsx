import React from "react";
import DashboardLayout from "./DashboardLayout";

const InputField = ({ label, type = "text", value, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-brand-text-primary mb-1.5">
      {label}
    </label>
    <input
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-brand-text-primary bg-brand-bg-light outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all"
    />
  </div>
);

const Config = () => {
  return (
    <DashboardLayout
      activePage="config"
      pageTitle="Configuración"
      pageSubtitle="Ajustá tu cuenta y preferencias"
    >
      <div className="max-w-xl">
        <div className="bg-brand-surface rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
            <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center">
              <span className="text-brand-accent font-bold text-sm">JP</span>
            </div>
            <div>
              <h3 className="font-bold text-brand-text-primary">Juan Pérez</h3>
              <p className="text-xs text-brand-text-secondary">Cliente</p>
            </div>
          </div>

          <h3 className="text-base font-bold text-brand-text-primary mb-5">
            Datos Personales
          </h3>

          <div className="flex flex-col gap-4">
            <InputField label="Nombre" value="Juan" />
            <InputField label="Apellido" value="Pérez" />
            <InputField
              label="Email"
              type="email"
              value="juan.perez@email.com"
            />
            <InputField label="Teléfono" type="tel" value="+54 11 1234-5678" />
            <InputField
              label="Dirección"
              value="Av. Sta. Fe, C1425 Cdad. Autónoma de Buenos Aires"
            />
          </div>

          <button className="w-full mt-6 bg-brand-accent hover:bg-brand-accent-hover text-white py-3 rounded-xl text-sm font-semibold transition-colors">
            Guardar cambios
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Config;
