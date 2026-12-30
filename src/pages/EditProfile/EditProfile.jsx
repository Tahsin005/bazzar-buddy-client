import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';

const EditProfile = () => {
  const { user, applyMe, logout } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState(user?.first_name ?? '');
  const [lastName, setLastName] = useState(user?.last_name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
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

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast.error('All fields are required.');
      return;
    }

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
      toast.error(error.message || 'Error updating account. Please try again.');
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

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Edit profile</h1>
        <p className="mt-1.5 text-sm text-stone-500">Update your basic account information.</p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        <form onSubmit={handleEditProfile} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="first_name" className="label-field">
                First name
              </label>
              <input
                type="text"
                id="first_name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="input-field"
                autoComplete="given-name"
                required
              />
            </div>
            <div>
              <label htmlFor="last_name" className="label-field">
                Last name
              </label>
              <input
                type="text"
                id="last_name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="input-field"
                autoComplete="family-name"
                required
              />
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
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              autoComplete="email"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isSaving}
          >
            {isSaving ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Update profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
