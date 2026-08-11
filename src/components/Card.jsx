import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Card = ({
  id,
  title,
  author,
  genre,
  price,
  oldPrice,
  rating,
  image,
  description,
  showDescription = false,
}) => {
  const { addToCart } = useCart();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_0_rgba(20,24,22,0.04)] transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_18px_40px_-24px_rgba(30,61,50,0.45)]">
      <Link to={`/books/${id}`} className="relative block overflow-hidden bg-paper">
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
        {oldPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-forest px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            Sale
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
          {genre}
        </span>

        <Link to={`/books/${id}`}>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink transition group-hover:text-forest sm:text-[1.35rem]">
            {title}
          </h3>
        </Link>

        <p className="mt-1 text-sm text-muted">by {author}</p>

        {showDescription && description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {description}
          </p>
        )}

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-ink">
                Rs. {price.toLocaleString()}
              </span>
              {oldPrice && (
                <span className="text-sm text-muted line-through">
                  Rs. {oldPrice.toLocaleString()}
                </span>
              )}
            </div>
            {rating != null && (
              <p className="mt-1 text-xs font-medium text-brass">
                {rating.toFixed(1)} / 5.0
              </p>
            )}
          </div>
        </div>

        <div className="mt-auto flex gap-2 pt-5">
          <button
            type="button"
            onClick={() =>
              addToCart({ id, title, author, genre, price, oldPrice, rating, image, description })
            }
            className="flex-1 rounded-full bg-forest py-2.5 text-sm font-medium text-white transition hover:bg-forest-mid"
          >
            Add to Cart
          </button>
          <Link
            to={`/books/${id}`}
            className="inline-flex items-center justify-center rounded-full border border-line px-3.5 text-sm font-medium text-ink-soft transition hover:border-forest/30 hover:text-forest"
            aria-label={`View ${title}`}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
};

export default Card;
