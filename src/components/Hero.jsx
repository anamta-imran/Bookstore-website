import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-[min(92vh,820px)] overflow-hidden bg-ink">
      <img
        src="/hero2.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />

      <div className="relative mx-auto flex min-h-[min(92vh,820px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-xl text-white">
          <p className="animate-fade-up font-display text-2xl font-medium tracking-wide text-brass-soft sm:text-3xl">
            BookVerse
          </p>
          <h1 className="animate-fade-up animate-delay-1 mt-3 font-display text-5xl font-semibold leading-[1.08] text-balance sm:text-6xl lg:text-7xl">
            Discover Your Next Great Read
          </h1>
          <p className="animate-fade-up animate-delay-2 mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            Curated titles across fiction, fantasy, finance, and more — chosen
            for readers who love a beautiful story and a beautiful shelf.
          </p>
          <div className="animate-fade-up animate-delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              to="/books"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
            >
              Shop Books
            </Link>
            <Link
              to="/catogries"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
