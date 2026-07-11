import { categories } from "./data/constants";

const Category = ({ onSelectCategory }) => {
  return (
    <section className="bg-slate-100 px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl mb-2">
          Explorá por categoría
        </h2>
        <p className="text-lg text-slate-500 mb-10">
          Encontrá el profesional que necesitás entre nuestras categorías de
          servicios
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map(({ id, label, description, icon: Icon }) => (
            <article
              key={id}
              onClick={() => onSelectCategory(id)}
              className="rounded-3xl border bg-white border-slate-200 px-6 py-8 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-blue-300 cursor-pointer"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary">
                <Icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-950">{label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
