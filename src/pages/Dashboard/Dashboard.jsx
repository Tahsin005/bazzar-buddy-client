import { useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiCreditCard,
  FiGrid,
  FiList,
  FiLock,
  FiLogOut,
  FiShoppingBag,
  FiTag,
  FiUser,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const navGroups = [
  {
    label: 'Overview',
    links: [{ to: '/dashboard', end: true, label: 'Dashboard', icon: FiGrid }],
  },
  {
    label: 'Buying & selling',
    links: [
      { to: '/dashboard/my-listings', label: 'My listings', icon: FiTag },
      { to: '/dashboard/my-purchased-products', label: 'Purchased items', icon: FiShoppingBag },
    ],
  },
  {
    label: 'Balance',
    links: [
      { to: '/dashboard/profile/deposit', label: 'Add funds', icon: FiCreditCard },
      { to: '/dashboard/profile/transactions', label: 'Transactions', icon: FiList },
    ],
  },
  {
    label: 'Account',
    links: [
      { to: '/dashboard/profile/edit-profile', label: 'Edit profile', icon: FiUser },
      { to: '/dashboard/profile/change-password', label: 'Change password', icon: FiLock },
    ],
  },
];

const getInitials = (user) => {
  if (!user) return '?';
  const first = user.first_name?.trim()?.[0] ?? '';
  const last = user.last_name?.trim()?.[0] ?? '';
  return (first + last).toUpperCase() || user.username?.[0]?.toUpperCase() || '?';
};

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, refreshMe, logout } = useAuth();

  useEffect(() => {
    refreshMe();
  }, [refreshMe, location.pathname]);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const allLinks = navGroups.flatMap((group) => group.links);

  const navLinkClass = ({ isActive }) =>
    `flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
      ? 'bg-stone-900 text-white shadow-sm'
      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${isActive
      ? 'border-stone-900 bg-stone-900 text-white'
      : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
    }`;

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="grid grid-cols-1 gap-7 md:grid-cols-[16rem_1fr] lg:gap-10">
        <aside className="md:sticky md:top-24 md:self-start">

          <div className="md:hidden">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-dark">
                  {getInitials(user)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-stone-900">
                    {[user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username || 'Account'}
                  </p>
                  <p className="truncate text-xs text-stone-500">{user ? `@${user.username}` : ' '}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-red-600 transition hover:bg-red-50"
              >
                <FiLogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <nav
              aria-label="Dashboard sections"
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
            >
              {allLinks.map(({ to, end, label, icon: Icon }) => (
                <NavLink key={to} to={to} end={end} className={mobileLinkClass}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>


          <div className="card-surface hidden p-3 md:block">
            <div className="flex items-center gap-3 rounded-xl bg-stone-50 px-3 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-dark">
                {getInitials(user)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-stone-900">
                  {[user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username || 'Account'}
                </p>
                <p className="truncate text-xs text-stone-500">{user ? `@${user.username}` : ' '}</p>
              </div>
            </div>

            <nav className="mt-4 space-y-4" aria-label="Dashboard sections">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">
                    {group.label}
                  </h3>
                  <div className="mt-1.5 space-y-0.5">
                    {group.links.map(({ to, end, label, icon: Icon }) => (
                      <NavLink key={to} to={to} end={end} className={navLinkClass}>
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))}
            </nav>

            <div className="mt-4 border-t border-stone-100 pt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
              >
                <FiLogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                Log out
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
