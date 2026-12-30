import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiInfo, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import { FieldError, FieldHint, FormAlert } from '../../components/FormField/FormField';

const EditProfile = () => {
  const { user, applyMe, logout } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState(user?.first_name ?? '');
  const [lastName, setLastName] = useState(user?.last_name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFirstName(user.first_name ?? '');
    setLastName(user.last_name ?? '');
    setEmail(user.email ?? '');
    // Only reset the form when switching users, not when the same user is refreshed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleEditProfile = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    const nextErrors = {};
    if (!firstName.trim()) nextErrors.first_name = 'Enter your first name.';
    if (!lastName.trim()) nextErrors.last_name = 'Enter your last name.';
    if (!email.trim()) nextErrors.email = 'Enter your email address.';
    setFieldErrors(nextErrors);
    setFormError('');
    if (Object.keys(nextErrors).length > 0) return;

    setIsSaving(true);
    try {
      const data = await apiFetch('/user/me/', {
        method: 'PATCH',
        body: {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim(),
        },
      });
      if (data?.requires_verification) {
        // The server deactivated the account and revoked the token until the
        // new email address is confirmed.
        await logout();
        toast.info(data.detail || 'Check your new email address for a confirmation link.');
        navigate('/login', { replace: true });
        return;
      }
      applyMe(data);
      toast.success('Account updated successfully');
    } catch (error) {
      const errors = getFieldErrors(error.data);
      setFieldErrors(errors);
      const hasOnlyFieldErrors = Object.keys(errors).length > 0 && error.status < 500;
      if (!hasOnlyFieldErrors) {
        setFormError(error.message || 'Error updating account. Please try again.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="flex h-52 items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  const emailChanged = email.trim().toLowerCase() !== (user.email || '').toLowerCase();

  return (
    <div className="animate-page-in mx-auto w-full max-w-xl">
      <div className="mb-7">
        <p className="eyebrow">Account</p>
        <h1 className="page-title mt-2">Edit profile</h1>
        <p className="mt-2.5 text-[15px] text-stone-600">
          Update your basic account information.
        </p>
      </div>

      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3.5 text-sm text-stone-700">
        <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
        <p className="leading-relaxed">
          Your username <span className="font-semibold">@{user.username}</span> can&apos;t be
          changed.
        </p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        {formError && (
          <div className="mb-6">
            <FormAlert>{formError}</FormAlert>
          </div>
        )}

        {emailChanged && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl bg-sun-soft px-4 py-3.5 text-sm text-stone-800">
            <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p className="leading-relaxed">
              Changing your email signs you out and sends a confirmation link to the new address.
              Your account reactivates once you confirm it.
            </p>
          </div>
        )}

        <form onSubmit={handleEditProfile} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="first_name" className="label-field">
                First name
              </label>
              <input
                type="text"
                id="first_name"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (fieldErrors.first_name) setFieldErrors((prev) => ({ ...prev, first_name: '' }));
                }}
                className={`input-field ${fieldErrors.first_name ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                autoComplete="given-name"
                aria-invalid={fieldErrors.first_name ? 'true' : undefined}
                required
              />
              <FieldError id="first_name-error">{fieldErrors.first_name}</FieldError>
            </div>
            <div>
              <label htmlFor="last_name" className="label-field">
                Last name
              </label>
              <input
                type="text"
                id="last_name"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  if (fieldErrors.last_name) setFieldErrors((prev) => ({ ...prev, last_name: '' }));
                }}
                className={`input-field ${fieldErrors.last_name ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                autoComplete="family-name"
                aria-invalid={fieldErrors.last_name ? 'true' : undefined}
                required
              />
              <FieldError id="last_name-error">{fieldErrors.last_name}</FieldError>
            </div>
          </div>

          <div>
            <label htmlFor="email" className="label-field">
              Email address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              className={`input-field ${fieldErrors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
              autoComplete="email"
              aria-invalid={fieldErrors.email ? 'true' : undefined}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              required
            />
            {fieldErrors.email ? (
              <FieldError id="email-error">{fieldErrors.email}</FieldError>
            ) : (
              <FieldHint>Used for account notices and confirmation links.</FieldHint>
            )}
          </div>

          <button type="submit" className="btn-primary w-full" disabled={isSaving}>
            {isSaving ? (
              <Loader className="h-5 w-5 border-white/30 border-t-white" />
            ) : (
              <>
                <FiUser className="h-4 w-4" aria-hidden="true" />
                Update profile
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
