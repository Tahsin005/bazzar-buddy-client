import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiChevronDown,
  FiCreditCard,
  FiGrid,
  FiList,
  FiLogOut,
  FiShoppingBag,
  FiTag,
} from 'react-icons/fi';
import Logo from '../Logo/Logo';
import { useAuth } from '../../context/AuthContext';

const publicNavLinks = [
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
];

const sellerNavLink = { to: '/add-products', label: 'Sell an item' };

const accountLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/dashboard/my-listings', label: 'My listings', icon: FiTag },
  { to: '/dashboard/my-purchased-products', label: 'Purchased items', icon: FiShoppingBag },
  { to: '/dashboard/profile/transactions', label: 'Transactions', icon: FiList },
  { to: '/dashboard/profile/deposit', label: 'Add funds', icon: FiCreditCard },
];

const getInitials = (user) => {
  if (!user) return '?';
  const first = user.first_name?.trim()?.[0] ?? '';
  const last = user.last_name?.trim()?.[0] ?? '';
  return (first + last).toUpperCase() || user.username?.[0]?.toUpperCase() || '?';
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const { authenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = authenticated ? [...publicNavLinks, sellerNavLink] : publicNavLinks;

  useEffect(() => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen && !isAccountOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsAccountOpen(false);
      }
    };
    const onPointerDown = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isMenuOpen, isAccountOpen]);

  const handleLogout = async () => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-stone-900/[0.06] text-stone-900'
        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
      isActive ? 'bg-stone-100 text-stone-900' : 'text-stone-700 hover:bg-stone-50'
    }`;

  return (
    <>
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 top-16 z-40 bg-stone-950/25 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-paper/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <Link to="/" className="shrink-0" onClick={() => setIsMenuOpen(false)}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {authenticated ? (
              <div className="relative" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen((open) => !open)}
                  aria-expanded={isAccountOpen}
                  aria-haspopup="menu"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pl-1 pr-3 text-sm font-semibold text-stone-800 transition hover:border-stone-300 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
                    {getInitials(user)}
                  </span>
                  <span className="max-w-[8rem] truncate">{user?.first_name || user?.username || 'Account'}</span>
                  <FiChevronDown
                    className={`h-4 w-4 text-stone-400 transition-transform ${isAccountOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isAccountOpen && (
                  <div
                    role="menu"
                    className="animate-menu-in absolute right-0 top-full z-50 mt-2 w-64 origin-top-right rounded-2xl border border-stone-200 bg-white p-2 shadow-lift"
                  >
                    <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-stone-900">
                        {[user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username}
                      </p>
                      <p className="truncate text-xs text-stone-500">{user?.email || `@${user?.username}`}</p>
                    </div>
                    <div className="mt-1.5 space-y-0.5">
                      {accountLinks.map(({ to, label, icon: Icon }) => (
                        <Link
                          key={to}
                          to={to}
                          role="menuitem"
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900"
                        >
                          <Icon className="h-4 w-4 text-stone-400" aria-hidden="true" />
                          {label}
                        </Link>
                      ))}
                    </div>
                    <div className="my-1.5 h-px bg-stone-100" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <FiLogOut className="h-4 w-4" aria-hidden="true" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 lg:hidden"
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
            className="animate-menu-in absolute inset-x-0 top-full z-50 border-b border-stone-200 bg-paper/95 px-4 pb-4 pt-2 shadow-lift backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-6xl rounded-2xl border border-stone-200 bg-white p-2">
              {authenticated && (
                <div className="mb-2 flex items-center gap-3 rounded-xl bg-stone-50 px-3 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
                    {getInitials(user)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900">
                      {[user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username}
                    </p>
                    <p className="truncate text-xs text-stone-500">{user?.email || `@${user?.username}`}</p>
                  </div>
                </div>
              )}

              <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={mobileLinkClass}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="my-2 h-px bg-stone-100" />

              {authenticated ? (
                <div className="space-y-0.5">
                  <NavLink
                    to="/dashboard"
                    end
                    className={mobileLinkClass}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </NavLink>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <NavLink
                    to="/login"
                    className="btn-secondary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Log in
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="btn-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get started
                  </NavLink>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
