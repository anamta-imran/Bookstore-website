import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Book from "../components/Book";

const Books = ({ books }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const initialGenre = searchParams.get("genre") || "All";
  const [sort, setSort] = useState("featured");

  const genres = useMemo(
    () => ["All", ...Array.from(new Set(books.map((b) => b.genre)))],
    [books]
  );

  const query = initialQ;
  const genre = genres.includes(initialGenre) ? initialGenre : "All";

  const filtered = useMemo(() => {
    let list = [...books];

    if (genre !== "All") {
      list = list.filter((b) => b.genre === genre);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "title":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return list;
  }, [books, genre, query, sort]);

  const updateParams = (next) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "All") params.delete(key);
      else params.set(key, value);
    });
    setSearchParams(params);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Shop
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Browse the collection
        </h1>
        <p className="mt-3 text-muted">
          Search, filter, and sort through our curated bookshelf.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => updateParams({ genre: g })}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                genre === g
                  ? "bg-forest text-white"
                  : "border border-line text-ink-soft hover:border-forest/30 hover:text-forest"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative min-w-[200px] flex-1">
            <span className="sr-only">Search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => updateParams({ q: e.target.value })}
              placeholder="Search books..."
              className="w-full rounded-full border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-forest/40 focus:ring-2 focus:ring-forest/15"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <span className="shrink-0">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-forest/40"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mb-6 text-sm text-muted">
        Showing <span className="font-medium text-ink">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "book" : "books"}
        {genre !== "All" ? ` in ${genre}` : ""}
        {query ? ` for “${query}”` : ""}
      </p>

      <Book data={filtered} />
    </section>
  );
};

export default Books;
