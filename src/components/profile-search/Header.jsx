const Header = ({ searchText, onSearchChange }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-8 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center gap-4 h-16">
        <span className="font-extrabold text-2xl tracking-tight text-brand-primary">
          Ponos
        </span>

        <div className="flex-1 flex items-center gap-2 bg-brand-bg border border-gray-200 rounded-lg px-4 h-10">
          <svg
            className="w-4 h-4 text-gray-400 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="¿Qué servicio necesitás?"
            className="flex-1 bg-transparent outline-none text-sm text-brand-primary placeholder-gray-400 font-sans"
          />
        </div>

        <div className="flex items-center gap-1.5 text-brand-secondary text-sm font-medium px-3 py-2 rounded-lg border border-gray-200 bg-white">
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Buenos Aires
        </div>

        <button className="bg-brand-accent hover:bg-brand-accent-hover text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
          Buscar
        </button>
      </div>
    </div>
  );
};

export default Header;
