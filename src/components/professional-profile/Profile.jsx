import React, { useState } from "react";
import {
  Star, Award, Clock, MapPin, CircleCheckBig,
  DollarSign, MessageCircle, Phone, Share2, Heart, ChevronUp, ChevronDown,
} from "lucide-react";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";

const services = [
  { title: "Reparaciones de emergencia",  desc: "Atención 24/7 para pérdidas, obstrucciones y roturas"                        },
  { title: "Mantenimiento preventivo",    desc: "Revisiones periódicas de averías y mantenimiento de las instalaciones"        },
  { title: "Destapaciones y desagües",    desc: "Limpieza de cañerías, cloacas y desagües"                                    },
  { title: "Instalaciones sanitarias",    desc: "Colocación de cañerías, artefactos y accesorios"                             },
  { title: "Cocina y baño",              desc: "Reformas y conexiones de grifería, piletas, inodoros y duchas"                },
  { title: "Filtraciones y pérdidas",    desc: "Reparación de humedades, goteras y pérdidas ocultas"                          },
];

const gallery = [
  { src: "/imagenes-ponos/baño.jpg",       alt: "Renovación de baño completo"   },
  { src: "/imagenes-ponos/cocina.jpg",     alt: "Instalación de cocina"         },
  { src: "/imagenes-ponos/griferia.jpg",   alt: "Instalación de grifería"       },
  { src: "/imagenes-ponos/cañerias.jpg",   alt: "Reparación de cañerías"        },
  { src: "/imagenes-ponos/sanitarios.jpg", alt: "Instalación de sanitarios"     },
  { src: "/imagenes-ponos/calefon.jpg",    alt: "Instalación de calefones"      },
];

const reviews = [
  { name: "María González", date: "Hace 2 semanas", title: "Reparación de pérdida urgente",  rating: 5, text: "Excelente profesional. Vino en menos de una hora cuando tuve una pérdida importante. Solucionó el problema rápido y dejó todo impecable. Super recomendable."   },
  { name: "Juan Pérez",     date: "Hace 1 mes",     title: "Instalación de baño",            rating: 5, text: "Carlos instaló el baño completo de mi departamento. Trabajo prolijo, llegó puntual todos los días y el precio fue muy razonable. Muy satisfecho con el resultado." },
  { name: "Roberto Silva",  date: "Hace 1 mes",     title: "Destapación de cañerías",        rating: 5, text: "Muy buen trabajo. Destapó las cañerías del edificio que estaban muy complicadas. Tardó un poco más de lo estimado pero quedó todo funcionando perfecto."           },
  { name: "Laura Gómez",   date: "Hace 2 meses",   title: "Cambio de calefón",              rating: 4, text: "Profesional serio y responsable. Me asesoró sobre qué calefón comprar y lo instaló perfectamente. Explicó todo el funcionamiento y dejó garantía escrita."        },
];

const StarRow = ({ rating, size = "sm" }) => {
  const sz = size === "sm" ? "size-3.5" : "size-5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${sz} ${i <= rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
      ))}
    </div>
  );
};

const StatBadge = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="rounded-xl bg-brand-primary p-2.5">
      <Icon className="text-brand-accent" size={18} />
    </div>
    <div>
      <p className="text-xs text-brand-text-secondary">{label}</p>
      <p className="font-bold text-sm text-brand-text-primary">{value}</p>
    </div>
  </div>
);

const Profile = () => {
  const [contactPanelOpen, setContactPanelOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-bg-light pb-20 md:pb-0">
      <Nav />

      <div className="mx-auto flex w-full max-w-6xl items-start gap-6 px-4 py-8 flex-col md:flex-row">

        {/* ── Left column ── */}
        <div className="flex w-full min-w-0 flex-1 flex-col gap-6 md:max-w-2xl">

          {/* Hero card */}
          <div className="rounded-3xl bg-brand-surface shadow-sm border border-slate-200">
            <div className="flex flex-col gap-6 p-6 md:p-8 sm:flex-row sm:items-start">
              <img
                src="/imagenes-ponos/plomero-a.jpg"
                alt="Carlos Rodríguez"
                className="h-24 w-24 md:h-36 md:w-36 shrink-0 rounded-2xl object-cover"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <div>
                  <h1 className="text-xl md:text-2xl font-extrabold text-brand-text-primary">Carlos Rodríguez</h1>
                  <p className="text-brand-text-secondary text-sm mt-1">Plomero Profesional Matriculado</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <StarRow rating={4} size="md" />
                  <span className="font-bold text-brand-text-primary">4.9</span>
                  <span className="text-brand-text-secondary text-sm">(127 reseñas)</span>
                </div>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  <StatBadge icon={Award}  label="Experiencia"  value="15 años"       />
                  <StatBadge icon={Clock}  label="Responde en"  value="30 min"        />
                  <StatBadge icon={MapPin} label="Ubicación"    value="Palermo, CABA" />
                </div>
              </div>
            </div>
          </div>

          {/* Acerca de mí */}
          <section className="rounded-3xl bg-brand-surface border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-brand-text-primary">Acerca de mí</h2>
            <div className="flex flex-col gap-3 text-brand-text-secondary leading-relaxed text-sm">
              <p>Soy Carlos Rodríguez, plomero matriculado con más de 15 años de experiencia en el rubro. Me especializo en instalaciones sanitarias, reparaciones de emergencia y mantenimiento preventivo tanto en hogares como en comercios.</p>
              <p>Atiendo por Palermo y zonas aledañas de CABA. Priorizo la comunicación con el cliente: te explico qué pasó, qué opciones hay y cuánto puede costar antes de avanzar con la tarea.</p>
            </div>
          </section>

          {/* Servicios */}
          <section className="rounded-3xl bg-brand-surface border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-brand-text-primary">Servicios ofrecidos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {services.map(({ title, desc }) => (
                <div key={title} className="flex gap-3 p-4 rounded-xl hover:bg-brand-bg-light transition-colors">
                  <CircleCheckBig className="text-brand-accent bg-brand-primary rounded-full shrink-0 mt-0.5" size={20} />
                  <div>
                    <h3 className="font-semibold text-sm text-brand-text-primary">{title}</h3>
                    <p className="text-xs text-brand-text-secondary mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Galería */}
          <section className="rounded-3xl bg-brand-surface border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-brand-text-primary">Galería de trabajos</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {gallery.map(({ src, alt }) => (
                <div key={alt} className="relative aspect-square rounded-xl overflow-hidden bg-slate-200 group cursor-pointer">
                  <img src={src} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/50 transition-all duration-300 flex items-end p-3">
                    <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">{alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-brand-surface border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-brand-text-primary">Reseñas de clientes</h2>
            <div className="flex flex-col divide-y divide-slate-200">
              {reviews.map(({ name, date, title, rating, text }) => (
                <div key={name} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-semibold text-sm text-brand-text-primary">{name}</h3>
                      <p className="text-xs text-brand-text-secondary">{date}</p>
                    </div>
                    <StarRow rating={rating} />
                  </div>
                  <p className="text-xs font-semibold text-brand-accent mb-2">{title}</p>
                  <p className="text-sm text-brand-text-secondary leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="hidden md:flex w-full max-w-sm flex-col gap-4 sticky top-24">
          <div className="rounded-3xl bg-brand-surface border border-slate-200 p-8 shadow-sm">
            <div className="flex items-baseline gap-2 mb-1">
              <h3 className="text-3xl font-extrabold text-brand-text-primary">$2500</h3>
              <p className="text-brand-text-secondary">/hora</p>
            </div>
            <p className="text-xs text-brand-text-secondary mb-6">Precio orientativo</p>

            <div className="flex items-start gap-2 text-brand-text-secondary mb-6">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-accent" />
              <div>
                <p className="font-medium text-sm text-brand-text-primary">Palermo, CABA</p>
                <p className="text-xs text-brand-text-secondary">Zona de cobertura</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-6">
              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent hover:bg-brand-accent-hover px-4 py-3 text-sm font-semibold text-white transition-colors">
                <MessageCircle size={16} />
                Enviar mensaje
              </button>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-brand-surface hover:bg-brand-bg-light px-4 py-3 text-sm font-semibold text-brand-text-primary transition-colors">
                <Phone size={16} />
                Llamar ahora
              </button>
            </div>

            <div className="flex gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-brand-surface hover:bg-brand-bg-light px-4 py-2.5 text-sm font-semibold text-brand-text-primary transition-colors">
                <Share2 size={15} />
                Compartir
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-brand-surface hover:bg-brand-bg-light px-4 py-2.5 text-sm font-semibold text-brand-text-primary transition-colors">
                <Heart size={15} />
                Guardar
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-brand-primary p-6 text-white">
            <h3 className="font-bold mb-2">¿Tenés un proyecto?</h3>
            <p className="text-sm text-slate-300 mb-4">Contactá a este profesional y recibí una respuesta rápida</p>
            <div className="flex items-center gap-2 text-sm text-brand-accent">
              <DollarSign size={16} />
              <p>Presupuesto sin cargo</p>
            </div>
          </div>
        </div>

      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40">

        <div className={`bg-brand-surface border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden ${contactPanelOpen ? "max-h-96" : "max-h-0"}`}>
          <div className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <div>
                <span className="text-2xl font-extrabold text-brand-text-primary">$2500</span>
                <span className="text-brand-text-secondary text-sm ml-1">/hora</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-brand-text-secondary">
                <MapPin size={13} className="text-brand-accent" />
                Palermo, CABA
              </div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent hover:bg-brand-accent-hover px-4 py-3 text-sm font-semibold text-white transition-colors">
              <MessageCircle size={16} />
              Enviar mensaje
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-brand-text-primary transition-colors">
              <Phone size={16} />
              Llamar ahora
            </button>
            <div className="flex gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-brand-text-primary transition-colors">
                <Share2 size={15} />
                Compartir
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-brand-text-primary transition-colors">
                <Heart size={15} />
                Guardar
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setContactPanelOpen(!contactPanelOpen)}
          className="w-full flex items-center justify-between px-5 py-4 bg-brand-primary text-white"
        >
          <div className="flex items-center gap-2">
            <MessageCircle size={18} />
            <span className="font-semibold text-sm">Contactar · $2500/hora</span>
          </div>
          {contactPanelOpen
            ? <ChevronDown size={18} />
            : <ChevronUp size={18} />
          }
        </button>

      </div>

      <Footer />
    </div>
  );
};

export default Profile;
