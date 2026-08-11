import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Please add a subject.";
    if (!form.message.trim()) next.message = "Please write a message.";
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const fieldClass =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-forest/40 focus:ring-2 focus:ring-forest/15";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Contact
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Get in touch with BookVerse
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Questions, feedback, or a book request — we read every message and
            are happy to help.
          </p>

          <div className="mt-10 space-y-5 text-sm">
            <div>
              <p className="font-medium text-ink">Email</p>
              <p className="mt-1 text-muted">support@bookverse.com</p>
            </div>
            <div>
              <p className="font-medium text-ink">Phone</p>
              <p className="mt-1 text-muted">+92 300 1234567</p>
            </div>
            <div>
              <p className="font-medium text-ink">Location</p>
              <p className="mt-1 text-muted">Karachi, Pakistan</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={fieldClass}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={fieldClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-ink">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Book inquiry"
                className={fieldClass}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-700">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help..."
                className={`${fieldClass} resize-y`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-forest py-3 text-sm font-semibold text-white transition hover:bg-forest-mid"
            >
              Send Message
            </button>

            {submitted && (
              <p className="text-center text-sm font-medium text-forest">
                Message sent — thank you for reaching out.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
