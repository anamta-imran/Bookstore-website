import { Link } from "react-router-dom";
import Book from "../components/Book";

const BestSellers = ({ books }) => {
  const sellers = [...books]
    .filter((b) => b.rating >= 4.8)
    .sort((a, b) => b.rating - a.rating);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Top picks
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Best Sellers
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Explore the books loved by thousands of readers — timeless classics,
          modern favorites, and titles that rarely leave our shelves.
        </p>
      </div>

      <Book data={sellers} showDescription />

      <div className="mt-14 rounded-2xl border border-line bg-surface px-6 py-10 text-center sm:px-10">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          Looking for something specific?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Browse the full catalog or jump into a category that matches your mood.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/books"
            className="rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-mid"
          >
            Shop All Books
          </Link>
          <Link
            to="/catogries"
            className="rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-ink-soft transition hover:border-forest/30 hover:text-forest"
          >
            Explore Categories
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
