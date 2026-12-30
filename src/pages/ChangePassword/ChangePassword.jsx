import { useState } from 'react';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { replaceToken } = useAuth();

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    if (newPassword !== confirmPassword) {
      toast.error('New password and confirmation password do not match.');
      return;
    }

    setIsSaving(true);
    try {
      const data = await apiFetch('/user/password_change/', {
        method: 'POST',
        body: {
          old_password: oldPassword,
          new_password: newPassword,
          new_password2: confirmPassword,
        },
      });
      // The server rotates the token on password change; keep this session logged in.
      if (data?.token) replaceToken(data.token);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success(data?.detail || 'Password changed successfully');
    } catch (error) {
      toast.error(error.message || 'Error changing password. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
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
              required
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
              required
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
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isSaving}
          >
            {isSaving ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
