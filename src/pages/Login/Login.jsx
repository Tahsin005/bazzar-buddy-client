import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [resendEmail, setResendEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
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

    if (!username || !password) {
      toast.error('Please fill in both username and password.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await apiFetch('/user/login/', {
        method: 'POST',
        body: { username, password },
        auth: false,
      });
      login(data);
      toast.success('Logged in successfully');

      const from = location.state?.from;
      const target = from ? `${from.pathname}${from.search || ''}` : '/dashboard';
      navigate(target, { replace: true });
    } catch (error) {
      if (error.status === 403 && /confirm/i.test(error.message || '')) {
        toast.info(error.message);
        setShowResend(true);
      } else {
        toast.error(error.message || 'An error occurred while logging in. Please try again later.');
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
      toast.success(data?.detail || 'If an unverified account exists for that email, a new confirmation link has been sent.');
      setShowResend(false);
    } catch (error) {
      toast.error(error.message || 'Could not resend the confirmation email. Please try again later.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <section className="container-page animate-page-in py-10 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        <div className="card-surface p-6 sm:p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Welcome back</h1>
            <p className="mt-1.5 text-sm text-stone-500">Log in to your BazzarBuddy account.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="username" className="label-field">
                Username
              </label>
              <input
                type="text"
                name="username"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field"
                placeholder="Enter your username"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="label-field">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            <button type="submit" className="btn-primary mt-2 w-full" disabled={isLoading}>
              {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Log in'}
            </button>
          </form>

          <div className="mt-5 border-t border-stone-100 pt-5">
            <button
              type="button"
              onClick={() => setShowResend((visible) => !visible)}
              className="text-sm font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900 hover:decoration-stone-900"
            >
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
                <button
                  type="submit"
                  className="btn-secondary w-full"
                  disabled={isResending}
                >
                  {isResending ? <Loader className="h-5 w-5" /> : 'Resend confirmation email'}
                </button>
              </form>
            )}
          </div>

          <p className="mt-6 text-center text-sm text-stone-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
