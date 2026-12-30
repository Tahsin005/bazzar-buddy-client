import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';

const Deposit = () => {
  const [amount, setAmount] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setBalance } = useAuth();

  const handleDeposit = async (event) => {
    event.preventDefault();

    const amountValue = Number(amount);
    if (!amount || !Number.isFinite(amountValue)) {
      setErrorMessage('Invalid input. Please enter a valid amount.');
      return;
    }
    if (amountValue < 100) {
      setErrorMessage('Minimum deposit amount is $100.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);
    try {
      const data = await apiFetch('/transaction/deposit/', {
        method: 'POST',
        body: { amount: amountValue.toFixed(2) },
      });
      setBalance(data.balance);
      toast.success(`You have successfully deposited $${amountValue.toLocaleString()}`);
      setAmount('');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to deposit. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-page-in mx-auto w-full max-w-lg">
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
              onChange={(e) => {
                setAmount(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              className="input-field"
              placeholder="Minimum $100"
              min="100"
              step="0.01"
              required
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
            {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Deposit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Deposit;
