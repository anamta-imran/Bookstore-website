import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Book from "../components/Book";
import Newsletter from "../components/Newsletter";

const categories = [
  { name: "Fiction", blurb: "Stories that linger", image: "/alchemist2.jpg" },
  { name: "Fantasy", blurb: "Worlds beyond the map", image: "/hobbit.jpg" },
  { name: "Finance", blurb: "Clarity with money", image: "/money.jpg" },
  { name: "Self Help", blurb: "Small shifts, big change", image: "/atomic.jpg" },
  { name: "Romance", blurb: "Timeless affection", image: "/pride.jpg" },
  { name: "Thriller", blurb: "Twists after midnight", image: "/silent.jpg" },
];

function Home({ books }) {
  const featured = books.slice(0, 4);
  const popular = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const bestSellers = books.filter((b) => b.rating >= 4.8).slice(0, 4);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Featured
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Handpicked for your shelf
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted sm:text-base">
              Standout titles our readers return to again and again.
            </p>
          </div>
          <Link
            to="/books"
            className="text-sm font-medium text-forest underline-offset-4 transition hover:underline"
          >
            View all books
          </Link>
        </div>
        <Book data={featured} />
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Browse
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Shop by category
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted sm:text-base">
              Find the right mood — then wander from there.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/books?genre=${encodeURIComponent(cat.name)}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <img
                  src={cat.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/70 sm:text-sm">
                    {cat.blurb}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Popular
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Readers are loving these
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted sm:text-base">
              Highest-rated picks from our current collection.
            </p>
          </div>
          <Link
            to="/sellers"
            className="text-sm font-medium text-forest underline-offset-4 transition hover:underline"
          >
            See best sellers
          </Link>
        </div>
        <Book data={popular} />
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/harry.jpg"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-forest/90" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20">
          <div className="max-w-xl text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Limited offers
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Season of great reads — up to 20% off selected titles
            </h2>
            <p className="mt-4 text-sm text-white/70 sm:text-base">
              Stock your shelf with bestsellers and quiet classics while the
              offer lasts.
            </p>
          </div>
          <Link
            to="/sellers"
            className="inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-forest transition hover:bg-paper"
          >
            Shop Best Sellers
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Best Sellers
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            The ones everyone asks for
          </h2>
          <p className="mt-2 max-w-lg text-sm text-muted sm:text-base">
            Top-rated titles with the strongest demand in our store.
          </p>
        </div>
        <Book data={bestSellers} />
      </section>

      <Newsletter />
    </>
  );
}

export default Home;
