import { Link } from "react-router-dom";

const categories = [
  { name: "Fiction", description: "Literary journeys and unforgettable characters", image: "/alchemist2.jpg" },
  { name: "Romance", description: "Love stories from quiet to sweeping", image: "/pride.jpg" },
  { name: "Fantasy", description: "Epic worlds, magic, and adventure", image: "/hobbit.jpg" },
  { name: "Self Help", description: "Practical wisdom for everyday growth", image: "/atomic.jpg" },
  { name: "Finance", description: "Money mindsets and wealth fundamentals", image: "/money.jpg" },
  { name: "Thriller", description: "Suspense that keeps pages turning", image: "/silent.jpg" },
  { name: "Business", description: "Ideas for builders and leaders", image: "/richdad.jpg" },
  { name: "Mystery", description: "Clues, secrets, and clever twists", image: "/gatsby.jpg" },
];

const Catogries = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Discover
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Book Categories
        </h1>
        <p className="mt-4 text-base text-muted">
          Browse by genre and discover your next great read.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/books?genre=${encodeURIComponent(category.name)}`}
            className="group overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_18px_40px_-24px_rgba(30,61,50,0.45)]"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={category.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-forest">
                {category.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {category.description}
              </p>
              <span className="mt-4 inline-flex text-sm font-medium text-forest">
                Explore →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Catogries;
