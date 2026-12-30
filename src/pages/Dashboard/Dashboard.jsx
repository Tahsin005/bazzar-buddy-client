import { useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiCreditCard,
  FiList,
  FiLock,
  FiLogOut,
  FiShoppingBag,
  FiTag,
  FiUser,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshMe, logout } = useAuth();

  useEffect(() => {
    refreshMe();
  }, [refreshMe, location.pathname]);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${isActive
      ? 'bg-stone-900 font-medium text-white'
      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[15rem_1fr]">

        <aside className="md:sticky md:top-24 md:self-start">
          <div className="card-surface p-4">
            <NavLink to="/dashboard" end className="block px-2 py-1.5">
              <span className="text-base font-semibold tracking-tight text-stone-900">Dashboard</span>
            </NavLink>

            <nav className="mt-4 space-y-5">
              <div>
                <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Profile
                </h3>
                <div className="mt-1.5 grid grid-cols-2 gap-1 md:grid-cols-1">
                  <NavLink to="/dashboard/profile/change-password" className={navLinkClass}>
                    <FiLock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Change password
                  </NavLink>
                  <NavLink to="/dashboard/profile/edit-profile" className={navLinkClass}>
                    <FiUser className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Edit profile
                  </NavLink>
                  <NavLink to="/dashboard/profile/deposit" className={navLinkClass}>
                    <FiCreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Deposit
                  </NavLink>
                  <NavLink to="/dashboard/profile/transactions" className={navLinkClass}>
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
                  <NavLink to="/dashboard/my-purchased-products" className={navLinkClass}>
                    <FiShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Purchased
                  </NavLink>
                  <NavLink to="/dashboard/my-listings" className={navLinkClass}>
                    <FiTag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    My listings
                  </NavLink>
                </div>
              </div>

              <div className="border-t border-stone-100 pt-3">
                <button
                  type="button"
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

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
