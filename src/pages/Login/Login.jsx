import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../../utils/api';
import { notifyAuthChange } from '../../utils/authCheck';
import Loader from '../../components/Loader/Loader';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username || !password) {
      toast.error("Please fill in both username and password.");
      return;
    }

    setIsLoading(true);

    fetch(`${API_BASE_URL}/user/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.token && data.user_id) {
          localStorage.setItem("bazzar_buddy_token", data.token);
          localStorage.setItem("bazzar_buddy_user_id", data.user_id);
          const user_id = data.user_id;

          fetch(`${API_BASE_URL}/user/account/?user_id=${user_id}`)
            .then((res) => res.json())
            .then((value) => {
              var ID = 0;
              value.forEach(element => {
                if (element.user === data.user_id) {
                  ID = element.id;
                }
              });

              if (data && value && ID) {
                localStorage.setItem("bazzar_buddy_user_account", ID);
                localStorage.setItem("bazzar_buddy_username", username);
                notifyAuthChange();
                setIsLoading(false);

                toast.success('Logged in successfully');

                setTimeout(() => {
                  navigate('/');
                }, 2000);
              }
            })
            .catch((err) => {
              console.error("Error fetching account details:", err);
              toast.error("Failed to retrieve user account details.");
              setIsLoading(false);
            });
        } else {
          toast.error("Invalid username or password.");
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
        toast.error("An error occurred while logging in. Please try again later.");
        setIsLoading(false);
      });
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
              {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900">
              Register here
            </Link>
          </p>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Login;
