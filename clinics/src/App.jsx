const services = [
  {
    title: "On-Demand Consults",
    description:
      "Book same-day appointments with certified doctors through chat or video in under 2 minutes.",
    emoji: "24/7",
  },
  {
    title: "Labs At Home",
    description:
      "Schedule home sample collection, track reports live, and share results instantly with your physician.",
    emoji: "LAB",
  },
  {
    title: "Care Programs",
    description:
      "Personalized plans for diabetes, heart health, and recovery with ongoing nurse guidance.",
    emoji: "CARE",
  },
  {
    title: "Medicine Delivery",
    description:
      "Automated refill reminders and same-day delivery for essential prescriptions.",
    emoji: "MED",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    features: ["2 consults", "Basic dashboard", "Email support"],
    featured: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    features: ["10 consults", "Priority slots", "Labs discount"],
    featured: true,
  },
  {
    name: "Scale",
    price: "$99",
    period: "/month",
    features: ["Unlimited consults", "Care coordinator", "Advanced analytics"],
    featured: false,
  },
];

const testimonials = [
  {
    quote:
      "We reduced appointment wait time from 3 days to under 30 minutes across our family.",
    author: "Ariana S., Parent",
  },
  {
    quote:
      "The care dashboard helped me stay on top of my BP routine with real consistency.",
    author: "M. Rahman, Patient",
  },
  {
    quote:
      "Implementation for our clinic network took less than a week and adoption was smooth.",
    author: "Dr. K. Bose, Clinic Lead",
  },
];

function SectionTitle({ tag, title }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
        {tag}
      </p>
      <h2 className="font-display text-3xl leading-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_5%,#fff7e8_0_24%,transparent_36%),radial-gradient(circle_at_90%_25%,#d8f6ee_0_22%,transparent_34%),linear-gradient(165deg,#f8f5ef_0%,#f5efe4_42%,#edf8f4_100%)] text-slate-800">
      <div className="mx-auto w-[min(1140px,94%)] py-5 sm:py-8">
        <header className="sticky top-2 z-40 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-[0_18px_35px_-28px_rgba(2,28,37,0.55)] backdrop-blur md:px-5">
          <a
            href="#home"
            className="flex items-center gap-2 font-sans text-lg font-bold text-slate-900"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-linear-to-br from-emerald-600 to-teal-400 text-sm font-extrabold text-white">
              +
            </span>
            Healio
          </a>

          <nav className="order-3 flex w-full items-center justify-center gap-5 text-sm font-medium sm:order-2 sm:w-auto">
            <a className="hover:opacity-70" href="#services">
              Services
            </a>
            <a className="hover:opacity-70" href="#pricing">
              Pricing
            </a>
            <a className="hover:opacity-70" href="#testimonials">
              Reviews
            </a>
            <a className="hover:opacity-70" href="#contact">
              Contact
            </a>
          </nav>

          <button className="order-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow sm:order-3">
            Get Started
          </button>
        </header>

        <main className="space-y-20 pb-8 pt-8 sm:space-y-24 sm:pt-12">
          <section
            id="home"
            className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
          >
            <div className="animate-fade-up">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-emerald-700">
                Your health, fully connected
              </p>
              <h1 className="font-display text-4xl leading-[1.02] text-slate-900 sm:text-6xl">
                Modern clinical care built for speed, trust, and everyday life.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                One platform to consult doctors, manage records, monitor
                progress, and keep your family healthier with less friction.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg"
                >
                  Book Consultation
                </a>
                <button className="rounded-full border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:-translate-y-0.5 hover:shadow">
                  Explore Platform
                </button>
              </div>
            </div>

            <aside className="animate-fade-up rounded-3xl border border-slate-200 bg-linear-to-br from-white to-emerald-50 p-5 shadow-[0_26px_45px_-34px_rgba(15,118,110,0.5)] sm:p-6">
              <div className="rounded-2xl border border-emerald-100 bg-white p-4">
                <p className="text-sm text-slate-500">Patient Satisfaction</p>
                <p className="mt-2 text-4xl font-extrabold text-slate-900">
                  97.3%
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Across 50k+ monthly consultations
                </p>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-500">Avg Response</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    4 mins
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-500">Doctor Network</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    1,400+
                  </p>
                </div>
              </div>
            </aside>
          </section>

          <section id="services" className="space-y-8">
            <SectionTitle
              tag="Services"
              title="Designed to simplify every step of clinical care."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-[0_20px_30px_-26px_rgba(15,23,42,0.7)] transition hover:-translate-y-1.5 hover:border-emerald-300"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-xs font-extrabold tracking-wide text-emerald-800">
                    {service.emoji}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-block text-sm font-semibold text-emerald-700 transition group-hover:translate-x-1"
                  >
                    Learn more -&gt;
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section id="pricing" className="space-y-8">
            <SectionTitle
              tag="Pricing"
              title="Simple plans that scale with your care needs."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-3xl border bg-white p-6 shadow-[0_20px_30px_-26px_rgba(15,23,42,0.7)] transition hover:-translate-y-1 ${
                    plan.featured
                      ? "border-emerald-500 ring-2 ring-emerald-200"
                      : "border-slate-200"
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-500">
                    {plan.name}
                  </p>
                  <p className="mt-2 text-slate-500">
                    <span className="text-4xl font-extrabold text-slate-900">
                      {plan.price}
                    </span>
                    {plan.period}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 w-full cursor-pointer rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
                    Start Plan
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section id="testimonials" className="space-y-8">
            <SectionTitle
              tag="Testimonials"
              title="Trusted by patients and clinics."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <article
                  key={item.author}
                  className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-[0_20px_30px_-26px_rgba(15,23,42,0.7)]"
                >
                  <p className="text-sm leading-6 text-slate-700">
                    "{item.quote}"
                  </p>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    {item.author}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center shadow-[0_20px_40px_-30px_rgba(15,23,42,0.6)] sm:px-10"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              Contact
            </p>
            <h2 className="mt-3 font-display text-3xl text-slate-900 sm:text-4xl">
              Ready to transform your care experience?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Reach out for demos, enterprise onboarding, or API access.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:care@healio.com"
                className="cursor-pointer rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                care@healio.com
              </a>
              <a
                href="tel:+18001234567"
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                +1 (800) 123-4567
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
