import React from "react";
import { EllipsisVertical, Search } from "lucide-react";

const Sidebar = ({ contactos, onSeleccionar, idActivo }) => {
  return (
    <div className="flex flex-col h-screen w-72 bg-brand-primary border-r border-slate-700 shrink-0 pt-16 md:pt-0">
      <div className="px-4 py-5 border-b border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-bold text-white">Mensajes</h1>
          <button className="text-slate-400 hover:text-brand-accent transition-colors">
            <EllipsisVertical size={18} />
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar conversaciones"
            className="w-full pl-9 pr-4 py-2 bg-slate-700 text-sm text-white placeholder-slate-400 rounded-lg outline-none focus:ring-2 focus:ring-brand-accent transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto
        [&::-webkit-scrollbar]:w-1.5
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:bg-slate-600
        [&::-webkit-scrollbar-thumb]:rounded-full
        hover:[&::-webkit-scrollbar-thumb]:bg-brand-accent">
        {contactos.map((c) => (
          <div
            key={c.id}
            onClick={() => onSeleccionar(c)}
            className={`flex items-center gap-3 px-4 py-4 cursor-pointer border-b border-slate-700 transition-colors
              ${idActivo === c.id ? "bg-slate-700" : "hover:bg-slate-800"}`}
          >
            <img
              src={c.img}
              alt={c.nombre}
              className="w-11 h-11 rounded-full object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="font-semibold text-sm text-white truncate">{c.nombre}</span>
                <span className="text-xs text-slate-400 shrink-0 ml-2">{c.hora}</span>
              </div>
              <p className={`text-xs truncate ${idActivo === c.id ? "text-brand-accent" : "text-slate-400"}`}>
                {c.msg}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
