import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-stone-200/80">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="BazzarBuddy home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-500">
            A simpler place to buy and sell pre-loved goods, with a balance that&apos;s easy to track.
          </p>
        </div>

        <div>
          <h2 className="eyebrow">Marketplace</h2>
          <nav className="mt-3 flex flex-col gap-2.5 text-sm text-stone-600">
            <Link to="/products" className="transition hover:text-stone-900">
              Browse products
            </Link>
            <Link to="/add-products" className="transition hover:text-stone-900">
              Sell an item
            </Link>
            <Link to="/dashboard" className="transition hover:text-stone-900">
              Dashboard
            </Link>
          </nav>
        </div>

        <div>
          <h2 className="eyebrow">Company</h2>
          <nav className="mt-3 flex flex-col gap-2.5 text-sm text-stone-600">
            <Link to="/about" className="transition hover:text-stone-900">
              About
            </Link>
            <Link to="/contact" className="transition hover:text-stone-900">
              Contact
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-t border-stone-200/70">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} BazzarBuddy. All rights reserved.</span>
          <span>Buy and sell with confidence.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
