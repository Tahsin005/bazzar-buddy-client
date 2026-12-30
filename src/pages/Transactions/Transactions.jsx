import { FiArrowDownLeft, FiArrowUp, FiArrowUpRight, FiInbox, FiPlusCircle } from 'react-icons/fi';
import { usePaginatedList } from '../../utils/usePaginatedList';
import { formatMoney } from '../../utils/format';
import EmptyState from '../../components/EmptyState/EmptyState';
import Pagination from '../../components/Pagination/Pagination';

const PAGE_SIZE = 10;

const getTypeMeta = (transactionType) => {
  switch (transactionType?.toLowerCase()) {
    case 'deposit':
      return { badge: 'bg-sky-50 text-sky-700', sign: '+', tone: 'text-sky-700', icon: FiPlusCircle };
    case 'receive':
      return { badge: 'bg-emerald-50 text-emerald-700', sign: '+', tone: 'text-emerald-700', icon: FiArrowDownLeft };
    case 'pay':
      return { badge: 'bg-red-50 text-red-700', sign: '−', tone: 'text-stone-900', icon: FiArrowUpRight };
    default:
      return { badge: 'bg-stone-100 text-stone-600', sign: '', tone: 'text-stone-900', icon: FiArrowUp };
  }
};

const formatDateTime = (timestamp) =>
  new Date(timestamp).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const Transactions = () => {
  const {
    page,
    setPage,
    items: transactions,
    hasNext,
    hasPrevious,
    totalPages,
    isLoading,
    error,
  } = usePaginatedList(
    (pageNumber) => `/transaction/transactions/?page=${pageNumber}&page_size=${PAGE_SIZE}`,
    [],
    PAGE_SIZE,
  );

  return (
    <div className="animate-page-in mx-auto w-full max-w-5xl">
      <div className="mb-7">
        <p className="eyebrow">Balance</p>
        <h1 className="page-title mt-2">Transactions</h1>
        <p className="mt-2.5 text-[15px] text-stone-600">
          A record of every deposit, payment, and incoming fund on your account.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-20 animate-pulse rounded-2xl bg-stone-200/50" />
          ))}
        </div>
      ) : transactions.length > 0 ? (
        <>

          <ul className="space-y-3 md:hidden">
            {transactions.map((transaction) => {
              const meta = getTypeMeta(transaction.transaction_type);
              return (
                <li key={transaction.id} className="card-surface p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`badge-soft min-w-0 truncate ${meta.badge}`}>
                      {transaction.transaction_type}
                    </span>
                    <span className={`shrink-0 font-display text-lg font-medium ${meta.tone}`}>
                      {meta.sign}
                      {formatMoney(transaction.amount)}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-stone-500">
                    <span className="min-w-0 truncate">
                      {transaction.product_name || 'Balance top-up'}
                    </span>
                    <span className="shrink-0">{formatDateTime(transaction.timestamp)}</span>
                  </div>
                  <p className="mt-2 border-t border-stone-100 pt-2 text-xs text-stone-500">
                    Balance after: {formatMoney(transaction.balance_after_transaction)}
                  </p>
                </li>
              );
            })}
          </ul>


          <div className="card-surface hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <caption className="sr-only">Your transaction history</caption>
                <thead>
                  <tr className="border-b border-stone-100 bg-stone-50 text-left text-[11px] font-bold uppercase tracking-[0.12em] text-stone-500">
                    <th scope="col" className="px-5 py-3.5">Type</th>
                    <th scope="col" className="px-5 py-3.5">Item</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Amount</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Balance after</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {transactions.map((transaction) => {
                    const meta = getTypeMeta(transaction.transaction_type);
                    return (
                      <tr key={transaction.id} className="text-stone-700 transition hover:bg-stone-50/60">
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <span className={`badge-soft ${meta.badge}`}>
                            {transaction.transaction_type}
                          </span>
                        </td>
                        <td className="max-w-[16rem] px-5 py-3.5">
                          <span className="block truncate text-stone-600">
                            {transaction.product_name || '—'}
                          </span>
                        </td>
                        <td
                          className={`whitespace-nowrap px-5 py-3.5 text-right font-display text-[1.05rem] font-medium ${meta.tone}`}
                        >
                          {meta.sign}
                          {formatMoney(transaction.amount)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-right text-stone-600">
                          {formatMoney(transaction.balance_after_transaction)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-right text-stone-500">
                          {formatDateTime(transaction.timestamp)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
            setPage={setPage}
          />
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
