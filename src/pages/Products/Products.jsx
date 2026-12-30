import { useEffect, useState } from 'react';
import { FiChevronDown, FiSearch, FiSliders, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { loadCategories } from '../../utils/categories';
import { usePaginatedList } from '../../utils/usePaginatedList';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import PageHeader from '../../components/PageHeader/PageHeader';
import Pagination from '../../components/Pagination/Pagination';

const PAGE_SIZE = 9;
const DEFAULT_FILTERS = { search: '', categories: [], maxPrice: '' };

const Products = () => {
  const [maxPrice, setMaxPrice] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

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
  const activeFilterCount =
    appliedFilters.categories.length +
    (appliedFilters.search ? 1 : 0) +
    (appliedFilters.maxPrice !== '' ? 1 : 0);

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
    setShowFilters(false);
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
        ? prevSelectedCategories.filter((slug) => slug !== categorySlug)
        : [...prevSelectedCategories, categorySlug],
    );
  };

  const removeActiveFilter = (type, value) => {
    const next = {
      search: appliedFilters.search,
      categories: [...appliedFilters.categories],
      maxPrice: appliedFilters.maxPrice,
    };
    if (type === 'search') {
      next.search = '';
      setSearchTerm('');
    } else if (type === 'category') {
      next.categories = next.categories.filter((slug) => slug !== value);
      setSelectedCategories((previous) => previous.filter((slug) => slug !== value));
    } else if (type === 'price') {
      next.maxPrice = '';
      setMaxPrice('');
    }
    applyFilters(next);
  };

  const activeChips = [
    ...(appliedFilters.search
      ? [{ key: 'search', label: `“${appliedFilters.search}”`, onRemove: () => removeActiveFilter('search') }]
      : []),
    ...appliedFilters.categories.map((slug) => {
      const match = categories.find((category) => category.slug === slug);
      return {
        key: `category-${slug}`,
        label: match?.name ?? slug,
        onRemove: () => removeActiveFilter('category', slug),
      };
    }),
    ...(appliedFilters.maxPrice !== ''
      ? [
          {
            key: 'price',
            label: `Under $${appliedFilters.maxPrice}`,
            onRemove: () => removeActiveFilter('price'),
          },
        ]
      : []),
  ];

  return (
    <div className="container-page animate-page-in pt-8 sm:pt-12">
      <PageHeader
        eyebrow="Marketplace"
        title="Browse products"
        description={
          isProductsLoading
            ? 'Loading listings…'
            : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} available right now.`
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-expanded={showFilters}
            aria-controls="product-filters"
            className="btn-secondary w-full justify-between lg:hidden"
          >
            <span className="inline-flex items-center gap-2">
              <FiSliders className="h-4 w-4" aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </span>
            <FiChevronDown
              className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <div
            id="product-filters"
            className={`${showFilters ? 'mt-3 block' : 'hidden'} lg:mt-0 lg:block`}
          >
            <div className="card-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold tracking-[-0.01em] text-stone-900">Refine</h2>
                {hasDraftFilters && (
                  <button type="button" onClick={handleClearFilters} className="text-link text-xs">
                    Clear all
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <label htmlFor="product-search" className="label-field">
                    Search
                  </label>
                  <div className="relative">
                    <FiSearch
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                      aria-hidden="true"
                    />
                    <input
                      id="product-search"
                      type="text"
                      className="input-field pl-10"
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
                    <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
                      {categories.map((category) => (
                        <label
                          key={category.id}
                          className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-stone-700 transition hover:bg-stone-50"
                        >
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-stone-300 accent-brand"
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
                    Max price
                  </label>
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone-400"
                      aria-hidden="true"
                    >
                      $
                    </span>
                    <input
                      id="max-price"
                      type="number"
                      className="input-field pl-8"
                      min="0"
                      step="0.01"
                      placeholder="Any"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleApply();
                        }
                      }}
                    />
                  </div>
                </div>

                <button type="button" onClick={handleApply} className="btn-primary w-full">
                  Apply filters
                </button>
              </div>
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          {activeChips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-stone-500">
                Active
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white py-1 pl-3 pr-2 text-xs font-semibold text-stone-700 transition hover:border-stone-400 hover:text-stone-900"
                  aria-label={`Remove filter ${chip.label}`}
                >
                  {chip.label}
                  <FiX className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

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
                <button type="button" onClick={handleApply} className="btn-secondary">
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
              icon={FiSearch}
              title="No products found"
              description="Try widening your price range or clearing some category filters."
              action={
                activeChips.length > 0 || hasDraftFilters ? (
                  <button type="button" onClick={handleClearFilters} className="btn-secondary">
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
