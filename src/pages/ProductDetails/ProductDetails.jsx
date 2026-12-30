import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCalendar,
  FiEdit3,
  FiMessageSquare,
  FiShoppingBag,
  FiUser,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { formatMoney } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';

const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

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
        setProductError(
          error.status === 404
            ? 'We could not find that product. It may have been removed.'
            : error.message || 'Could not load this product.',
        );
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
      <div className="container-page pt-8 sm:pt-12">
        <div className="grid animate-pulse grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="aspect-square rounded-[2rem] bg-stone-200/60" />
          <div className="space-y-4 py-6">
            <div className="h-6 w-24 rounded-full bg-stone-200/60" />
            <div className="h-12 w-4/5 rounded-xl bg-stone-200/60" />
            <div className="h-9 w-32 rounded-xl bg-stone-200/60" />
            <div className="h-4 w-full rounded bg-stone-200/60" />
            <div className="h-4 w-2/3 rounded bg-stone-200/60" />
          </div>
        </div>
        <span className="sr-only">
          <Loader className="h-6 w-6" /> Loading product
        </span>
      </div>
    );
  }

  if (productError || !product) {
    return (
      <div className="container-page pt-8 sm:pt-12">
        <EmptyState
          icon={FiShoppingBag}
          title="Could not load product"
          description={productError || 'Product not found.'}
          action={
            <Link to="/products" className="btn-primary">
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
  const isSold = Boolean(product.bought_by);
  const canReview = Boolean(authenticated && (isOwner || isBuyer));
  const hasReviewed = reviews.some((review) => Number(review.user) === Number(userId));
  const categoryText =
    (product.categories ?? []).map((category) => category.name).join(', ') || 'Uncategorized';
  const balance = account?.balance != null ? Number(account.balance) : null;
  const price = Number(product.price);
  const shortOnFunds =
    authenticated && !isOwner && !isSold && balance != null && Number.isFinite(price) && balance < price;

  return (
    <div className="container-page animate-page-in pt-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 font-medium text-stone-600 transition hover:text-stone-900"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          All products
        </Link>
        <span className="text-stone-300" aria-hidden="true">
          /
        </span>
        <span className="max-w-[16rem] truncate text-stone-500" aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-stone-200/80 bg-stone-100 shadow-card lg:sticky lg:top-24 lg:self-start">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
          {isSold && (
            <span className="absolute left-5 top-5 rounded-full bg-stone-900/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
              Sold
            </span>
          )}
        </div>

        <div className="flex flex-col lg:py-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft bg-stone-100 text-stone-700">{categoryText}</span>
            {isOwner && (
              <span className="badge-soft bg-sun-soft text-stone-800">Your listing</span>
            )}
            {isBuyer && (
              <span className="badge-soft bg-emerald-50 text-emerald-700">Purchased by you</span>
            )}
          </div>

          <h1 className="mt-4 font-display text-[2.25rem] font-medium leading-[1.05] tracking-[-0.02em] text-stone-900 sm:text-[2.75rem]">
            {product.name}
          </h1>

          <div className="mt-5 flex items-baseline gap-3">
            <p className="font-display text-[2.5rem] font-medium leading-none tracking-[-0.02em] text-stone-900">
              {formatMoney(product.price)}
            </p>
            {isSold && <span className="text-sm font-medium text-stone-500">No longer available</span>}
          </div>

          {product.created_at && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-stone-500">
              <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
              Listed {formatDate(product.created_at)}
            </p>
          )}

          <div className="my-7 h-px bg-stone-200" />

          <div>
            <h2 className="eyebrow">About this item</h2>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-stone-700">
              {product.description}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-card">
            {!authenticated ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold text-stone-900">Want to make it yours?</p>
                  <p className="mt-0.5 text-sm text-stone-600">
                    Log in or create an account to check out from your balance.
                  </p>
                </div>
                <Link
                  to="/login"
                  state={{ from: location }}
                  className="btn-primary shrink-0"
                >
                  Log in to buy
                </Link>
              </div>
            ) : isOwner ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold text-stone-900">This is your listing</p>
                  <p className="mt-0.5 text-sm text-stone-600">
                    {isSold ? 'It has been sold.' : 'Update the details or price any time.'}
                  </p>
                </div>
                <Link to={`/edit-products/${product.id}`} className="btn-secondary shrink-0">
                  <FiEdit3 className="h-4 w-4" aria-hidden="true" />
                  Edit product
                </Link>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-stone-900">
                      {isSold ? 'This item has been sold' : isBuyer ? 'You bought this item' : 'Pay from your balance'}
                    </p>
                    <p className="mt-0.5 text-sm text-stone-600">
                      {balance != null ? (
                        <>
                          Available balance:{' '}
                          <span className="font-semibold text-stone-900">{formatMoney(balance)}</span>
                        </>
                      ) : (
                        'Checking your balance…'
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={buyProduct}
                    disabled={isSold || isBuying || isBuyer}
                    className="btn-primary shrink-0 px-6 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isBuying ? (
                      <Loader className="h-5 w-5 border-white/30 border-t-white" />
                    ) : isSold ? (
                      'Sold out'
                    ) : isBuyer ? (
                      'Purchased'
                    ) : (
                      <>
                        <FiShoppingBag className="h-4 w-4" aria-hidden="true" />
                        Buy now
                      </>
                    )}
                  </button>
                </div>
                {shortOnFunds && !isSold && (
                  <p className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl bg-sun-soft px-3.5 py-2.5 text-sm text-stone-800">
                    <FiAlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    Your balance is below the price.{' '}
                    <Link to="/dashboard/profile/deposit" className="font-semibold underline underline-offset-2">
                      Add funds first
                    </Link>
                    .
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <section className="mt-16 max-w-3xl sm:mt-20" aria-labelledby="reviews-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Community</p>
            <h2 id="reviews-heading" className="section-title mt-2 inline-flex items-center gap-3">
              Reviews
              {!isReviewLoading && !reviewError && (
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-stone-100 px-2 text-xs font-bold text-stone-600">
                  {reviews.length}
                </span>
              )}
            </h2>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {isReviewLoading ? (
            <div className="space-y-3">
              {[0, 1].map((item) => (
                <div key={item} className="h-24 animate-pulse rounded-2xl bg-stone-200/50" />
              ))}
            </div>
          ) : reviewError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {reviewError}
            </div>
          ) : (
            <>
              {reviews.length > 0 ? (
                <div className="space-y-3">
                  {reviews.map((review) => (
                    <article key={review.id} className="card-surface p-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-500">
                          <FiUser className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-stone-900">BazzarBuddy member</p>
                          {review.created_on && (
                            <p className="text-xs text-stone-500">{formatDate(review.created_on)}</p>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-stone-700">
                        {review.body}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-stone-300 px-5 py-6 text-sm text-stone-600">
                  <FiMessageSquare className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
                  No reviews yet
                  {canReview && !hasReviewed ? ' — be the first to share your thoughts.' : '.'}
                </div>
              )}

              {canReview && !hasReviewed && (
                <form onSubmit={addReview} className="card-surface p-5 sm:p-6">
                  <label htmlFor="review" className="text-base font-bold text-stone-900">
                    Write a review
                  </label>
                  <p className="mt-1 text-sm text-stone-600">
                    Share your experience with this product to help other buyers.
                  </p>
                  <textarea
                    id="review"
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    className="textarea-field mt-4"
                    placeholder="How was the item? Was it as described?"
                    rows="4"
                    required
                  ></textarea>
                  <div className="mt-4 flex justify-end">
                    <button type="submit" className="btn-primary" disabled={isReviewSubmitting}>
                      {isReviewSubmitting ? (
                        <Loader className="h-5 w-5 border-white/30 border-t-white" />
                      ) : (
                        'Submit review'
                      )}
                    </button>
                  </div>
                </form>
              )}

              {canReview && hasReviewed && (
                <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  Thanks — you have already reviewed this product.
                </p>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
