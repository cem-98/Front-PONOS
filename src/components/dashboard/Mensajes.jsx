import React from "react";
import DashboardLayout from "./DashboardLayout";
import pintura from "./img/pinturajpg.jpg";
import carpintero from "./img/carpintero.jpg";
import plomero from "./img/plomero.jpg";
import electricista from "./img/electricista.jpg";

const conversaciones = {
  nuevas: [
    {
      id: 1,
      nombre: "Carlos Rodríguez",
      img: plomero,
      msg: "Perfecto, paso mañana a las 10am...",
      hora: "Hace 2h",
      unread: 2,
    },
    {
      id: 2,
      nombre: "Ana García",
      img: electricista,
      msg: "Ya tengo los materiales listos para comenzar...",
      hora: "Hace 5h",
      unread: 1,
    },
  ],
  anteriores: [
    {
      id: 3,
      nombre: "Laura Martínez",
      img: pintura,
      msg: "Gracias a ustedes por confiar en mí. ✨",
      hora: "Hace 1 mes",
      unread: 0,
    },
    {
      id: 4,
      nombre: "Miguel Fernández",
      img: carpintero,
      msg: "Saludos.. Nos vemos allá 🖐",
      hora: "Hace 2 meses",
      unread: 0,
    },
  ],
};

const ConversacionCard = ({ c }) => (
  <div className="bg-brand-surface rounded-2xl p-5 border border-slate-200 hover:border-brand-accent hover:shadow-md transition-all cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 shrink-0">
        <img
          src={c.img}
          alt={c.nombre}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-sm text-brand-text-primary">
            {c.nombre}
          </h3>
          {c.unread > 0 && (
            <span className="w-5 h-5 bg-brand-accent text-white text-xs rounded-full flex items-center justify-center shrink-0 ml-2">
              {c.unread}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-brand-text-secondary truncate">{c.msg}</p>
          <span className="text-xs text-brand-text-secondary shrink-0">
            {c.hora}
          </span>
        </div>
      </div>
    </div>
  </div>
);

const Mensajes = () => {
  return (
    <DashboardLayout
      activePage="mensajes"
      pageTitle="Mensajes"
      pageSubtitle="Conversaciones con profesionales"
    >
      <div className="max-w-4xl flex flex-col gap-10">
        <section>
          <h2 className="text-base font-bold text-brand-text-primary mb-4">
            Mensajes nuevos
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {conversaciones.nuevas.map((c) => (
              <ConversacionCard key={c.id} c={c} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold text-brand-text-primary mb-4">
            Mensajes anteriores
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {conversaciones.anteriores.map((c) => (
              <ConversacionCard key={c.id} c={c} />
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Mensajes;
