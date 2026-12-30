import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiSearch, FiTag, FiActivity } from 'react-icons/fi';
import heroImg from '../../assets/Sell.png';
import { useAuth } from '../../context/AuthContext';

const features = [
  {
    icon: FiSearch,
    title: 'Curated listings',
    text: 'Browse products filtered by category, price, and search so you only see what matters.',
  },
  {
    icon: FiTag,
    title: 'Sell in minutes',
    text: 'List an item with a photo, description, and price, then manage it right from your dashboard.',
  },
  {
    icon: FiActivity,
    title: 'Track everything',
    text: 'Keep an eye on purchases, deposits, and transactions in one simple place.',
  },
];

const highlights = ['No listing fees', 'Balance checkout', 'Verified accounts'];

const Home = () => {
  const { authenticated } = useAuth();

  return (
    <div className="animate-page-in">
      <section className="container-page pt-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-stone-200/70 bg-[#F3EEE3] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/80 px-3 py-1.5 text-xs font-semibold text-stone-700 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                The friendly marketplace
              </span>

              <h1 className="display-title mt-6">
                Good finds,
                <br />
                <span className="italic text-brand">passed on.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-stone-700 sm:text-lg">
                BazzarBuddy is a calmer place to buy and sell pre-loved goods — browse considered
                listings, check out from your balance, and keep every transaction in one place.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/products" className="btn-primary px-6">
                  Browse products
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {authenticated ? (
                  <Link to="/dashboard" className="btn-secondary px-6">
                    Go to dashboard
                  </Link>
                ) : (
                  <Link to="/register" className="btn-secondary px-6">
                    Create an account
                  </Link>
                )}
              </div>

              {!authenticated && (
                <p className="mt-5 text-sm text-stone-600">
                  Already joined us?{' '}
                  <Link to="/login" className="text-link">
                    Log in
                  </Link>
                </p>
              )}

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-stone-600">
                {highlights.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <FiCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-2 top-8 rotate-2 rounded-[2rem] bg-white/70"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-4 shadow-lift backdrop-blur sm:p-6">
                <img
                  className="mx-auto w-full"
                  src={heroImg}
                  alt="Illustration of people buying and selling everyday items"
                />
                <div className="pointer-events-none absolute bottom-5 left-5 hidden items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-white px-3.5 py-2.5 shadow-lift sm:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sun-soft text-stone-900">
                    <FiTag className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-stone-900">Listed in minutes</p>
                    <p className="text-[11px] text-stone-500">Photo, price, done.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Why BazzarBuddy</p>
          <h2 className="section-title mt-3">A simpler way to buy and sell.</h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600">
            Everything you need to turn unused things into finds for someone else — without the
            clutter.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="card-surface group relative p-6 transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-white transition-colors group-hover:bg-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-2xl italic text-stone-300">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-base font-bold tracking-[-0.01em] text-stone-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-stone-900 px-6 py-12 text-white sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sun/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">
                Sell with BazzarBuddy
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-[2.75rem]">
                Got something gathering dust?
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-stone-300">
                Give it a second life. List it in minutes and put it in front of buyers looking for
                exactly that.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/add-products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sun px-6 text-sm font-bold text-stone-900 transition hover:bg-[#f0b83a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
              >
                List an item
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/products"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/20 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                See what&apos;s for sale
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
