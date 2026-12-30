import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import Loader from '../../components/Loader/Loader';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import PasswordInput from '../../components/PasswordInput/PasswordInput';
import { FieldError, FieldHint, FormAlert } from '../../components/FormField/FormField';

const initialForm = {
  username: '',
  first_name: '',
  last_name: '',
  email: '',
  password: '',
  confirm_password: '',
};

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [registeredEmail, setRegisteredEmail] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((previous) => ({ ...previous, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (formData.password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    }
    if (formData.password !== formData.confirm_password) {
      nextErrors.confirm_password = 'Passwords do not match.';
    }
    setFieldErrors(nextErrors);
    setFormError('');
    if (Object.keys(nextErrors).length > 0) return;

    setIsLoading(true);
    try {
      const data = await apiFetch('/user/register/', {
        method: 'POST',
        body: formData,
        auth: false,
      });
      toast.success(data?.detail || 'Check your mail for confirmation link.');
      setRegisteredEmail(formData.email.trim());
    } catch (error) {
      setFieldErrors(getFieldErrors(error.data));
      setFormError(error.status >= 500 || !error.data ? (error.message || 'An error occurred during registration.') : '');
      if (!error.data || error.status >= 500) {
        toast.error(error.message || 'An error occurred during registration.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (registeredEmail) {
    return (
      <AuthLayout
        eyebrow="One last step"
        title="Check your inbox"
        description="We sent you a confirmation link to finish setting up your account."
      >
        <div className="rounded-2xl border border-stone-200/80 bg-stone-50 p-6 text-center">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-soft text-stone-900">
            <FiMail className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-sm text-stone-600">Confirmation link sent to</p>
          <p className="mt-1 break-all text-base font-bold text-stone-900">{registeredEmail}</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Click the link in the email to activate your account. It can take a minute to arrive —
            remember to check your spam folder.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="btn-primary mt-5 w-full"
        >
          Go to log in
        </button>
        <button
          type="button"
          onClick={() => setRegisteredEmail('')}
          className="mt-3 w-full text-center text-sm font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900"
        >
          Use a different email address
        </button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      eyebrow="Get started"
      title="Create your account"
      description="Start buying and selling on BazzarBuddy in less than a minute."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-link">
            Log in
          </Link>
        </>
      }
    >
      {formError && (
        <div className="mb-5">
          <FormAlert>{formError}</FormAlert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="username" className="label-field">
            Username
          </label>
          <input
            type="text"
            name="username"
            id="username"
            value={formData.username}
            onChange={handleChange}
            className={`input-field ${fieldErrors.username ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
            placeholder="Choose a username"
            autoComplete="username"
            aria-invalid={fieldErrors.username ? 'true' : undefined}
            aria-describedby={fieldErrors.username ? 'username-error' : 'username-help'}
            required
          />
          {fieldErrors.username ? (
            <FieldError id="username-error">{fieldErrors.username}</FieldError>
          ) : (
            <FieldHint id="username-help">Letters, digits and @/./+/-/_ only.</FieldHint>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="first_name" className="label-field">
              First name
            </label>
            <input
              type="text"
              name="first_name"
              id="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className={`input-field ${fieldErrors.first_name ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
              placeholder="First name"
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
              name="last_name"
              id="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className={`input-field ${fieldErrors.last_name ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
              placeholder="Last name"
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
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${fieldErrors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={fieldErrors.email ? 'true' : undefined}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            required
          />
          <FieldError id="email-error">{fieldErrors.email}</FieldError>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="label-field">
              Password
            </label>
            <PasswordInput
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              autoComplete="new-password"
              error={fieldErrors.password}
              helper="At least 8 characters. Avoid common passwords."
            />
            {formData.password && (
              <div className="mt-2 flex gap-1" aria-hidden="true">
                {[
                  formData.password.length >= 8,
                  formData.password.length >= 12 || /\d/.test(formData.password),
                  /[A-Z]/.test(formData.password) || /[^A-Za-z0-9]/.test(formData.password),
                ].map((met, index) => (
                  <span
                    key={index}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      formData.password.length < 8
                        ? 'bg-stone-200'
                        : met
                          ? 'bg-emerald-500'
                          : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          <div>
            <label htmlFor="confirm_password" className="label-field">
              Confirm password
            </label>
            <PasswordInput
              id="confirm_password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              error={fieldErrors.confirm_password}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={isLoading}>
          {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Create account'}
        </button>

        <p className="text-center text-xs leading-relaxed text-stone-500">
          By creating an account you agree to keep your listings accurate and treat other members
          with respect.
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
