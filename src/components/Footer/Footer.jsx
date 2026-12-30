import { Link } from 'react-router-dom';
import logo from '../../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-stone-200">
      <div className="container-page flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <Link to="/" aria-label="BazzarBuddy home">
            <img className="h-7 w-auto" src={logo} alt="BazzarBuddy" />
          </Link>
          <span className="text-xs text-stone-500">
            Buy and sell with confidence · © {new Date().getFullYear()} BazzarBuddy
          </span>
        </div>
        <nav className="flex items-center gap-5 text-sm text-stone-600">
          <Link to="/about" className="transition hover:text-stone-900">
            About
          </Link>
          <Link to="/products" className="transition hover:text-stone-900">
            Products
          </Link>
          <Link to="/contact" className="transition hover:text-stone-900">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
