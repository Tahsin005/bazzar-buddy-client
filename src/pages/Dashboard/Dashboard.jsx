import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import {
  FiCreditCard,
  FiList,
  FiLock,
  FiLogOut,
  FiPlus,
  FiShoppingBag,
  FiTag,
  FiUser,
} from 'react-icons/fi';
import { API_BASE_URL } from '../../utils/api';
import { clearAuth } from '../../utils/authCheck';
import Loader from '../../components/Loader/Loader';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [account, setAccount] = useState(null);

  useEffect(() => {
    setIsLoading(true);

    const user_id = localStorage.getItem('bazzar_buddy_user_id');
    const user_account = localStorage.getItem('bazzar_buddy_user_account');

    try {
      fetch(`${API_BASE_URL}/user/allUser/${user_id}/`)
        .then((response) => response.json())
        .then((userData) => {
          setUser(userData);
          try {
            fetch(`${API_BASE_URL}/user/account/${user_account}/`)
              .then((response) => response.json())
              .then((accountData) => {
                setAccount(accountData);
                setIsLoading(false);
              });
          } catch (error) {
            console.error('Error fetching account:', error);
            setIsLoading(false);
          }
        });
    } catch (error) {
      console.error('Error fetching user:', error);
      setIsLoading(false);
    }
  }, []);

  const handleLogout = () => {
    toast.success('Logged out successfully');
    clearAuth();
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${isActive
      ? 'bg-stone-900 font-medium text-white'
      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  return (
    <div className="container-page py-8 sm:py-10">
      <ToastContainer />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[15rem_1fr]">

        <aside className="md:sticky md:top-24 md:self-start">
          <div className="card-surface p-4">
            <NavLink to="/dashboard" className="block px-2 py-1.5">
              <span className="text-base font-semibold tracking-tight text-stone-900">Dashboard</span>
            </NavLink>

            <nav className="mt-4 space-y-5">
              <div>
                <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Profile
                </h3>
                <div className="mt-1.5 grid grid-cols-2 gap-1 md:grid-cols-1">
                  <NavLink to="profile/change-password" className={navLinkClass}>
                    <FiLock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Change password
                  </NavLink>
                  <NavLink to="profile/edit-profile" className={navLinkClass}>
                    <FiUser className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Edit profile
                  </NavLink>
                  <NavLink to="profile/deposit" className={navLinkClass}>
                    <FiCreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Deposit
                  </NavLink>
                  <NavLink to="profile/transactions" className={navLinkClass}>
                    <FiList className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Transactions
                  </NavLink>
                </div>
              </div>

              <div>
                <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  My products
                </h3>
                <div className="mt-1.5 grid grid-cols-2 gap-1 md:grid-cols-1">
                  <NavLink to="my-purchased-products" className={navLinkClass}>
                    <FiShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Purchased
                  </NavLink>
                  <NavLink to="my-shortlisted-products" className={navLinkClass}>
                    <FiTag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Shortlisted
                  </NavLink>
                </div>
              </div>

              <div className="border-t border-stone-100 pt-3">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  <FiLogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Log out
                </button>
              </div>
            </nav>
          </div>
        </aside>


        <main className="min-w-0">
          {location.pathname === '/dashboard' ? (
            <div className="animate-page-in">
              {isLoading ? (
                <div className="flex h-52 items-center justify-center">
                  <Loader className="h-8 w-8" />
                </div>
              ) : (
                <>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
                        Welcome back{user?.first_name ? `, ${user.first_name}` : ''}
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
                        {account?.balance != null
                          ? `$${Number(account.balance).toLocaleString()}`
                          : '—'}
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
                          {user?.first_name ? user.first_name[0].toUpperCase() : 'P'}
                        </div>
                        <div className="min-w-0">
                          <h2 className="truncate text-base font-semibold text-stone-900">
                            {user?.first_name} {user?.last_name}
                          </h2>
                          <p className="text-sm text-stone-500">@{user?.username}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-100 pt-4 text-sm">
                        <span className="text-stone-500">Email</span>
                        <span className="truncate font-medium text-stone-900">
                          {user?.email || '—'}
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
                </>
              )}
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
