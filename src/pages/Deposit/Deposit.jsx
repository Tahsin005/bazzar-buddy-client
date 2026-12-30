import { useState } from 'react';
import { FiArrowRight, FiCreditCard } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import { useAuth } from '../../context/AuthContext';
import { formatMoney } from '../../utils/format';
import Loader from '../../components/Loader/Loader';
import { FieldError, FormAlert } from '../../components/FormField/FormField';

const MIN_DEPOSIT = 100;
const QUICK_AMOUNTS = [100, 250, 500, 1000];

const Deposit = () => {
  const [amount, setAmount] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { account, setBalance } = useAuth();

  const handleDeposit = async (event) => {
    event.preventDefault();

    const amountValue = Number(amount);
    if (!amount || !Number.isFinite(amountValue)) {
      setFieldError('Enter a valid amount.');
      return;
    }
    if (amountValue < MIN_DEPOSIT) {
      setFieldError(`Minimum deposit amount is ${formatMoney(MIN_DEPOSIT)}.`);
      return;
    }

    setFieldError('');
    setFormError('');
    setIsLoading(true);
    try {
      const data = await apiFetch('/transaction/deposit/', {
        method: 'POST',
        body: { amount: amountValue.toFixed(2) },
      });
      setBalance(data.balance);
      toast.success(`You have successfully deposited ${formatMoney(amountValue)}`);
      navigate('/dashboard');
    } catch (error) {
      const fieldErrors = getFieldErrors(error.data);
      setFieldError(Object.values(fieldErrors)[0] || '');
      if (!error.data || error.status >= 500) {
        setFormError(error.message || 'Failed to deposit. Please try again.');
        toast.error(error.message || 'Failed to deposit. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const inputAmount = Number(amount);
  const canQuickAdd = Number.isFinite(inputAmount) && inputAmount >= MIN_DEPOSIT;

  return (
    <div className="animate-page-in mx-auto w-full max-w-xl">
      <div className="mb-7">
        <p className="eyebrow">Balance</p>
        <h1 className="page-title mt-2">Add funds</h1>
        <p className="mt-2.5 text-[15px] text-stone-600">
          Top up your balance to buy items without reaching for a card every time.
        </p>
      </div>

      <div className="card-surface p-6 sm:p-8">
        {account?.balance != null && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl bg-stone-50 px-4 py-3.5">
            <span className="text-sm text-stone-600">Current balance</span>
            <span className="font-display text-xl font-medium tracking-[-0.01em] text-stone-900">
              {formatMoney(account.balance)}
            </span>
          </div>
        )}

        {formError && (
          <div className="mb-5">
            <FormAlert>{formError}</FormAlert>
          </div>
        )}

        <form onSubmit={handleDeposit} className="space-y-5">
          <div>
            <label htmlFor="amount" className="label-field">
              Amount (USD)
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone-400"
                aria-hidden="true"
              >
                $
              </span>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (fieldError) setFieldError('');
                }}
                className={`input-field pl-8 ${
                  fieldError ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''
                }`}
                placeholder={`Minimum ${MIN_DEPOSIT}`}
                min={MIN_DEPOSIT}
                step="0.01"
                inputMode="decimal"
                aria-invalid={fieldError ? 'true' : undefined}
                aria-describedby={fieldError ? 'amount-error' : 'amount-help'}
                required
              />
            </div>
            {fieldError ? (
              <FieldError id="amount-error">{fieldError}</FieldError>
            ) : (
              <p id="amount-help" className="mt-1.5 text-xs text-stone-500">
                Deposits are for demo purposes only — no real payment is processed.
              </p>
            )}
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-stone-500">
              Quick amounts
            </span>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => {
                    setAmount(String(quickAmount));
                    setFieldError('');
                  }}
                  className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                    Number(amount) === quickAmount
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-900'
                  }`}
                >
                  ${quickAmount}
                </button>
              ))}
            </div>
          </div>

          {canQuickAdd && (
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-sun-soft px-4 py-3 text-sm">
              <span className="text-stone-700">New balance after deposit</span>
              <span className="font-display text-lg font-medium text-stone-900">
                {formatMoney(Number(account?.balance ?? 0) + inputAmount)}
              </span>
            </div>
          )}

          <button type="submit" className="btn-primary w-full" disabled={isLoading}>
            {isLoading ? (
              <Loader className="h-5 w-5 border-white/30 border-t-white" />
            ) : (
              <>
                <FiCreditCard className="h-4 w-4" aria-hidden="true" />
                Deposit funds
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Deposit;
