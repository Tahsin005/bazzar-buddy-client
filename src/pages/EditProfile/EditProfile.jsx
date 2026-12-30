import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const EditProfile = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const user_id = localStorage.getItem('bazzar_buddy_user_id');
  const user_account = localStorage.getItem('bazzar_buddy_user_account');
  const navigate = useNavigate();

  useEffect(() => {
    const loadInstance = () => {
      setIsLoading(true);
      try {
        fetch(`${API_BASE_URL}/user/allUser/${user_id}/`)
          .then((res) => res.json())
          .then((user) => {
            setFirstName(user.first_name);
            setLastName(user.last_name);
            setEmail(user.email);
            try {
              fetch(`${API_BASE_URL}/user/account/${user_account}/`)
                .then((response) => response.json())
                .then(() => {
                  setIsLoading(false);
                });
            } catch (error) {
              console.log(error);
              setIsLoading(false);
            }
          });
      } catch (error) {
        console.log(error);
        setIsLoading(false);
      }
    };

    if (user_account && user_id) {
      loadInstance();
    }
  }, [user_id, user_account]);

  const handleEditProfile = async (event) => {
    event.preventDefault();

    if (!firstName || !lastName || !email) {
      toast.error('All fields are required.');
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('email', email);

    try {
      await fetch(`${API_BASE_URL}/user/update/${user_id}/`, {
        method: 'PATCH',
        body: formData,
      });
      toast.success('Account updated successfully');
      setTimeout(() => {
        navigate('/dashboard/profile/edit-profile');
      }, 2000);
    } catch (error) {
      console.log('Error updating account:', error);
      toast.error('Error updating account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
      <ToastContainer />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Edit profile</h1>
        <p className="mt-1.5 text-sm text-stone-500">Update your basic account information.</p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        {isLoading && !firstName ? (
          <div className="flex h-52 items-center justify-center">
            <Loader className="h-8 w-8" />
          </div>
        ) : (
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
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Update profile"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditProfile;
