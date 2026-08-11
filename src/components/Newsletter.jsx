import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <section className="border-y border-line bg-forest">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-lg text-white">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Stories in your inbox
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
            New arrivals, reading lists, and quiet recommendations — once a
            week, never noisy.
          </p>
        </div>

        <div className="w-full max-w-md">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSent(false);
              }}
              placeholder="you@email.com"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-brass-soft/60 focus:ring-2 focus:ring-brass-soft/20"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:bg-paper"
            >
              Subscribe
            </button>
          </form>
          {sent && (
            <p className="mt-3 text-sm text-brass-soft">
              Thanks — you&apos;re on the list.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
