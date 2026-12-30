import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { formatMoney } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const { authenticated, user, account, setBalance } = useAuth();

  const [product, setProduct] = useState(null);
  const [isProductLoading, setIsProductLoading] = useState(true);
  const [productError, setProductError] = useState('');

  const [reviews, setReviews] = useState([]);
  const [isReviewLoading, setIsReviewLoading] = useState(true);
  const [reviewError, setReviewError] = useState('');
  const [newReview, setNewReview] = useState('');
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);
  const [isBuying, setIsBuying] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setIsProductLoading(true);
    setProductError('');
    apiFetch(`/product/list/${id}/`, { auth: false, signal: controller.signal })
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch((error) => {
        if (error?.name === 'AbortError' || !active) return;
        setProduct(null);
        setProductError(error.status === 404 ? 'Product not found.' : (error.message || 'Could not load this product.'));
      })
      .finally(() => {
        if (active) setIsProductLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setIsReviewLoading(true);
    setReviewError('');
    apiFetch(`/product/review/?product__id=${id}`, { auth: false, signal: controller.signal })
      .then((data) => {
        if (active) setReviews(Array.isArray(data) ? data : (data.results ?? []));
      })
      .catch((error) => {
        if (error?.name === 'AbortError' || !active) return;
        setReviewError(error.message || 'Could not load reviews.');
      })
      .finally(() => {
        if (active) setIsReviewLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  const buyProduct = async () => {
    if (isBuying) return;
    setIsBuying(true);
    try {
      const data = await apiFetch('/product/buy/', {
        method: 'POST',
        body: { product_id: Number(id) },
      });
      if (data.product) setProduct(data.product);
      setBalance(data.balance);
      toast.success(data.detail || 'Product bought successfully');
    } catch (error) {
      toast.error(error.message || 'Could not buy this product.');
    } finally {
      setIsBuying(false);
    }
  };

  const addReview = async (event) => {
    event.preventDefault();
    if (!newReview.trim() || isReviewSubmitting) return;
    setIsReviewSubmitting(true);
    try {
      const created = await apiFetch('/product/review/', {
        method: 'POST',
        body: { product: Number(id), body: newReview.trim() },
      });
      setReviews((previous) => [created, ...previous]);
      setNewReview('');
      toast.success('Review submitted successfully');
    } catch (error) {
      toast.error(error.message || 'Could not submit review.');
    } finally {
      setIsReviewSubmitting(false);
    }
  };

  if (isProductLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (productError || !product) {
    return (
      <div className="container-page pt-8 sm:pt-12">
        <EmptyState
          title="Could not load product"
          description={productError || 'Product not found.'}
          action={
            <Link to="/products" className="btn-primary mt-5">
              Back to products
            </Link>
          }
        />
      </div>
    );
  }

  const userId = user?.id;
  const isOwner = userId != null && Number(product.added_by) === Number(userId);
  const isBuyer = userId != null && Number(product.bought_by) === Number(userId);
  const canReview = Boolean(authenticated && (isOwner || isBuyer));
  const hasReviewed = reviews.some((review) => Number(review.user) === Number(userId));

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const renderBuyArea = () => {
    if (!authenticated) {
      return (
        <Link to="/login" state={{ from: location }} className="btn-primary px-6">
          Log in to buy
        </Link>
      );
    }
    if (isOwner) return null;
    const isSold = Boolean(product.bought_by);
    return (
      <button
        type="button"
        onClick={buyProduct}
        disabled={isSold || isBuying}
        className="btn-primary px-6 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isBuying ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : (isSold ? 'Sold out' : 'Buy now')}
      </button>
    );
  };

  return (
    <div className="container-page animate-page-in pt-6 sm:pt-10">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900"
      >
        <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to products
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="badge-soft self-start bg-stone-100 text-stone-600">
            {(product.categories ?? []).map((category) => category.name).join(', ') || 'Uncategorized'}
          </span>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-stone-900">
            {formatMoney(product.price)}
          </p>

          {authenticated && account?.balance != null && !isOwner && (
            <p className="mt-2 text-sm text-stone-500">
              Your balance: {formatMoney(account.balance)}
            </p>
          )}

          <div className="my-6 h-px bg-stone-200" />

          <p className="text-base leading-relaxed text-stone-600">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {isOwner && (
              <Link to={`/edit-products/${product.id}`} className="btn-secondary">
                Edit product
              </Link>
            )}
            {renderBuyArea()}
          </div>
        </div>
      </div>

      <div className="mt-16 max-w-2xl">
        <h2 className="section-title">Reviews</h2>
        <div className="mt-4 space-y-4">
          {isReviewLoading ? (
            <div className="flex h-24 items-center">
              <Loader className="h-6 w-6" />
            </div>
          ) : reviewError ? (
            <p className="text-sm text-red-600">{reviewError}</p>
          ) : (
            <>
              {reviews.length > 0 ? (
                <div className="space-y-3">
                  {reviews.map((review) => (
                    <div key={review.id} className="card-surface p-4">
                      <p className="text-sm text-stone-800">{review.body}</p>
                      {review.created_on && (
                        <p className="mt-2 text-xs text-stone-500">{formatDate(review.created_on)}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-500">No reviews yet.</p>
              )}

              {canReview && !hasReviewed && (
                <form onSubmit={addReview} className="card-surface p-5">
                  <label htmlFor="review" className="label-field">
                    Write a review
                  </label>
                  <textarea
                    id="review"
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    className="textarea-field"
                    placeholder="Share your experience with this product..."
                    rows="4"
                    required
                  ></textarea>
                  <button type="submit" className="btn-primary mt-4" disabled={isReviewSubmitting}>
                    {isReviewSubmitting ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Submit review'}
                  </button>
                </form>
              )}
              {canReview && hasReviewed && (
                <p className="text-sm text-stone-500">You have already reviewed this product.</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
