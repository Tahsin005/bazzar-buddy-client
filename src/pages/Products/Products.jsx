import { useEffect, useState } from "react";
import { FiSearch } from 'react-icons/fi';
import { API_BASE_URL } from '../../utils/api';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';

const PAGE_SIZE = 9;

const Products = () => {
  const [maxPrice, setMaxPrice] = useState(99999);
  const [searchTerm, setSearchTerm] = useState("");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [triggerSearch, setTriggerSearch] = useState(false);

  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedCategories.length > 0 || Number(maxPrice) !== 99999;

  useEffect(() => {
    setIsCategoriesLoading(true);
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/product/category/`);
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setIsCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    setIsProductsLoading(true);
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams({
          available: 'true',
          max_price: String(maxPrice),
          page: String(page),
          page_size: String(PAGE_SIZE),
        });

        selectedCategories.forEach((slug) => {
          params.append('categories__slug', slug);
        });

        if (searchTerm.trim()) {
          params.append('search', searchTerm.trim());
        }

        const response = await fetch(`${API_BASE_URL}/product/list/?${params.toString()}`);
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.results ?? []);
        setProducts(items);
        setTotalCount(Array.isArray(data) ? items.length : (data.count ?? items.length));
        setHasNext(Boolean(data.next));
        setHasPrevious(Boolean(data.previous));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsProductsLoading(false);
      }
    };

    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerSearch, page]);

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategories((prevSelectedCategories) =>
      prevSelectedCategories.includes(categorySlug)
        ? prevSelectedCategories.filter((c) => c !== categorySlug)
        : [...prevSelectedCategories, categorySlug]
    );
  };

  const handleSearch = () => {
    if (page !== 1) {
      setPage(1);
    } else {
      setTriggerSearch((prev) => !prev);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setMaxPrice(99999);
    if (page !== 1) {
      setPage(1);
    } else {
      setTriggerSearch((prev) => !prev);
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "Unknown";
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
              {hasActiveFilters && (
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
                    if (e.key === 'Enter') handleSearch();
                  }}
                />
              </div>

              <div>
                <span className="label-field">Categories</span>
                {isCategoriesLoading ? (
                  <div className="flex justify-center py-4">
                    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-stone-200 border-t-stone-900" />
                  </div>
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
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="max-price" className="label-field mb-0">
                    Max price
                  </label>
                  <span className="text-sm font-medium text-stone-900">
                    {Number(maxPrice) >= 99999 ? 'Any' : `$${Number(maxPrice).toLocaleString()}`}
                  </span>
                </div>
                <input
                  id="max-price"
                  type="range"
                  className="h-1.5 w-full cursor-pointer accent-stone-900"
                  min="0"
                  max="99999"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>

              <button onClick={handleSearch} className="btn-primary w-full">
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
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryText={product.categories
                      .map((categoryId) => getCategoryName(categoryId))
                      .join(', ')}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-4">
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
              icon={FiSearch}
              title="No products found"
              description="Try widening your price range or clearing some category filters."
              action={
                hasActiveFilters ? (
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
