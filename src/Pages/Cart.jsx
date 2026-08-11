import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  if (!items.length) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Browse the collection and add a few titles — your next great read is
          waiting.
        </p>
        <Link
          to="/books"
          className="mt-8 inline-flex rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition hover:bg-forest-mid"
        >
          Shop Books
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Cart
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Shopping cart
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-medium text-muted underline-offset-4 transition hover:text-forest hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <Link to={`/books/${item.id}`} className="shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-36 w-28 rounded-xl object-cover sm:h-32 sm:w-24"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link to={`/books/${item.id}`}>
                  <h2 className="font-display text-xl font-semibold text-ink hover:text-forest">
                    {item.title}
                  </h2>
                </Link>
                <p className="mt-1 text-sm text-muted">by {item.author}</p>
                <p className="mt-3 text-base font-semibold text-ink">
                  Rs. {item.price.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <div className="inline-flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1.5 text-ink-soft hover:text-forest"
                  >
                    −
                  </button>
                  <span className="min-w-7 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1.5 text-ink-soft hover:text-forest"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-ink">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-2 text-xs font-medium text-muted transition hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Order summary
          </h2>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="font-medium text-ink">
                Rs. {subtotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="font-medium text-ink">Calculated at checkout</span>
            </div>
            <div className="border-t border-line pt-3">
              <div className="flex justify-between text-base">
                <span className="font-semibold text-ink">Total</span>
                <span className="font-semibold text-ink">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="mt-6 w-full rounded-full bg-forest py-3 text-sm font-semibold text-white transition hover:bg-forest-mid"
          >
            Proceed to Checkout
          </button>
          <Link
            to="/books"
            className="mt-3 block text-center text-sm font-medium text-muted transition hover:text-forest"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
