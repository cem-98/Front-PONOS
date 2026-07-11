import React from "react";

const Chat = () => {
  return (
    <div className="flex-1 p-6 flex flex-col gap-4 bg-brand-bg-light overflow-y-auto">
      <div className="self-start max-w-[70%]">
        <div className="bg-brand-surface px-4 py-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-brand-text-primary border border-slate-200">
          Hola! Claro, puedo ayudarte. ¿Podés enviarme una foto del problema?
          <span className="block text-[10px] text-brand-text-secondary mt-1 text-right">
            10:18
          </span>
        </div>
      </div>

      <div className="self-end max-w-[70%]">
        <div className="bg-brand-primary text-white px-4 py-3 rounded-2xl rounded-tr-none shadow-sm text-sm">
          Sí claro, te mando la foto
          <span className="block text-[10px] text-slate-300 mt-1 text-right">
            10:20
          </span>
        </div>
      </div>

      <div className="self-end max-w-[70%] rounded-2xl overflow-hidden shadow-sm border-2 border-brand-primary">
        <div className="w-64 h-48 flex items-center justify-center bg-slate-200">
          <img
            src="../public/tmp/problema.jpg"
            alt="Problema"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="self-start max-w-[70%]">
        <div className="bg-brand-surface  px-4 py-2 rounded-2xl rounded-tl-none shadow-sm text-2xl  text-brand-accent border border-slate-200 ">
           <h2 class="font-bold animate-bounce [animation-delay:-0.3s]">. . .</h2>
          <span className="block text-[10px] text-brand-text-secondary mt-1 text-right">
            10:21
          </span>
        </div>
      </div>
    </div>
  );
};

export default Chat;
