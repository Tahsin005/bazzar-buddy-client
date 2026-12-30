import { useState } from 'react';
import { FiCheck, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import PasswordInput from '../../components/PasswordInput/PasswordInput';
import { FormAlert } from '../../components/FormField/FormField';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [justChanged, setJustChanged] = useState(false);
  const { replaceToken } = useAuth();

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    const nextErrors = {};
    if (!oldPassword) nextErrors.old_password = 'Enter your current password.';
    if (newPassword.length < 8) nextErrors.new_password = 'Use at least 8 characters.';
    if (newPassword !== confirmPassword) {
      nextErrors.new_password2 = 'New passwords do not match.';
    }
    setFieldErrors(nextErrors);
    setFormError('');
    if (Object.keys(nextErrors).length > 0) return;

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
      setJustChanged(true);
      toast.success(data?.detail || 'Password changed successfully');
    } catch (error) {
      const errors = getFieldErrors(error.data);
      setFieldErrors(errors);
      const hasOnlyFieldErrors = Object.keys(errors).length > 0 && error.status < 500;
      if (!hasOnlyFieldErrors) {
        setFormError(error.message || 'Error changing password. Please try again.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const clearFieldError = (field) => {
    if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-xl">
      <div className="mb-7">
        <p className="eyebrow">Account</p>
        <h1 className="page-title mt-2">Change password</h1>
        <p className="mt-2.5 text-[15px] text-stone-600">
          Choose a strong password you don&apos;t use elsewhere.
        </p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        {justChanged && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-800">
            <FiCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed">
              Password updated. This device stays signed in — other devices were signed out.
            </p>
          </div>
        )}

        {formError && (
          <div className="mb-6">
            <FormAlert>{formError}</FormAlert>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-5" noValidate>
          <div>
            <label htmlFor="old-password" className="label-field">
              Current password
            </label>
            <PasswordInput
              id="old-password"
              name="old-password"
              value={oldPassword}
              onChange={(e) => {
                setOldPassword(e.target.value);
                clearFieldError('old_password');
              }}
              placeholder="Enter your current password"
              autoComplete="current-password"
              error={fieldErrors.old_password}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="new-password" className="label-field">
                New password
              </label>
              <PasswordInput
                id="new-password"
                name="new-password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  clearFieldError('new_password');
                  setJustChanged(false);
                }}
                placeholder="Create a new password"
                autoComplete="new-password"
                error={fieldErrors.new_password}
                helper="At least 8 characters. Avoid common passwords."
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="label-field">
                Confirm new password
              </label>
              <PasswordInput
                id="confirm-password"
                name="confirm-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError('new_password2');
                }}
                placeholder="Re-enter the new password"
                autoComplete="new-password"
                error={fieldErrors.new_password2}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full" disabled={isSaving}>
            {isSaving ? (
              <Loader className="h-5 w-5 border-white/30 border-t-white" />
            ) : (
              <>
                <FiLock className="h-4 w-4" aria-hidden="true" />
                Update password
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
