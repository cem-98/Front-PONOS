import React, { useState } from "react";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import Chat from "./Chat";
import ChatInput from "./ChatInput";
import { PanelLeftOpen, PanelLeftClose } from "lucide-react";

const contactos = [
  {
    id: 1,
    nombre: "Carlos Rodríguez",
    img: "../public/avatars/carlos.jpg",
    estado: "En línea",
    hora: "10:20",
    msg: "Escribiendo . . .",
  },
  {
    id: 2,
    nombre: "Ana García",
    img: "../public/avatars/ana.jpg",
    estado: "Ayer",
    hora: "Ayer",
    msg: "Te envié el presupuesto por email",
  },
];

const ChatInterface = () => {
  const [seleccionado, setSeleccionado] = useState(contactos[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSeleccionar = (contacto) => {
    setSeleccionado(contacto);
    setSidebarOpen(false); // cierra el sidebar en mobile al seleccionar
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col">
      <Nav />

      <div className="flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 64px)" }}>

        {/* Overlay — solo mobile cuando sidebar está abierto */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed top-0 left-0 h-full z-30 transition-transform duration-300
          md:static md:translate-x-0 md:z-auto md:flex md:shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}>
          <Sidebar
            contactos={contactos}
            onSeleccionar={handleSeleccionar}
            idActivo={seleccionado.id}
          />
        </div>

        {/* Main chat area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center">
            {/* Toggle button — visible solo en mobile */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-3 text-white bg-brand-primary hover:bg-brand-accent transition-colors shrink-0"
              aria-label="Mostrar contactos"
            >
              {sidebarOpen
                ? <PanelLeftClose size={20} />
                : <PanelLeftOpen size={20} />
              }
            </button>
            <div className="flex-1">
              <ChatHeader contacto={seleccionado} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto
            [&::-webkit-scrollbar]:w-1.5
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-slate-300
            [&::-webkit-scrollbar-thumb]:rounded-full
            hover:[&::-webkit-scrollbar-thumb]:bg-brand-accent">
            <Chat />
          </div>

          <ChatInput />
        </main>
      </div>

    </div>
  );
};

export default ChatInterface;
