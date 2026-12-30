import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext';

const publicNavLinks = [
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
];

const sellerNavLink = { to: '/add-products', label: 'Sell an item' };

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { authenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = authenticated ? [...publicNavLinks, sellerNavLink] : publicNavLinks;

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const handleLogout = async () => {
    setIsMenuOpen(false);
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-stone-100 text-stone-900'
        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-stone-100 text-stone-900'
        : 'text-stone-700 hover:bg-stone-50'
    }`;

  return (
    <>
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-stone-950/20 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <header className="sticky top-3 z-50 rounded-2xl border border-stone-200/80 bg-white/90 shadow-sm backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center" onClick={() => setIsMenuOpen(false)}>
            <img className="h-8 w-auto" src={logo} alt="BazzarBuddy" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {authenticated ? (
              <>
                <button type="button" onClick={handleLogout} className="btn-ghost">
                  Log out
                </button>
                <NavLink to="/dashboard" className="btn-primary h-10 px-4">
                  Dashboard
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn-ghost">
                  Log in
                </NavLink>
                <NavLink to="/register" className="btn-primary h-10 px-4">
                  Get started
                </NavLink>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-100 lg:hidden"
          >
            {isMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="animate-menu-in absolute inset-x-0 top-full z-50 mt-2 origin-top rounded-2xl border border-stone-200 bg-white p-2 shadow-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={mobileLinkClass}>
                  {link.label}
                </NavLink>
              ))}

              <div className="my-2 h-px bg-stone-100" />

              {authenticated ? (
                <>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    Log out
                  </button>
                  <NavLink to="/dashboard" className="btn-primary mt-1 w-full">
                    Dashboard
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={mobileLinkClass}>
                    Log in
                  </NavLink>
                  <NavLink to="/register" className="btn-primary mt-1 w-full">
                    Get started
                  </NavLink>
                </>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
