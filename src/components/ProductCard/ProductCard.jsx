/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiEdit3 } from 'react-icons/fi';
import { formatMoney } from '../../utils/format';

const ProductCard = ({ product, categoryText, showEdit = false }) => {
  const isSold = Boolean(product.bought_by);
  const detailsPath = `/products/${product.id}`;

  return (
    <article className="card-interactive group relative flex h-full flex-col overflow-hidden">
      <Link to={detailsPath} className="block overflow-hidden bg-stone-100" aria-label={product.name}>
        <div className="aspect-[4/3] w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
        {isSold && (
          <span className="absolute left-3 top-3 rounded-full bg-stone-900/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
            Sold
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="badge-soft max-w-full self-start truncate bg-stone-100 text-stone-600">
          {categoryText || 'Uncategorized'}
        </span>
        <h2 className="mt-2.5 line-clamp-1 text-[15px] font-bold tracking-[-0.01em] text-stone-900">
          <Link to={detailsPath} className="transition-colors hover:text-brand">
            {product.name}
          </Link>
        </h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-display text-[1.45rem] font-medium leading-none tracking-[-0.015em] text-stone-900">
            {formatMoney(product.price)}
          </span>
          {showEdit ? (
            <Link
              to={`/edit-products/${product.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
            >
              <FiEdit3 className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </Link>
          ) : (
            <Link
              to={detailsPath}
              aria-label={`View ${product.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white"
            >
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export const ProductCardSkeleton = () => (
  <div className="card-surface overflow-hidden" aria-hidden="true">
    <div className="aspect-[4/3] w-full animate-pulse bg-stone-100" />
    <div className="space-y-3 p-5">
      <div className="h-5 w-20 animate-pulse rounded-full bg-stone-100" />
      <div className="h-5 w-2/3 animate-pulse rounded bg-stone-100" />
      <div className="h-4 w-full animate-pulse rounded bg-stone-100" />
      <div className="h-4 w-4/5 animate-pulse rounded bg-stone-100" />
      <div className="flex items-center justify-between pt-3">
        <div className="h-6 w-20 animate-pulse rounded bg-stone-100" />
        <div className="h-9 w-9 animate-pulse rounded-full bg-stone-100" />
      </div>
    </div>
  </div>
);

export default ProductCard;
