import { Link } from 'react-router-dom';
import { FiPlus, FiTag } from 'react-icons/fi';
import { usePaginatedList } from '../../utils/usePaginatedList';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import Pagination from '../../components/Pagination/Pagination';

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
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Buying & selling</p>
          <h1 className="page-title mt-2">My listings</h1>
          <p className="mt-2.5 text-[15px] text-stone-600">
            Items you&apos;ve put up for sale. Edit the price or details any time.
          </p>
        </div>
        <Link to="/add-products" className="btn-primary shrink-0 self-start sm:self-auto">
          <FiPlus className="h-4 w-4" aria-hidden="true" />
          List a product
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <EmptyState icon={FiTag} title="Could not load listings" description={error} />
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showEdit
                categoryText={(product.categories ?? []).map((category) => category.name).join(', ')}
              />
            ))}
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
          icon={FiTag}
          title="No listings yet"
          description="List your first item and it will show up here for buyers to find."
          action={
            <Link to="/add-products" className="btn-primary">
              List a product
            </Link>
          }
        />
      )}
    </div>
  );
};

export default MyListings;
