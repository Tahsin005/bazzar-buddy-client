import { Link } from 'react-router-dom';
import { FiTag } from 'react-icons/fi';
import { usePaginatedList } from '../../utils/usePaginatedList';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';

const PAGE_SIZE = 9;

const MyListings = () => {
  const {
    page,
    setPage,
    items: products,
    hasNext,
    hasPrevious,
    totalPages,
    isLoading,
    error,
  } = usePaginatedList(
    (pageNumber) => `/product/added/?page=${pageNumber}&page_size=${PAGE_SIZE}`,
    [],
    PAGE_SIZE,
  );

  return (
    <div className="animate-page-in">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">My listings</h1>
        <p className="mt-1.5 text-sm text-stone-500">Items you&apos;ve put up for sale.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <EmptyState
          icon={FiTag}
          title="Could not load listings"
          description={error}
        />
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryText={(product.categories ?? []).map((category) => category.name).join(', ')}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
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
                type="button"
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
          icon={FiTag}
          title="No listings yet"
          description="List your first item and it will show up here."
          action={
            <Link to="/add-products" className="btn-primary mt-5">
              List a product
            </Link>
          }
        />
      )}
    </div>
  );
};

export default MyListings;
