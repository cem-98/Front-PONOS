import React from "react";
import { Phone, Video, EllipsisVertical } from "lucide-react";

const ChatHeader = ({ contacto }) => {
  return (
    <div className="flex items-center justify-between px-5 py-4 bg-brand-primary border-b border-slate-700 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-300 shrink-0">
          <img
            src={contacto.img}
            alt={contacto.nombre}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-bold text-lg text-white">{contacto.nombre}</h2>
          <span className="text-xs text-green-300">{contacto.estado}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-slate-300">
        <button className="hover:text-brand-accent transition-colors">
          <Phone size={18} />
        </button>
        <button className="hover:text-brand-accent transition-colors">
          <Video size={18} />
        </button>
        <button className="hover:text-brand-accent transition-colors">
          <EllipsisVertical size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
