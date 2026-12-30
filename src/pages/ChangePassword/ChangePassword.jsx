import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../../utils/authCheck';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleChangePassword = async (event) => {
    event.preventDefault();

    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    const user_id = localStorage.getItem('bazzar_buddy_user_id');

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation password do not match.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch(`${API_BASE_URL}/user/password_change/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, old_password: oldPassword, password: newPassword, password2: confirmPassword }),
      });
      const data = await response.json();
      if (data.message) {
        toast.success('Password changed successfully');
        setIsLoading(false);
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);
      } else {
        setIsLoading(false);
        toast.error('Old password is not correct!');
        setTimeout(() => {
          navigate('/dashboard/profile/change-password');
        }, 3000);
      }
    } catch (error) {
      console.error('Error changing password:', error);
      setIsLoading(false);
      toast.error('Error changing password. Please try again.');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
      <ToastContainer />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Change password</h1>
        <p className="mt-1.5 text-sm text-stone-500">
          Choose a strong password you don&apos;t use elsewhere.
        </p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        <form onSubmit={handleChangePassword} className="space-y-5">
          <div>
            <label htmlFor="old-password" className="label-field">
              Current password
            </label>
            <input
              type="password"
              name="old-password"
              id="old-password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="input-field"
              autoComplete="current-password"
            />
          </div>

          <div>
            <label htmlFor="new-password" className="label-field">
              New password
            </label>
            <input
              type="password"
              name="new-password"
              id="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input-field"
              autoComplete="new-password"
            />
          </div>

          <div>
            <label htmlFor="confirm-password" className="label-field">
              Confirm new password
            </label>
            <input
              type="password"
              name="confirm-password"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input-field"
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isLoading}
          >
            {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
