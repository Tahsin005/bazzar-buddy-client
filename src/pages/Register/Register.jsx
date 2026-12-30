import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { username, first_name, last_name, email, password, confirm_password } = formData;
    if (!username || !first_name || !last_name || !email || !password || !confirm_password) {
      toast.warning('Please fill out all fields.');
      return;
    }

    if (password !== confirm_password) {
      toast.error('Passwords do not match.');
      return;
    }
    setIsLoading(true);

    try {
      fetch(`${API_BASE_URL}/user/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((data) => {
          setIsLoading(false);
          if (data.error) {
            toast.error(`${data.error}`);
          } else if (data.username && Array.isArray(data.username)) {
            toast.error(`${data.username[0]}`);
          } else {
            toast.success("Check your mail for confirmation link.");
            setTimeout(() => {
              navigate('/login');
            }, 2000);
          }
        })
        .catch((error) => {
          setIsLoading(false);
          console.log("Error during registration:", error);
          toast.error("An error occurred during registration.");
        });

    } catch (err) {
      setIsLoading(false);
      console.log(err);
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <section className="container-page animate-page-in py-10 sm:py-16">
      <ToastContainer />
      <div className="mx-auto w-full max-w-lg">
        <div className="card-surface p-6 sm:p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Create your account</h1>
            <p className="mt-1.5 text-sm text-stone-500">Start buying and selling on BazzarBuddy.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                className="input-field"
                placeholder="Choose a username"
                autoComplete="username"
                required
              />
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
                  className="input-field"
                  placeholder="First name"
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
                  name="last_name"
                  id="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Last name"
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
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="you@example.com"
                autoComplete="email"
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
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />
            </div>

            <div>
              <label htmlFor="confirm_password" className="label-field">
                Confirm password
              </label>
              <input
                type="password"
                name="confirm_password"
                id="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                className="input-field"
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
              />
            </div>

            <button type="submit" className="btn-primary mt-2 w-full" disabled={isLoading}>
              {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
