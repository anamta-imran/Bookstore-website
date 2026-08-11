import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-[#e8ebe7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="mb-4 inline-flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="BookVerse"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-white/20"
              />
              <span className="font-display text-3xl font-semibold tracking-tight">
                Book<span className="text-brass-soft">Verse</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              A curated bookstore for curious minds — classics, bestsellers, and
              stories that stay with you.
            </p>
            <div className="mt-6 flex gap-3">
              {["X", "Ig", "Fb"].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-medium text-white/70 transition hover:border-brass-soft/50 hover:text-brass-soft"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-brass-soft">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/books" className="transition hover:text-white">
                  Shop Books
                </Link>
              </li>
              <li>
                <Link to="/catogries" className="transition hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/sellers" className="transition hover:text-white">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-brass-soft">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {["Fantasy", "Romance", "Self Help", "Finance", "Thriller"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      to={`/books?genre=${encodeURIComponent(cat)}`}
                      className="transition hover:text-white"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-brass-soft">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>support@bookverse.com</li>
              <li>+92 300 1234567</li>
              <li>Karachi, Pakistan</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-brass-soft">BookVerse</span>. All rights
            reserved.
          </p>
          <p className="text-white/40">Crafted for readers who care about design.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
