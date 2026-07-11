import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, MessageCircle, MapPin } from "lucide-react";
import Avatar from "./Avatar";
import StarRating from "./StarRating";

const ProfessionalCard = ({ pro, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`rounded-3xl border bg-white p-5 md:p-6 shadow-sm transition-all duration-200
        ${hovered ? "border-brand-accent shadow-md" : "border-slate-200"}`}
    >
      <div className="flex flex-col gap-4">

        {/* Top row */}
        <div className="flex items-start gap-3 md:gap-4">
          <Avatar name={pro.name} index={index} size="lg" />

          <div className="flex-1 min-w-0">
            {/* Name + price on same row */}
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="text-base md:text-xl font-bold text-slate-950 truncate">{pro.name}</h3>
                  {pro.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent/10 px-2 py-0.5 text-xs font-medium text-brand-accent shrink-0">
                      <BadgeCheck size={11} />
                      Verificado
                    </span>
                  )}
                </div>
                <p className="text-xs md:text-sm text-slate-500 mt-0.5">{pro.title}</p>
              </div>

              {/* Price — shrinks but stays visible */}
              <div className="shrink-0 text-right">
                <p className="text-lg md:text-2xl font-extrabold text-slate-950 leading-tight">
                  ${pro.price.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400">/hora</p>
              </div>
            </div>

            {/* Rating + location */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-1">
              <span className="inline-flex items-center gap-1.5">
                <StarRating rating={pro.rating} />
                <span className="font-semibold text-slate-800 text-xs">{pro.rating}</span>
                <span className="text-xs">({pro.reviews})</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs">
                <MapPin size={12} />
                {pro.location}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs md:text-sm leading-6 md:leading-7 text-slate-500">
          {pro.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {pro.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${pro.available ? "bg-green-500" : "bg-slate-300"}`} />
              <span className={pro.available ? "text-green-600 font-medium" : "text-slate-400"}>
                {pro.available ? "Disponible" : "Ocupado"}
              </span>
            </span>
            <span>{pro.jobs} trabajos</span>
            <span>Radio: {pro.radius}</span>
          </div>

          <div className="flex gap-2 shrink-0">
            <Link
              to={`/perfil/${pro.id}`}
              className="rounded-xl border border-slate-200 bg-white px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
            >
              Ver Perfil
            </Link>
            <Link
              to="/chat"
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-accent hover:bg-brand-accent-hover px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-white transition-colors"
            >
              <MessageCircle size={14} />
              Contactar
            </Link>
          </div>
        </div>

      </div>
    </article>
  );
};

export default ProfessionalCard;
