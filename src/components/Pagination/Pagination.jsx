/* eslint-disable react/prop-types */
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ page, totalPages, hasPrevious, hasNext, setPage }) => {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-between gap-3 border-t border-stone-200/80 pt-6"
    >
      <button
        type="button"
        onClick={() => setPage((current) => Math.max(1, current - 1))}
        disabled={!hasPrevious}
        className="btn-secondary h-10 px-4"
      >
        <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
        Previous
      </button>
      <span className="text-sm font-medium text-stone-600">
        Page {page} <span className="text-stone-400">of</span> {totalPages}
      </span>
      <button
        type="button"
        onClick={() => setPage((current) => current + 1)}
        disabled={!hasNext}
        className="btn-secondary h-10 px-4"
      >
        Next
        <FiChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
};

export default Pagination;
