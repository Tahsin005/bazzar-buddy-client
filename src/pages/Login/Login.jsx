import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FiCheckCircle, FiMail } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import PasswordInput from '../../components/PasswordInput/PasswordInput';
import { FieldError, FormAlert } from '../../components/FormField/FormField';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [resendEmail, setResendEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  useEffect(() => {
    const activated = searchParams.get('activated');
    if (activated === '1') {
      toast.success('Account verified! You can log in now.');
    } else if (activated === '0') {
      toast.error('Verification failed. The link is invalid or has expired.');
    }
  }, [searchParams]);

  const handleLogin = async (event) => {
    event.preventDefault();

    const nextFieldErrors = {};
    if (!username.trim()) nextFieldErrors.username = 'Enter your username.';
    if (!password) nextFieldErrors.password = 'Enter your password.';
    setFieldErrors(nextFieldErrors);
    setFormError('');
    if (Object.keys(nextFieldErrors).length > 0) return;

    setIsLoading(true);
    try {
      const data = await apiFetch('/user/login/', {
        method: 'POST',
        body: { username: username.trim(), password },
        auth: false,
      });
      login(data);
      toast.success('Logged in successfully');

      const from = location.state?.from;
      const target = from ? `${from.pathname}${from.search || ''}` : '/dashboard';
      navigate(target, { replace: true });
    } catch (error) {
      const errors = getFieldErrors(error.data);
      setFieldErrors(errors);
      const message = error.message || 'An error occurred while logging in. Please try again later.';
      if (error.status === 403 && /confirm/i.test(message)) {
        setFormError(message);
        setShowResend(true);
        toast.info(message);
      } else {
        setFormError(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async (event) => {
    event.preventDefault();
    if (isResending) return;

    const email = resendEmail.trim();
    if (!email) {
      toast.error('Enter your email address.');
      return;
    }

    setIsResending(true);
    try {
      const data = await apiFetch('/user/resend_activation/', {
        method: 'POST',
        body: { email },
        auth: false,
      });
      const message =
        data?.detail ||
        'If an unverified account exists for that email, a new confirmation link has been sent.';
      setResendMessage(message);
      setShowResend(false);
      toast.success('Confirmation email sent');
    } catch (error) {
      setResendMessage('');
      toast.error(error.message || 'Could not resend the confirmation email. Please try again later.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in to your account"
      description="Pick up right where you left off — your listings, purchases, and balance are waiting."
      footer={
        <>
          New to BazzarBuddy?{' '}
          <Link to="/register" className="text-link">
            Create an account
          </Link>
        </>
      }
    >
      {formError && (
        <div className="mb-5">
          <FormAlert>{formError}</FormAlert>
        </div>
      )}

      {resendMessage && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-800">
          <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{resendMessage}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-5" noValidate>
        <div>
          <label htmlFor="username" className="label-field">
            Username
          </label>
          <input
            type="text"
            name="username"
            id="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (fieldErrors.username) setFieldErrors((prev) => ({ ...prev, username: '' }));
            }}
            className={`input-field ${fieldErrors.username ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
            placeholder="Enter your username"
            autoComplete="username"
            aria-invalid={fieldErrors.username ? 'true' : undefined}
            aria-describedby={fieldErrors.username ? 'username-error' : undefined}
            required
          />
          <FieldError id="username-error">{fieldErrors.username}</FieldError>
        </div>

        <div>
          <label htmlFor="password" className="label-field">
            Password
          </label>
          <PasswordInput
            id="password"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={fieldErrors.password}
          />
        </div>

        <button type="submit" className="btn-primary w-full" disabled={isLoading}>
          {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Log in'}
        </button>
      </form>

      <div className="mt-6 rounded-2xl bg-stone-50 px-4 py-4">
        <button
          type="button"
          onClick={() => setShowResend((visible) => !visible)}
          aria-expanded={showResend}
          className="flex w-full items-center gap-2 text-left text-sm font-semibold text-stone-700 transition hover:text-stone-900"
        >
          <FiMail className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
          Didn&apos;t get the confirmation email? Resend it
        </button>

        {showResend && (
          <form onSubmit={handleResend} className="mt-4 space-y-3">
            <div>
              <label htmlFor="resend-email" className="label-field">
                Email address
              </label>
              <input
                id="resend-email"
                type="email"
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <button type="submit" className="btn-secondary w-full" disabled={isResending}>
              {isResending ? <Loader className="h-5 w-5" /> : 'Resend confirmation email'}
            </button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
};

export default Login;
