import { categories, professionals } from "./data/constants";
import Filter from "./Filter";
import ProfessionalCard from "./sub-components/ProfessionalCard";

const ResultsView = ({
  selectedCategory,
  onSelectCategory,
  onBack,
  searchText,
  sortBy,
  onSortChange,
  minRating,
  onMinRatingChange,
  onlyAvailable,
  onOnlyAvailableChange,
}) => {
  const activeCat = categories.find((c) => c.id === selectedCategory);
  const ActiveIcon = activeCat?.icon;

  const filtered = professionals
    .filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (
        searchText.length > 2 &&
        !p.name.toLowerCase().includes(searchText.toLowerCase()) &&
        !p.title.toLowerCase().includes(searchText.toLowerCase())
      )
        return false;
      if (p.rating < minRating) return false;
      if (onlyAvailable && !p.available) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return 0;
    });

  return (
    <section className="bg-slate-100 px-4 py-8 md:py-16 md:px-6 min-h-screen">
      <div className="mx-auto max-w-7xl">

        {/* Header — stacks nicely on mobile */}
        <div className="flex flex-col gap-3 mb-6 md:mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors bg-transparent border-none cursor-pointer py-1 px-0 w-fit"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Volver
          </button>

          {activeCat && (
            <div className="flex items-center gap-2 flex-wrap">
              {ActiveIcon && (
                <div className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl bg-brand-primary shrink-0">
                  <ActiveIcon className="text-white" size={16} />
                </div>
              )}
              <h2 className="text-xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                {activeCat.label}s en Buenos Aires
              </h2>
              <span className="text-xs md:text-sm text-slate-500 font-medium bg-white border border-slate-200 px-2.5 py-1 rounded-full shadow-sm shrink-0">
                {filtered.length} disponibles
              </span>
            </div>
          )}
        </div>

        <Filter
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          sortBy={sortBy}
          onSortChange={onSortChange}
          minRating={minRating}
          onMinRatingChange={onMinRatingChange}
          onlyAvailable={onlyAvailable}
          onOnlyAvailableChange={onOnlyAvailableChange}
        />

        <div className="flex flex-col gap-4">
          {filtered.length > 0 ? (
            filtered.map((pro, i) => (
              <ProfessionalCard key={pro.id} pro={pro} index={i} />
            ))
          ) : (
            <div className="text-center py-20 text-slate-400 text-base">
              <div className="text-5xl mb-4">🔍</div>
              No encontramos profesionales con estos filtros.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default ResultsView;
