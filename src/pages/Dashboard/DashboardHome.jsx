import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { formatMoney } from '../../utils/format';
import Loader from '../../components/Loader/Loader';

const DashboardHome = () => {
  const { user, account } = useAuth();

  if (!user) {
    return (
      <div className="flex h-52 items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="animate-page-in">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
            Welcome back{user.first_name ? `, ${user.first_name}` : ''}
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            Here&apos;s a quick look at your account.
          </p>
        </div>
        <Link to="/add-products" className="btn-secondary h-10 px-4">
          <FiPlus className="h-4 w-4" aria-hidden="true" />
          List a product
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-stone-900 p-6 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-400/20 blur-2xl"
          />
          <p className="relative text-xs font-semibold uppercase tracking-wider text-stone-400">
            Available balance
          </p>
          <p className="relative mt-2 text-3xl font-semibold tracking-tight">
            {account?.balance != null ? formatMoney(account.balance) : '—'}
          </p>
          <div className="relative mt-6 flex flex-wrap gap-2">
            <Link
              to="/dashboard/profile/deposit"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100"
            >
              Add funds
            </Link>
            <Link
              to="/dashboard/profile/transactions"
              className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              View transactions
            </Link>
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-stone-900 text-base font-semibold text-white">
              {user.first_name ? user.first_name[0].toUpperCase() : 'P'}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-stone-900">
                {user.first_name} {user.last_name}
              </h2>
              <p className="text-sm text-stone-500">@{user.username}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-100 pt-4 text-sm">
            <span className="text-stone-500">Email</span>
            <span className="truncate font-medium text-stone-900">
              {user.email || '—'}
            </span>
          </div>

          <Link
            to="/dashboard/profile/edit-profile"
            className="mt-5 inline-flex text-sm font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-900"
          >
            Edit profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
