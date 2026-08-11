import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import Book from "../components/Book";
import { useCart } from "../context/CartContext";

const BookDetails = ({ books }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const book = books.find((b) => String(b.id) === String(id));

  if (!book) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Book not found
        </h1>
        <p className="mt-3 text-muted">This title is no longer available.</p>
        <Link
          to="/books"
          className="mt-8 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-medium text-white"
        >
          Back to shop
        </Link>
      </section>
    );
  }

  const related = books
    .filter((b) => b.genre === book.genre && b.id !== book.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(book, quantity);
    navigate("/cart");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-8 text-sm font-medium text-muted transition hover:text-forest"
      >
        ← Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden rounded-2xl border border-line bg-paper">
          <img
            src={book.image}
            alt={book.title}
            className="aspect-[3/4] w-full object-cover sm:aspect-[4/5]"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            {book.genre}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {book.title}
          </h1>
          <p className="mt-3 text-lg text-muted">by {book.author}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-brass">
              {book.rating.toFixed(1)} / 5.0 rating
            </span>
            <span
              className={`text-sm font-medium ${
                book.inStock !== false ? "text-forest" : "text-red-700"
              }`}
            >
              {book.inStock !== false ? "In stock" : "Out of stock"}
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-ink">
              Rs. {book.price.toLocaleString()}
            </span>
            {book.oldPrice && (
              <span className="text-lg text-muted line-through">
                Rs. {book.oldPrice.toLocaleString()}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            {book.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-line bg-surface">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2.5 text-lg text-ink-soft transition hover:text-forest"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2.5 text-lg text-ink-soft transition hover:text-forest"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addToCart(book, quantity)}
              className="rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition hover:bg-forest-mid"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded-full border border-forest px-7 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-3xl font-semibold text-ink">
            You may also like
          </h2>
          <p className="mt-2 text-sm text-muted">
            More from {book.genre}
          </p>
          <div className="mt-8">
            <Book data={related} />
          </div>
        </div>
      )}
    </section>
  );
};

export default BookDetails;
