import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { API_BASE_URL } from '../../utils/api';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';

const PAGE_SIZE = 9;

const MyPurchasedProducts = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [isProductsLoading, setIsProductsLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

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
    const userId = localStorage.getItem('bazzar_buddy_user_id');
    if (!userId) return;

    setIsProductsLoading(true);
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams({
          bought_by: userId,
          page: String(page),
          page_size: String(PAGE_SIZE),
        });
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
  }, [page]);

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "Unknown";
  };

  return (
    <div className="animate-page-in">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">My purchased products</h1>
        <p className="mt-1.5 text-sm text-stone-500">Items you&apos;ve bought through BazzarBuddy.</p>
      </div>

      {isProductsLoading || isCategoriesLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
          icon={FiShoppingBag}
          title="Nothing purchased yet"
          description="Products you buy will appear here."
          action={
            <Link to="/products" className="btn-primary mt-5">
              Browse products
            </Link>
          }
        />
      )}
    </div>
  );
};

export default MyPurchasedProducts;
