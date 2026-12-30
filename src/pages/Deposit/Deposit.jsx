import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const Deposit = () => {
  const [amount, setAmount] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('bazzar_buddy_token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleDeposit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    const amountValue = parseInt(amount);
    const accountValue = parseInt(localStorage.getItem('bazzar_buddy_user_account'));

    if (isNaN(amountValue) || isNaN(accountValue)) {
      setErrorMessage('Invalid input. Please enter a valid amount.');
      setIsLoading(false);
      return;
    }

    if (amountValue < 100) {
      setErrorMessage('');
      setIsLoading(false);
      toast.info('Minimum deposit amount is $100.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/transaction/deposit/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: amountValue, account: accountValue }),
      });

      if (response.ok) {
        toast.success(`You have successfully deposited $${amountValue}`);
        setAmount('');
        setIsLoading(false);
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        const data = await response.json();
        setIsLoading(false);
        toast.error(data.message || 'Failed to deposit. Please try again.');
      }
    } catch (error) {
      console.error('Error during deposit:', error);
      setIsLoading(false);
      toast.error('Error during deposit. Please try again.');
    }
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
      <ToastContainer />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Add funds</h1>
        <p className="mt-1.5 text-sm text-stone-500">Deposit money into your BazzarBuddy balance.</p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        <form onSubmit={handleDeposit} className="space-y-5">
          <div>
            <label htmlFor="amount" className="label-field">
              Amount (USD)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input-field"
              placeholder="Minimum $100"
              min="0"
            />
            {errorMessage && (
              <p id="error-container" className="mt-2 text-sm text-red-600">
                {errorMessage}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isLoading}
          >
            {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Deposit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Deposit;
