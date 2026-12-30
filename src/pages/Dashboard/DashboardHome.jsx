import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiCreditCard,
  FiList,
  FiPlus,
  FiShoppingBag,
  FiTag,
  FiUser,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { formatMoney } from '../../utils/format';
import Loader from '../../components/Loader/Loader';

const quickLinks = [
  {
    to: '/dashboard/my-listings',
    label: 'My listings',
    text: 'Manage the items you have for sale.',
    icon: FiTag,
  },
  {
    to: '/dashboard/my-purchased-products',
    label: 'Purchased items',
    text: 'Revisit everything you have bought.',
    icon: FiShoppingBag,
  },
  {
    to: '/dashboard/profile/transactions',
    label: 'Transactions',
    text: 'See deposits, payments, and incoming funds.',
    icon: FiList,
  },
];

const DashboardHome = () => {
  const { user, account } = useAuth();

  if (!user) {
    return (
      <div className="flex h-52 items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username;
  const accountNo = account?.account_no != null ? String(account.account_no) : '';

  return (
    <div className="animate-page-in">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="page-title mt-2">
            Welcome back{user.first_name ? `, ${user.first_name}` : ''}
          </h1>
          <p className="mt-2.5 text-[15px] text-stone-600">
            Here&apos;s a quick look at your account.
          </p>
        </div>
        <Link to="/add-products" className="btn-primary shrink-0 self-start sm:self-auto">
          <FiPlus className="h-4 w-4" aria-hidden="true" />
          List a product
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-stone-900 p-6 text-white sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-sun/25 blur-3xl"
          />

          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">
              Available balance
            </p>
            <p className="mt-3 font-display text-[2.75rem] font-medium leading-none tracking-[-0.02em] sm:text-5xl">
              {account?.balance != null ? formatMoney(account.balance) : '—'}
            </p>
            {accountNo && (
              <p className="mt-3 text-sm text-stone-400">
                Account ending in <span className="font-semibold text-stone-200">{accountNo.slice(-4)}</span>
              </p>
            )}
          </div>

          <div className="relative mt-8 flex flex-wrap gap-2.5">
            <Link
              to="/dashboard/profile/deposit"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-sun px-4 text-sm font-bold text-stone-900 transition hover:bg-[#f0b83a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
            >
              <FiCreditCard className="h-4 w-4" aria-hidden="true" />
              Add funds
            </Link>
            <Link
              to="/dashboard/profile/transactions"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 text-sm font-semibold text-stone-100 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              View transactions
            </Link>
          </div>
        </div>

        <div className="card-surface flex flex-col p-6 sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-base font-extrabold text-brand-dark">
              {user.first_name ? user.first_name[0].toUpperCase() : 'P'}
              {user.last_name ? user.last_name[0].toUpperCase() : ''}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-stone-900">{fullName}</h2>
              <p className="truncate text-sm text-stone-500">@{user.username}</p>
            </div>
          </div>

          <dl className="mt-5 space-y-3 border-t border-stone-100 pt-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-stone-500">Email</dt>
              <dd className="truncate font-semibold text-stone-900">{user.email || '—'}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-stone-500">Account status</dt>
              <dd>
                <span className="badge-soft bg-emerald-50 text-emerald-700">Verified</span>
              </dd>
            </div>
          </dl>

          <Link
            to="/dashboard/profile/edit-profile"
            className="btn-secondary mt-6 w-full sm:mt-auto sm:w-auto"
          >
            <FiUser className="h-4 w-4" aria-hidden="true" />
            Edit profile
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {quickLinks.map(({ to, label, text, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="card-surface group flex items-start gap-3.5 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-lift"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700 transition-colors group-hover:bg-stone-900 group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2 text-sm font-bold text-stone-900">
                {label}
                <FiArrowUpRight
                  className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:text-stone-900"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-stone-600">{text}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
