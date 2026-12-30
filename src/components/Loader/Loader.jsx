// eslint-disable-next-line react/prop-types
const Loader = ({ className = 'h-8 w-8' }) => (
  <span
    role="status"
    aria-label="Loading"
    className={`inline-block animate-spin rounded-full border-2 border-stone-200 border-t-stone-900 ${className}`}
  />
);

export default Loader;
