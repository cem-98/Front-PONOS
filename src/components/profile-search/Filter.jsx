import { categories } from "./data/constants";

const ratingOptions = [
  { value: 0,   label: "Todas"   },
  { value: 4,   label: "★ 4+"   },
  { value: 4.5, label: "★ 4.5+" },
  { value: 5,   label: "★ 5"    },
];

const Filter = ({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  minRating,
  onMinRatingChange,
  onlyAvailable,
  onOnlyAvailableChange,
}) => {
  return (
    <div className="flex flex-col gap-3 mb-8">

      {/* Row 1: sort + rating chips + available */}
      <div className="flex flex-wrap gap-2 items-center">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="text-sm font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 cursor-pointer outline-none shadow-sm"
        >
          <option value="relevance">Relevancia</option>
          <option value="rating">Mejor calificados</option>
          <option value="price_asc">Menor precio</option>
          <option value="price_desc">Mayor precio</option>
        </select>

        {ratingOptions.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onMinRatingChange(minRating === value ? 0 : value)}
            className={`text-sm font-semibold px-3 py-2 rounded-xl border transition-all duration-150 cursor-pointer shadow-sm
              ${minRating === value
                ? "border-brand-accent bg-blue-50 text-brand-accent"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
          >
            {label}
          </button>
        ))}

        <button
          onClick={() => onOnlyAvailableChange(!onlyAvailable)}
          className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-xl border transition-all duration-150 cursor-pointer shadow-sm
            ${onlyAvailable
              ? "border-green-400 bg-green-50 text-green-800"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Solo disponibles
        </button>
      </div>

      {/* Row 2: category icon switcher — horizontally scrollable on mobile */}
      <div className="overflow-x-auto pb-1 -mx-1">
        <div className="flex gap-1.5 px-1 w-max">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onSelectCategory(id)}
              title={label}
              className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-150 border shadow-sm shrink-0
                ${selectedCategory === id
                  ? "border-brand-accent bg-brand-accent text-white"
                  : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                }`}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Filter;
