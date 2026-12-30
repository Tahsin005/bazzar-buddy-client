import { useEffect, useState } from 'react';
import { FiInbox } from 'react-icons/fi';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';

const PAGE_SIZE = 10;

const formatMoney = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return `$${value}`;
  return `$${num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  useEffect(() => {
    const user_id = localStorage.getItem('bazzar_buddy_user_id');
    if (!user_id) {
      setErrorMessage('User not found. Please log in.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const fetchTransactions = async () => {
      try {
        const params = new URLSearchParams({
          page: String(page),
          page_size: String(PAGE_SIZE),
        });
        const response = await fetch(`${API_BASE_URL}/transaction/transactions/${user_id}/?${params.toString()}`);
        if (!response.ok) {
          throw new Error('Failed to fetch transactions');
        }
        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.results ?? []);
        setTransactions(items);
        setTotalCount(Array.isArray(data) ? items.length : (data.count ?? items.length));
        setHasNext(Boolean(data.next));
        setHasPrevious(Boolean(data.previous));
      } catch (error) {
        console.error('Error fetching transactions:', error);
        setErrorMessage('Error fetching transactions. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, [page]);

  const getBadgeClass = (transactionType) => {
    switch (transactionType?.toLowerCase()) {
      case 'deposit':
        return 'badge-soft bg-sky-50 text-sky-700';
      case 'receive':
        return 'badge-soft bg-emerald-50 text-emerald-700';
      case 'pay':
        return 'badge-soft bg-red-50 text-red-700';
      default:
        return 'badge-soft bg-stone-100 text-stone-600';
    }
  };

  const isOutgoing = (transactionType) => transactionType?.toLowerCase() === 'pay';

  return (
    <div className="animate-page-in mx-auto w-full max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Transactions</h1>
        <p className="mt-1.5 text-sm text-stone-500">A record of deposits, payments, and incoming funds.</p>
      </div>

      {errorMessage && (
        <div id="error-container" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {isLoading ? (
        <div className="flex h-52 items-center justify-center">
          <Loader className="h-8 w-8" />
        </div>
      ) : transactions.length > 0 ? (
        <>
          <div className="card-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Balance after</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {transactions.map((transaction, index) => (
                    <tr key={index} className="text-stone-700">
                      <td className={`whitespace-nowrap px-4 py-3 font-medium ${isOutgoing(transaction.transaction_type) ? 'text-stone-900' : 'text-emerald-700'}`}>
                        {isOutgoing(transaction.transaction_type) ? '-' : '+'}
                        {formatMoney(transaction.amount)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {formatMoney(transaction.balance_after_transaction)}
                      </td>
                      <td className="px-4 py-3">
                        <span className={getBadgeClass(transaction.transaction_type)}>
                          {transaction.transaction_type}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-stone-500">
                        {new Date(transaction.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!hasPrevious}
                className="btn-secondary h-10 px-4"
              >
                Previous
              </button>
              <span className="text-sm text-stone-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!hasNext}
                className="btn-secondary h-10 px-4"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon={FiInbox}
          title="No transactions yet"
          description="Deposits and purchases will show up here once you start using your account."
        />
      )}
    </div>
  );
};

export default Transactions;
