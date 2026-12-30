import { useEffect, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { loadCategories } from '../../utils/categories';
import { usePaginatedList } from '../../utils/usePaginatedList';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';

const PAGE_SIZE = 9;
const DEFAULT_FILTERS = { search: '', categories: [], maxPrice: '' };

const Products = () => {
  const [maxPrice, setMaxPrice] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);

  const [categories, setCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');

  useEffect(() => {
    let active = true;
    loadCategories()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch((error) => {
        if (!active) return;
        setCategoriesError(error.message || 'Could not load categories.');
      })
      .finally(() => {
        if (active) setIsCategoriesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const {
    page,
    setPage,
    items: products,
    totalCount,
    hasNext,
    hasPrevious,
    totalPages,
    isLoading: isProductsLoading,
    error: productsError,
  } = usePaginatedList(
    (pageNumber) => {
      const params = new URLSearchParams({
        available: 'true',
        page: String(pageNumber),
        page_size: String(PAGE_SIZE),
      });
      if (appliedFilters.maxPrice !== '') {
        params.append('max_price', appliedFilters.maxPrice);
      }
      appliedFilters.categories.forEach((slug) => params.append('categories__slug', slug));
      if (appliedFilters.search) params.append('search', appliedFilters.search);
      return `/product/list/?${params.toString()}`;
    },
    [appliedFilters],
    PAGE_SIZE,
    { auth: false },
  );

  const hasDraftFilters =
    searchTerm.trim() !== '' || selectedCategories.length > 0 || maxPrice.trim() !== '';

  const applyFilters = (nextFilters) => {
    if (page !== 1) {
      setPage(1);
    }
    setAppliedFilters({ ...nextFilters, categories: [...nextFilters.categories] });
  };

  const handleApply = () => {
    const trimmedPrice = maxPrice.trim();
    if (trimmedPrice !== '') {
      if (!/^\d+(\.\d{1,2})?$/.test(trimmedPrice)) {
        toast.error('Enter a max price with up to two decimal places.');
        return;
      }
    }
    applyFilters({
      search: searchTerm.trim(),
      categories: [...selectedCategories],
      maxPrice: trimmedPrice,
    });
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setMaxPrice('');
    applyFilters(DEFAULT_FILTERS);
  };

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategories((prevSelectedCategories) =>
      prevSelectedCategories.includes(categorySlug)
        ? prevSelectedCategories.filter((c) => c !== categorySlug)
        : [...prevSelectedCategories, categorySlug],
    );
  };

  return (
    <div className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="mb-8">
        <h1 className="page-title">Products</h1>
        <p className="mt-1.5 text-sm text-stone-500">
          {isProductsLoading
            ? 'Loading listings…'
            : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} available`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="section-title">Filters</h2>
              {hasDraftFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="mt-4 space-y-5">
              <div>
                <label htmlFor="product-search" className="label-field">
                  Search
                </label>
                <input
                  id="product-search"
                  type="text"
                  className="input-field"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleApply();
                    }
                  }}
                />
              </div>

              <div>
                <span className="label-field">Categories</span>
                {isCategoriesLoading ? (
                  <div className="flex justify-center py-4">
                    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-stone-200 border-t-stone-900" />
                  </div>
                ) : categoriesError ? (
                  <p className="text-sm text-red-600">{categoriesError}</p>
                ) : (
                  <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                    {categories.map((category) => (
                      <label
                        key={category.id}
                        className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700"
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-stone-300 accent-stone-900"
                          checked={selectedCategories.includes(category.slug)}
                          onChange={() => handleCategoryChange(category.slug)}
                        />
                        {category.name}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="max-price" className="label-field">
                  Max price (USD)
                </label>
                <input
                  id="max-price"
                  type="number"
                  className="input-field"
                  min="0"
                  step="0.01"
                  placeholder="Any"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>

              <button type="button" onClick={handleApply} className="btn-primary w-full">
                Apply filters
              </button>
            </div>
          </div>
        </aside>

        <section>
          {isProductsLoading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : productsError ? (
            <EmptyState
              icon={FiSearch}
              title="Could not load products"
              description={productsError}
              action={
                <button type="button" onClick={handleApply} className="btn-secondary mt-5">
                  Try again
                </button>
              }
            />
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

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-4">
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
              icon={FiSearch}
              title="No products found"
              description="Try widening your price range or clearing some category filters."
              action={
                hasDraftFilters ? (
                  <button type="button" onClick={handleClearFilters} className="btn-secondary mt-5">
                    Clear filters
                  </button>
                ) : null
              }
            />
          )}
        </section>
      </div>
    </div>
  );
};

export default Products;
