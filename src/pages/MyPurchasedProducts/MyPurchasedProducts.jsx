import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { usePaginatedList } from '../../utils/usePaginatedList';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import Pagination from '../../components/Pagination/Pagination';

const PAGE_SIZE = 9;

const MyPurchasedProducts = () => {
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
    (pageNumber) => `/product/bought/?page=${pageNumber}&page_size=${PAGE_SIZE}`,
    [],
    PAGE_SIZE,
  );

  return (
    <div className="animate-page-in">
      <div className="mb-7">
        <p className="eyebrow">Buying & selling</p>
        <h1 className="page-title mt-2">Purchased items</h1>
        <p className="mt-2.5 text-[15px] text-stone-600">
          Everything you&apos;ve bought through BazzarBuddy, in one place.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <EmptyState icon={FiShoppingBag} title="Could not load purchases" description={error} />
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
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
          icon={FiShoppingBag}
          title="Nothing purchased yet"
          description="Products you buy with your balance will appear here."
          action={
            <Link to="/products" className="btn-primary">
              Browse products
            </Link>
          }
        />
      )}
    </div>
  );
};

export default MyPurchasedProducts;
