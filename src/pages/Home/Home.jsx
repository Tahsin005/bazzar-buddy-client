import { Link } from 'react-router-dom';
import heroImg from '../../assets/Sell.png';
import { useAuth } from '../../context/AuthContext';
import { FiSearch, FiTag, FiActivity } from 'react-icons/fi';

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

const Home = () => {
  const { authenticated } = useAuth();

  return (
    <div className="animate-page-in">
      <section className="container-page pt-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-3xl border border-stone-200/70 bg-[#F6F3EC] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Buy and sell with confidence
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem]">
                Discover curated gems.
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-stone-600 sm:text-lg">
                Shop smarter, not harder. Find and share top-rated products with BazzarBuddy.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {authenticated ? (
                  <Link to="/dashboard" className="btn-primary px-6">
                    Go to dashboard
                  </Link>
                ) : (
                  <Link to="/register" className="btn-primary px-6">
                    Get started
                  </Link>
                )}
                <Link to="/products" className="btn-secondary px-6">
                  Browse products
                </Link>
              </div>

              {!authenticated && (
                <p className="mt-6 text-sm text-stone-500">
                  Already joined us?{' '}
                  <Link
                    to="/login"
                    className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-900"
                  >
                    Log in
                  </Link>
                </p>
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-6 rounded-[2rem] bg-white/60" aria-hidden="true" />
              <img
                className="relative mx-auto w-full max-w-lg"
                src={heroImg}
                alt="Illustration of products available on BazzarBuddy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-20">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Why BazzarBuddy
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            A simpler way to buy and sell.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-surface p-5 transition hover:border-stone-300 hover:shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F3EC] text-stone-700">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-stone-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-stone-900 px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <div className="max-w-md">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Have something to sell?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-300 sm:text-base">
              List it in minutes and put it in front of buyers looking for exactly that.
            </p>
          </div>
          <Link
            to="/add-products"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
          >
            List a product
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
